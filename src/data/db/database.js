import Database from "better-sqlite3";

export const db = new Database("phonebook.db");

db.exec(`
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
