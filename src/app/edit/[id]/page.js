import { notFound } from "next/navigation";
import ContactForm from "@/presentation/components/ContactForm";
import Modal from "@/presentation/components/Modal";
import { updateContactAction } from "@/presentation/actions";
import { contactService } from "@/presentation/container";

export default async function EditPage({ params }) {
  const { id } = await params;
  const contact = contactService.getContactById(id);
  if (!contact) notFound();

  return (
    <Modal title="ویرایش مخاطب" closeHref="/contacts">
      <ContactForm
        action={updateContactAction.bind(null, contact.contactId)}
        initialValues={{ ...contact }}
        submitLabel="ذخیره تغییرات"
      />
    </Modal>
  );
}
