import { beforeEach, describe, expect, test } from "vitest";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "@/data/db/schema";
import { OrmContactRepository } from "@/data/repositories/OrmContactRepository";
import { ContactService } from "@/business/services/ContactService";

function createRepository() {
  const sqlite = new Database(":memory:");
  sqlite.exec(`CREATE TABLE contacts (
    contactId INTEGER PRIMARY KEY AUTOINCREMENT, firstName TEXT NOT NULL,
    lastName TEXT, phoneNumber TEXT NOT NULL UNIQUE, alternativePhone TEXT,
    email TEXT, address TEXT, description TEXT)`);
  return new OrmContactRepository(drizzle(sqlite, { schema }));
}

const ali = { firstName: "علی", lastName: "احمدی", phoneNumber: "09121111111" };

describe("OrmContactRepository + ContactService", () => {
  let repo, service;
  beforeEach(() => {
    repo = createRepository();
    service = new ContactService(repo);
  });

  test("add / getById / getAll", () => {
    const { contact } = service.addContact(ali);
    expect(contact.contactId).toBe(1);
    expect(repo.getById(1).firstName).toBe("علی");
    expect(repo.getAll()).toHaveLength(1);
  });

  test("search by name, last name and phone", () => {
    service.addContact(ali);
    service.addContact({ firstName: "رضا", phoneNumber: "09352222222" });
    expect(repo.search("علی")).toHaveLength(1);
    expect(repo.search("احم")).toHaveLength(1);
    expect(repo.search("0935")).toHaveLength(1);
    expect(repo.search("zzz")).toHaveLength(0);
  });

  test("duplicate phone is rejected", () => {
    service.addContact(ali);
    expect(service.addContact({ ...ali, firstName: "رضا" }).success).toBe(
      false,
    );
  });

  test("update keeps own phone number (bug fix) and persists", () => {
    const { contact } = service.addContact(ali);
    const result = service.updateContact(contact.contactId, {
      ...ali,
      lastName: "رضایی",
    });
    expect(result.success).toBe(true);
    expect(repo.getById(contact.contactId).lastName).toBe("رضایی");
  });

  test("update cannot take another contact's phone", () => {
    service.addContact(ali);
    const { contact } = service.addContact({
      firstName: "رضا",
      phoneNumber: "09352222222",
    });
    expect(
      service.updateContact(contact.contactId, {
        firstName: "رضا",
        phoneNumber: ali.phoneNumber,
      }).success,
    ).toBe(false);
  });

  test("delete removes only the selected contact", () => {
    const a = service.addContact(ali).contact;
    service.addContact({ firstName: "رضا", phoneNumber: "09352222222" });
    service.deleteContact(a.contactId);
    expect(repo.getAll()).toHaveLength(1);
    expect(repo.getById(a.contactId)).toBeNull();
  });

  test("findContacts by numeric id works (bug fix)", () => {
    const { contact } = service.addContact(ali);
    expect(service.findContacts(String(contact.contactId))[0].contactId).toBe(
      contact.contactId,
    );
  });
});
