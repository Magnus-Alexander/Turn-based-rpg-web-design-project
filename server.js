import dotenv from "dotenv";
import express from "express";
import pg from "pg";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const { Pool } = pg;
const app = express();
const projectDirectory = dirname(fileURLToPath(import.meta.url));
const clientBuildPath = join(projectDirectory, "dist");
dotenv.config({
  path: existsSync(join(projectDirectory, ".env.local"))
    ? join(projectDirectory, ".env.local")
    : join(projectDirectory, ".env"),
});
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(express.json());

const createTable = `
  CREATE TABLE IF NOT EXISTS game_save (
    id SMALLINT PRIMARY KEY CHECK (id = 1),
    state JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

function isValidGameState(state) {
  const numbers = state && [
    state.playerHp,
    state.playerMana,
    state.potionAmount,
    state.manaPotionAmount,
    state.enemyHp,
    state.potionReward,
    state.manaPotionReward,
  ];

  return state &&
    typeof state === "object" &&
    !Array.isArray(state) &&
    typeof state.name === "string" &&
    state.name.trim() !== "" &&
    numbers.every(value => Number.isInteger(value) && value >= 0) &&
    typeof state.enemyName === "string" &&
    typeof state.battleLog1 === "string" &&
    typeof state.battleLog2 === "string" &&
    [0, 1, 2].includes(state.enemyType);
}

app.get("/api/save", async (_req, res) => {
  const { rows } = await pool.query(
    "SELECT state, updated_at FROM game_save WHERE id = 1"
  );
  const save = rows[0];
  res.json(save ? {
    state: save.state,
    updatedAt: save.updated_at,
  } : null);
});

app.post("/api/save", async (req, res) => {
  const state = req.body && req.body.state;
  if (!isValidGameState(state)) {
    return res.status(400).json({ error: "Invalid game save data" });
  }

  const { rows } = await pool.query(
    `INSERT INTO game_save (id, state)
     VALUES (1, $1::jsonb)
     ON CONFLICT (id) DO NOTHING
     RETURNING updated_at`,
    [JSON.stringify(state)]
  );
  if (rows.length === 0) {
    return res.status(409).json({ error: "A save already exists" });
  }

  res.status(201).json({
    state,
    updatedAt: rows[0].updated_at,
  });
});

app.put("/api/save", async (req, res) => {
  const state = req.body && req.body.state;
  if (!isValidGameState(state)) {
    return res.status(400).json({ error: "Invalid game save data" });
  }

  const { rows } = await pool.query(
    `UPDATE game_save SET state = $1::jsonb, updated_at = CURRENT_TIMESTAMP
     WHERE id = 1
     RETURNING updated_at`,
    [JSON.stringify(state)]
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "No saved game to update" });
  }

  res.json({
    state,
    updatedAt: rows[0].updated_at,
  });
});

app.delete("/api/save", async (_req, res) => {
  const { rows } = await pool.query(
    "DELETE FROM game_save WHERE id = 1 RETURNING id"
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "No saved game to delete" });
  }
  res.status(204).end();
});

app.use(express.static(clientBuildPath));
app.get(/.*/, (req, res, next) => {
  if (req.path.startsWith("/api/")) {
    return next();
  }

  res.sendFile(join(clientBuildPath, "index.html"), error => {
    if (error) {
      next(error);
    }
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

async function startServer() {
  await pool.query(createTable);
  const port = Number(process.env.PORT) || 3001;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

startServer().catch(async error => {
  console.error("Failed to connect to PostgreSQL or initialize the database", error);
  await pool.end();
  process.exitCode = 1;
});
