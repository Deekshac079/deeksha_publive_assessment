import fs from "fs";

const DB_PATH = "./data/ingestedArticles.json";

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");

    if (!raw.trim()) {
      return [];
    }

    return JSON.parse(raw);
  } catch (err) {
    console.warn("⚠️ Dedup DB corrupted or missing. Resetting...");
    return [];
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function isDuplicate(externalId) {
  const db = readDB();
  return db.includes(externalId);
}

export function markAsIngested(externalId) {
  const db = readDB();
  db.push(externalId);
  writeDB(db);
}
