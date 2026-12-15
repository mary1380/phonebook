import ContactForm from "@/presentation/components/ContactForm";
import Modal from "@/presentation/components/Modal";
import { addContactAction } from "@/presentation/actions";

export default function AddPage() {
  return (
    <Modal title="افزودن مخاطب" closeHref="/contacts">
      <ContactForm
        action={addContactAction}
        submitLabel="ثبت مخاطب"
        resetOnSuccess
      />
    </Modal>
  );
}
