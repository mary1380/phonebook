import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

export const sqlite = new Database("phonebook.db");

sqlite.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
        contactId           INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName           TEXT NOT NULL,   
        lastName            TEXT,
        phoneNumber         TEXT NOT NULL UNIQUE,
        alternativePhone    TEXT,    
        email               TEXT,
        address             TEXT,
        description         TEXT
    )
`);

export const db = drizzle(sqlite, { schema });
