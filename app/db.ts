import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export type ApplicationRow = {
  id: string;
  email: string | null;
  data: Record<string, unknown> | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  status: string | null;
};

type ReadOptions = {
  where?: Partial<Pick<ApplicationRow, "id" | "email" | "status">>;
  order?: { createdAt?: "asc" | "desc" };
  limit?: number;
};

type UpdateOptions = {
  where: { id: string };
  set: Partial<Omit<ApplicationRow, "id">>;
};

const databasePath = process.env.DATABASE_PATH
  ? path.resolve(process.env.DATABASE_PATH)
  : path.join(process.cwd(), "data", "thybrid.sqlite");

fs.mkdirSync(path.dirname(databasePath), { recursive: true });
const sqlite = new Database(databasePath);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY NOT NULL,
    email TEXT,
    data TEXT,
    created_at TEXT,
    updated_at TEXT,
    status TEXT
  );
  CREATE INDEX IF NOT EXISTS applications_created_at_idx ON applications(created_at);
  CREATE INDEX IF NOT EXISTS applications_email_idx ON applications(email);
  CREATE INDEX IF NOT EXISTS applications_status_idx ON applications(status);
`);

type SqlRow = {
  id: string;
  email: string | null;
  data: string | null;
  created_at: string | null;
  updated_at: string | null;
  status: string | null;
};

const parseDate = (value: string | null) => (value ? new Date(value) : null);
const hydrate = (row: SqlRow): ApplicationRow => ({
  id: row.id,
  email: row.email,
  data: row.data ? JSON.parse(row.data) : null,
  createdAt: parseDate(row.created_at),
  updatedAt: parseDate(row.updated_at),
  status: row.status,
});

const serialize = (value: unknown) => value == null ? null : JSON.stringify(value);
const iso = (value: Date | string | null | undefined) => {
  if (value == null) return null;
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString();
};

export const db = {
  applications: {
    async create(row: ApplicationRow) {
      sqlite.prepare(`
        INSERT INTO applications (id, email, data, created_at, updated_at, status)
        VALUES (@id, @email, @data, @createdAt, @updatedAt, @status)
      `).run({
        id: row.id,
        email: row.email,
        data: serialize(row.data),
        createdAt: iso(row.createdAt),
        updatedAt: iso(row.updatedAt),
        status: row.status,
      });
      return row;
    },

    async read(options: ReadOptions = {}) {
      const where = options.where ?? {};
      const clauses: string[] = [];
      const values: Record<string, unknown> = {};
      for (const key of ["id", "email", "status"] as const) {
        if (where[key] !== undefined) {
          clauses.push(`${key} = @${key}`);
          values[key] = where[key];
        }
      }
      const order = options.order?.createdAt === "asc" ? "ASC" : "DESC";
      const limit = Math.max(1, Math.min(options.limit ?? 3000, 10000));
      const rows = sqlite.prepare(`
        SELECT id, email, data, created_at, updated_at, status
        FROM applications
        ${clauses.length ? `WHERE ${clauses.join(" AND ")}` : ""}
        ORDER BY created_at ${order}
        LIMIT ${limit}
      `).all(values) as SqlRow[];
      return rows.map(hydrate);
    },

    async update({ where, set }: UpdateOptions) {
      const existing = sqlite.prepare(`
        SELECT id, email, data, created_at, updated_at, status
        FROM applications WHERE id = ?
      `).get(where.id) as SqlRow | undefined;
      if (!existing) throw new Error("Application not found");
      const current = hydrate(existing);
      const next: ApplicationRow = { ...current, ...set, id: current.id };
      sqlite.prepare(`
        UPDATE applications
        SET email = @email, data = @data, created_at = @createdAt,
            updated_at = @updatedAt, status = @status
        WHERE id = @id
      `).run({
        id: next.id,
        email: next.email,
        data: serialize(next.data),
        createdAt: iso(next.createdAt),
        updatedAt: iso(next.updatedAt),
        status: next.status,
      });
      return next;
    },

    async delete({ where }: { where: { id: string } }) {
      const existing = sqlite.prepare(`
        SELECT id, email, data, created_at, updated_at, status
        FROM applications WHERE id = ?
      `).get(where.id) as SqlRow | undefined;
      if (!existing) return null;
      sqlite.prepare("DELETE FROM applications WHERE id = ?").run(where.id);
      return hydrate(existing);
    },
  },
};
