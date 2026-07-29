import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const databasePath = path.resolve(process.env.DATABASE_PATH || "data/thybrid.sqlite");
const seedPath = path.resolve("data/seed.sql");

fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const db = new Database(databasePath);
db.exec(fs.readFileSync(seedPath, "utf8"));
db.exec(`
  CREATE INDEX IF NOT EXISTS applications_created_at_idx ON applications(created_at);
  CREATE INDEX IF NOT EXISTS applications_email_idx ON applications(email);
  CREATE INDEX IF NOT EXISTS applications_status_idx ON applications(status);
`);
const { count } = db.prepare("SELECT COUNT(*) AS count FROM applications").get();
console.log(`Initialized ${databasePath} with ${count} applications.`);
db.close();
