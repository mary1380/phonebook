import { IContactRepository } from "@/business/interfaces/IContactRepository";
import { Contact } from "@/business/models/Contact";

export class SqliteContactRepository extends IContactRepository {
  constructor(db) {
    super();
    this.db = db;
  }

  getAll() {
    const rows = this.db
      .prepare("SELECT * FROM contacts ORDER BY firstName")
      .all();
    return rows.map((row) => new Contact(row));
  }

  getById(contactId) {
    const row = this.db
      .prepare("SELECT * FROM contacts WHERE contactId = ?")
      .get(contactId);

    return row ? new Contact(row) : null;
  }

  getByPhone(phoneNumber) {
    const row = this.db
      .prepare("SELECT * FROM contacts WHERE phoneNumber = ?")
      .get(phoneNumber);

    return row ? new Contact(row) : null;
  }

  search(term) {
    const rows = this.db
      .prepare(
        `SELECT * FROM contacts
        WHERE instr(lower(firstName), lower(@term)) > 0
           OR instr(lower(lastName), lower(@term)) > 0
           OR instr(phoneNumber, @term) > 0
        ORDER BY firstName`,
      )
      .all({ term });
    return rows.map((row) => new Contact(row));
  }

  add(contact) {
    const result = this.db
      .prepare(
        `INSERT INTO contacts
           (firstName, lastName, phoneNumber, alternativePhone, email, address, description)
        VALUES
           (@firstName, @lastName, @phoneNumber, @alternativePhone, @email, @address, @description)
        `,
      )
      .run({ ...contact });
    return this.getById(result.lastInsertRowid);
  }

  update(contact) {
    this.db
      .prepare(
        `UPDATE contacts SET
           firstName = @firstName, lastName = @lastName, phoneNumber = @phoneNumber, alternativePhone = @alternativePhone, email = @email, address = @address, description = @description
        WHERE contactId = @contactId
        `,
      )
      .run({ ...contact });
    return this.getById(contact.contactId);
  }

  delete(contactId) {
    this.db.prepare("DELETE FROM contacts WHERE contactId = ?").run(contactId);
  }
}
