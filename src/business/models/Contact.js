export class Contact {
  constructor({
    contactId = null,
    firstName = "",
    lastName = "",
    phoneNumber = "",
    alternativePhone = "",
    email = "",
    address = "",
    description = "",
  } = {}) {
    this.contactId = contactId;
    this.firstName = firstName;
    this.lastName = lastName;
    this.phoneNumber = phoneNumber;
    this.alternativePhone = alternativePhone;
    this.email = email;
    this.address = address;
    this.description = description;
  }
}
