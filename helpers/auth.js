import jwt from "jsonwebtoken";

const createAccessToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, "lovelysecretkey", {
    expiresIn: "15m",
  });
};

const createRefreshToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email }, "refreshsecretkey", {
    expiresIn: "30d",
  });
};

export { createAccessToken, createRefreshToken };
