export function toEnglishDigits(value = "") {
  return value.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d) % 10);
}

export function normalizePhone(value = "") {
  return toEnglishDigits(value).replace(/[\s-]/g, "");
}

export function validateContact(contact) {
  const errors = {};
  const phonePattern = /^\+?\d{3,15}$/;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!contact.firstName) errors.firstName = "وارد کردن نام الزامی است.";

  if (!contact.phoneNumber)
    errors.phoneNumber = "وارد کردن شماره تلفن الزامی است.";
  else if (!phonePattern.test(contact.phoneNumber))
    errors.phoneNumber = "شماره تلفن معتبر نیست.";

  if (contact.alternativePhone && !phonePattern.test(contact.alternativePhone))
    errors.alternativePhone = "شماره تلفن دوم معتبر نیست.";

  if (contact.email && !emailPattern.test(contact.email))
    errors.email = "قالب ایمیل معتبر نیست.";

  return errors;
}
