import express from "express";
import pool from "./db.js";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { createAccessToken, createRefreshToken } from "./helpers/auth.js";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200,
};

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Express API",
      version: "1.0.0",
      description: "API documentation using Swagger",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
  },
  apis: ["./Server.js", "./api-docs/*.js"], // yahi file me APIs likhi hain
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("default route");
});
const specs = swaggerJSDoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

//Register user

app.post("/Register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log(username, email, password);
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Please fill all fields" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const searchUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (searchUser.rows.length !== 0) {
      return res.json(`User with email ${email} already exists`);
    }
    const newUser = await pool.query(
      "INSERT INTO users (name,email,password) VALUES($1,$2,$3) RETURNING *",
      [username, email, hashedPassword]
    );
    res.json(newUser.rows[0]);
  } catch (err) {
    console.error(err.message);
    res
      .status(500)
      .json({ error: "Internal server error", message: err.message });
  }
});

//Login user

app.post("/login", async (req, res) => {
  try {
    console.log("Login route fired");
    console.log(req.body);
    const { email, password } = req.body;
    console.log(typeof password);
    console.log(email, password);
    if (!email || !password) {
      return res.status(400).json({ error: "Please fill all fields" });
    }

    const searchUser = await pool.query(`SELECT * FROM users WHERE email=$1`, [
      email,
    ]);

    // agar user nahi mila
    if (searchUser.rows.length === 0) {
      console.log("No user found with email:", email);
      return res.status(400).json({ error: "Invalid Credentials" });
    }

    const user = searchUser.rows[0]; // safe access

    // password match check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const accesstoken = createAccessToken(searchUser.rows[0]);
    const refreshToken = createRefreshToken(searchUser.rows[0]);
    console.log(accesstoken, refreshToken);

    res.cookie("accessToken", accesstoken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), //30 days
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      expires: new Date(Date.now() + 30 * 60 * 1000), //30 minutes
    });
    res.json({
      message: "Login successful",
      user: searchUser.rows[0],
      accessToken: accesstoken,
      refreshToken: refreshToken,
    });
  } catch (err) {
    console.error(err.message);
    res
      .status(500)
      .json({ error: "Internal server error", message: err.message });
  }
});

app.get("/RefreshToken", (req, res) => {
  try {
    console.log("Refresh token route fired");
    console.log(req.cookies);
    console.log(req.headers);
    console.log(req.headers?.refreshtoken);
    const refreshToken = req.cookies?.refreshToken || req.headers?.refreshtoken;
    console.log(refreshToken);
    if (!refreshToken) return res.status(401).json({ error: "Access denied" });

    jwt.verify(refreshToken, "refreshsecretkey", (err, payload) => {
      if (err) return res.status(403).json({ error: "Invalid token" });
      const accessToken = createAccessToken({
        id: payload.id,
        email: payload.email,
      });

      res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        expires: new Date(Date.now() + 30 * 60 * 1000), //30 minutes
      });
      res.json({ accessToken: accessToken });
    });
  } catch (err) {
    console.error(err.message);

    res
      .status(500)
      .json({ error: "Internal server error", message: err.message });
  }
});

app.get("/Products", async (req, res) => {
  try {
    console.log("Route fired");
    const { Limit, Page, Sort, Column } = req.query;
    console.log(Limit, Page, Sort);
    const sort = Sort.toUpperCase();
    if (sort !== "ASC" && sort !== "DESC") {
      return res.status(400).json({ error: "Invalid Sort value" });
    }
    const column = Column.toLowerCase();
    const OFFSET = (Page - 1) * Limit;
    const allProducts = await pool.query(
      `SELECT * FROM products ORDER BY ${column} ${Sort} LIMIT $1 OFFSET $2`,
      [Limit, OFFSET]
    );
    console.log(allProducts.rows);
    res.json(allProducts.rows);
  } catch (err) {
    console.error(err.message);
  }
});

app.get("/Categories", async (req, res) => {
  try {
    const response = await pool.query("SELECT id,name FROM categories");
    res.json(response.rows);
  } catch (err) {
    throw new Error(err.message);
  }
});

app.listen(4000, () => {
  console.log("Server started at port 4000");
  console.log("swagger running at: http://localhost:4000/docs");
});
