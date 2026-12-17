const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "appuser",
  password: process.env.DB_PASSWORD || "apppassword",
  database: process.env.DB_NAME || "taskmanager",
  waitForConnections: true,
  connectionLimit: 10,
  ssl: undefined,
  enableKeepAlive: true,
  flags: [],
  authPlugins: {},
  // Allow MySQL RSA public key retrieval for local Docker networking
  enableCleartextPlugin: false,
  allowPublicKeyRetrieval: true
};


let pool;

async function connectWithRetry(attempts = 20) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      pool = mysql.createPool(dbConfig);
      await pool.query("SELECT 1");
      console.log("Connected to MySQL");
      return;
    } catch (error) {
      console.log(`MySQL not ready (attempt ${attempt}/${attempts}): ${error.message}`);
      if (pool) await pool.end().catch(() => {});
      pool = null;
      await new Promise(resolve => setTimeout(resolve, 3000));
    }
  }
  throw new Error("Could not connect to MySQL after multiple attempts");
}

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ status: "ok", database: "connected" });
  } catch {
    res.status(503).json({ status: "error", database: "unavailable" });
  }
});

app.get("/api/tasks", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, title, created_at FROM tasks ORDER BY id DESC");
    res.json(rows);
  } catch (error) {
    console.error("GET /api/tasks:", error.message);
    res.status(500).json({ error: "Unable to fetch tasks" });
  }
});

app.post("/api/tasks", async (req, res) => {
  const title = String(req.body.title || "").trim();
  if (!title || title.length > 120) {
    return res.status(400).json({ error: "Title must contain 1 to 120 characters" });
  }
  try {
    const [result] = await pool.execute("INSERT INTO tasks (title) VALUES (?)", [title]);
    res.status(201).json({ id: result.insertId, title });
  } catch (error) {
    console.error("POST /api/tasks:", error.message);
    res.status(500).json({ error: "Unable to create task" });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Invalid task ID" });
  try {
    const [result] = await pool.execute("DELETE FROM tasks WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ error: "Task not found" });
    res.status(204).end();
  } catch (error) {
    console.error("DELETE /api/tasks:", error.message);
    res.status(500).json({ error: "Unable to delete task" });
  }
});

connectWithRetry()
  .then(() => app.listen(PORT, "0.0.0.0", () => console.log(`API listening on port ${PORT}`)))
  .catch(error => {
    console.error(error.message);
    process.exit(1);
  });
