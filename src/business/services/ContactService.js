import { IContactService } from "../interfaces/IContactService";
import { Contact } from "../models/Contact";
import {
  validateContact,
  normalizePhone,
  toEnglishDigits,
} from "../validation/contactValidator";

export class ContactService extends IContactService {
  constructor(repository) {
    super();
    this.repository = repository;
  }

  getAllContacts() {
    return this.repository.getAll();
  }

  getContactById(contactId) {
    return this.repository.getById(Number(contactId));
  }

  searchContacts(term = "") {
    const text = toEnglishDigits(term.trim());
    if (!text) {
      return {
        success: false,
        errors: ["عبارت جستجو را وارد کنید."],
        contacts: [],
      };
    }
    return {
      success: true,
      errors: [],
      contacts: this.repository.search(text),
    };
  }

  findContacts(term = "") {
    const text = toEnglishDigits(term.trim());
    if (!text) return this.getAllContacts();

    const matches = this.repository.search(text);
    const byId = this.repository.getById(Number(text));
    if (byId && !matcheses.some((c) => c.contactId === byId.contactId))
      matches.unshift(byId);
    return matches;
  }

  addContact(data) {
    const contact = this.prepare(data);
    const errors = validateContact(contact);
    if (
      !errors.phoneNumber &&
      this.repository.getByPhone(contact.phoneNumber)
    ) {
      errors.phoneNumber = "مخاطبی با این شماره تلفن قبلاً ثبت شده است.";
    }
    if (Object.keys(errors).length > 0) return this.invalid(errors);

    const saved = this.repository.add(contact);
    return {
      success: true,
      errors: [],
      message: "مخاطب با موفقیت ثبت شد.",
      contact: saved,
    };
  }

  updateContact(contactId, data) {
    const id = Number(contactId);
    if (!this.repository.getById(id)) {
      return {
        success: false,
        errors: ["مخاطب مورد نظر وجود ندارد."],
      };
    }

    const contact = this.prepare({ ...data, contactId: id });
    const errors = validateContact(contact);
    const owner = this.repository.getByPhone(contact.phoneNumber);
    if (
      !errors.phoneNumber &&
      this.repository.getByPhone(contact.phoneNumber)
    ) {
      errors.phoneNumber = "مخاطبی با این شماره تلفن قبلاً ثبت شده است.";
    }
    if (Object.keys(errors).length > 0) return this.invalid(errors);

    const saved = this.repository.update(contact);
    return {
      success: true,
      errors: [],
      message: "تغییرات ذخیره شد.",
      contact: saved,
    };
  }

  invalid(fieldErrors) {
    return {
      success: false,
      errors: Object.values(fieldErrors),
      invalidFields: Object.keys(fieldErrors),
    };
  }

  deleteContact(contactId) {
    const id = Number(contactId);
    if (!this.repository.getById(id)) {
      return { success: false, errors: ["مخاطب موردنظر وجود ندارد."] };
    }
    this.repository.delete(id);
    return { success: true, errors: [], message: "مخاطب حذف شد." };
  }

  prepare(data) {
    const contact = new Contact(data);
    for (const key of [
      "firstName",
      "lastName",
      "email",
      "address",
      "description",
    ]) {
      contact[key] = String(contact[key] ?? "").trim();
    }
    contact.phoneNumber = normalizePhone(String(contact.phoneNumber ?? ""));
    contact.alternativePhone = normalizePhone(
      String(contact.alternativePhone ?? ""),
    );
    return contact;
  }
}
