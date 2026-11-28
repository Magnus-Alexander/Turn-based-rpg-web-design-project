import express from "express";
import Database from "better-sqlite3";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const databasePath = join(dirname(fileURLToPath(import.meta.url)), "game.db");
const db = new Database(databasePath);

app.use(express.json());

db.exec(`
  CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    hp INTEGER NOT NULL,
    mana INTEGER NOT NULL,
    potions INTEGER NOT NULL,
    mana_potions INTEGER NOT NULL
  )
`);

const insertPlayer = db.prepare(`
  INSERT INTO players (name, hp, mana, potions, mana_potions)
  VALUES (?, ?, ?, ?, ?)
`);

app.post("/api/players", (req, res) => {
  const { name, hp, mana, potions, manaPotions } = req.body || {};
  const values = [hp, mana, potions, manaPotions];

  if (typeof name !== "string" || name.trim() === "" ||
      values.some(value => !Number.isInteger(value) || value < 0)) {
    return res.status(400).json({ error: "Invalid player data" });
  }

  const result = insertPlayer.run(name.trim(), hp, mana, potions, manaPotions);
  res.status(201).json({ id: result.lastInsertRowid });
});

const port = 3001;
app.listen(port, () => {
  console.log(`API server listening at http://localhost:${port}`);
});
