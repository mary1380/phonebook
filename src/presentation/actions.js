"use server";

import { revalidatePath } from "next/cache";
import { contactService } from "./container";
import { redirect } from "next/navigation";

export async function addContactAction(data) {
  const { success, errors, message, invalidFields } =
    contactService.addContact(data);
  if (success) revalidatePath("/contacts");
  return { success, errors, message, invalidFields };
}

export async function updateContactAction(contactId, data) {
  const { success, errors, message, invalidFields } =
    contactService.updateContact(contactId, data);
  if (success) revalidatePath("/contacts");
  return { success, errors, message, invalidFields };
}

export async function deleteContactAction(contactId) {
  const { success } = contactService.deleteContact(contactId);
  revalidatePath("/contacts");
  redirect(success ? "/contacts?status=deleted" : "/contacts?status=not-found");
}
