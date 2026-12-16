import { asc, eq, or, sql } from "drizzle-orm";
import { IContactRepository } from "@/business/interfaces/IContactRepository";
import { Contact } from "@/business/models/Contact";
import { contacts } from "@/data/db/schema";

export class OrmContactRepository extends IContactRepository {
  constructor(db) {
    super();
    this.db = db;
  }

  getAll() {
    return this.db
      .select()
      .from(contacts)
      .orderBy(asc(contacts.firstName))
      .all()
      .map((row) => new Contact(row));
  }

  getById(contactId) {
    const row = this.db
      .select()
      .from(contacts)
      .where(eq(contacts.contactId, contactId))
      .get();
    return row ? new Contact(row) : null;
  }

  getByPhone(phoneNumber) {
    const row = this.db
      .select()
      .from(contacts)
      .where(eq(contacts.phoneNumber, phoneNumber))
      .get();
    return row ? new Contact(row) : null;
  }

  search(term) {
    return this.db
      .select()
      .from(contacts)
      .where(
        or(
          sql`instr(lower(${contacts.firstName}), lower(${term})) > 0`,
          sql`instr(lower(${contacts.lastName}), lower(${term})) > 0`,
          sql`instr(${contacts.phoneNumber}, ${term}) > 0`,
        ),
      )
      .orderBy(asc(contacts.firstName))
      .all()
      .map((row) => new Contact(row));
  }

  add(contact) {
    const { contactId, ...values } = contact;
    const row = this.db.insert(contacts).values(values).returning().get();
    return new Contact(row);
  }

  update(contact) {
    const { contactId, ...values } = contact;
    this.db
      .update(contacts)
      .set(values)
      .where(eq(contacts.contactId, contactId))
      .run();
    return this.getById(contactId);
  }

  delete(contactId) {
    this.db.delete(contacts).where(eq(contacts.contactId, contactId)).run();
  }
}
