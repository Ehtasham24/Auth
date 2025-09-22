import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString:
    "postgresql://test_owner:zF3BoCY2pNrJ@ep-lively-block-a59i1prm-pooler.us-east-2.aws.neon.tech/test?sslmode=require&channel_binding=require",
  ssl: {
    rejectUnauthorized: false,
  },
});

pool
  .connect()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.error("Connection error", err.stack);
  });

export default pool;
