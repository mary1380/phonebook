import { IContactRepository } from "../../src/business/interfaces/IContactRepository";
import { Contact } from "../../src/business/models/Contact";

export class FakeContactRepository extends IContactRepository {
  contacts = [];
  nextId = 1;

  getAll() {
    return [...this.contacts];
  }

  getById(contactId) {
    return this.contacts.find((c) => c.contactId === contactId) ?? null;
  }

  getByPhone(phoneNumber) {
    return this.contacts.find((c) => c.phoneNumber === phoneNumber) ?? null;
  }

  search(term) {
    const text = term.toLowerCase();
    return this.contacts.filter((c) =>
      [c.firstName, c.lastName, c.phoneNumber].some((v) =>
        v.toLowerCase().includes(text),
      ),
    );
  }

  add(contact) {
    const saved = new Contact({ ...contact, contactId: this.nextId++ });
    this.contacts.push(saved);
    return saved;
  }

  update(contact) {
    this.contacts = this.contacts.map((c) =>
      c.contactId === contact.contactId ? contact : c,
    );
    return contact;
  }

  delete(contactId) {
    this.contacts = this.contacts.filter((c) => c.contactId !== contactId);
  }
}
