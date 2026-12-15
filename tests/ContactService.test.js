import { beforeEach, describe, expect, test } from "vitest";
import { ContactService } from "../src/business/services/ContactService";
import { FakeContactRepository } from "./fakes/FakeContactRepository";

const ali = { firstName: "علی", lastName: "احمدی", phoneNumber: "09121111111" };

describe("ContactService", () => {
  let repository;
  let service;

  beforeEach(() => {
    repository = new FakeContactRepository();
    service = new ContactService(repository);
  });

  // افزودن مخاطب با اطلاعات معتبر
  test("should add a contact with valid information", () => {
    const result = service.addContact(ali);
    expect(result.success).toBe(true);
    expect(repository.getAll()).toHaveLength(1);
  });

  // جلوگیری از افزودن بدون نام
  test("should prevent adding a contact without a name", () => {
    const result = service.addContact({ ...ali, firstName: "  " });
    expect(result.success).toBe(false);
    expect(repository.getAll()).toHaveLength(0);
  });

  // جلوگیری از افزودن بدون شماره
  test("should prevent adding a contact without a phone number", () => {
    const result = service.addContact({ ...ali, phoneNumber: "" });
    expect(result.success).toBe(false);
    expect(repository.getAll()).toHaveLength(0);
  });

  // جلوگیری از شماره تکراری
  test("should prevent adding a contact with a duplicate phone number", () => {
    service.addContact(ali);
    const result = service.addContact({ ...ali, firstName: "رضا" });
    expect(result.success).toBe(false);
    expect(repository.getAll()).toHaveLength(1);
  });

  // رد شماره دارای حروف
  test("should reject a phone number containing letters", () => {
    expect(service.addContact({ ...ali, phoneNumber: "0912abc" }).success).toBe(
      false,
    );
  });

  // رد ایمیل نامعتبر
  test("should reject an invalid email address", () => {
    expect(service.addContact({ ...ali, email: "ali@" }).success).toBe(false);
  });

  // ویرایش موفق
  test("should successfully update a contact", () => {
    const { contact } = service.addContact(ali);
    const result = service.updateContact(contact.contactId, {
      ...ali,
      lastName: "رضایی",
    });
    expect(result.success).toBe(true);
    expect(repository.getById(contact.contactId).lastName).toBe("رضایی");
  });

  // جلوگیری از ویرایش مخاطب ناموجود
  test("should prevent updating a non-existent contact", () => {
    expect(service.updateContact(99, ali).success).toBe(false);
  });

  // حذف موفق فقط مخاطب انتخاب شده
  test("should successfully delete only the selected contact", () => {
    const first = service.addContact(ali).contact;
    service.addContact({ ...ali, phoneNumber: "09122222222" });
    expect(service.deleteContact(first.contactId).success).toBe(true);
    expect(repository.getAll()).toHaveLength(1);
    expect(repository.getById(first.contactId)).toBeNull();
  });

  // جلوگیری از حذف مخاطب ناموجود
  test("should prevent deleting a non-existent contact", () => {
    expect(service.deleteContact(99).success).toBe(false);
  });

  // جست و جوی مخاطب موجود
  test("should find an existing contact", () => {
    service.addContact(ali);
    expect(service.searchContacts("احم").contacts).toHaveLength(1);
  });

  // جست و جوی مخاطب ناموجود
  test("should return no result for a non-existent contact", () => {
    service.addContact(ali);
    expect(service.searchContacts("مریم").contacts).toHaveLength(0);
  });
});
