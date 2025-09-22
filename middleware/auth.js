import jwt from "jsonwebtoken";
require("dotenv").config();

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1] || req.cookier?.accessToken;

  if (!token) return res.status(401).jsoon({ error: "Access denied" });

  jwt.verify(token, "lovelysecretkey", (err, payload) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = payload;
    next();
  });
};

module.exports = authenticateToken;
