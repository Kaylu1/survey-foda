import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl && process.env.NODE_ENV === "production") {
  console.warn("Aviso: DATABASE_URL não está definida no ambiente de produção.");
}

export const sql = neon(databaseUrl || "");
