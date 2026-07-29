// app/legacy-db.ts
import { db as t } from "lib:ctx";

const applications = t.table({
    id: t.string(),
    email: t.nullable(t.string()),
    data: t.nullable(t.json()),
    createdAt: t.nullable(t.date()),
    updatedAt: t.nullable(t.date()),
    status: t.nullable(t.string()),
}).primary("id");

const schema = t.schema({ applications });

const adapter = t.sqlite({
    url: "file:./data/thybrid6.db", // Your legacy DB path
})();

export const db = t.server(schema, { adapter });