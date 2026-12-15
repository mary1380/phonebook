import { notFound } from "next/navigation";
import Modal from "@/presentation/components/Modal";
import { deleteContactAction } from "@/presentation/actions";
import { contactService } from "@/presentation/container";

export default async function DeletePage({ params }) {
  const { id } = await params;
  const contact = contactService.getContactById(id);
  if (!contact) notFound();

  return (
    <Modal title="حذف مخاطب" closeHref="/contacts">
      <form
        action={deleteContactAction.bind(null, contact.contactId)}
        className="p-6"
      >
        <div className="border-s-3 rounded-sm border-gray-400  px-3 py-2 bg-gray-50">
          <p>
            نام: {contact.firstName} {contact.lastName}
          </p>
          <p>
            شماره تلفن: <span dir="ltr">{contact.phoneNumber}</span>
          </p>
          <p>ایمیل: {contact.email || "—"}</p>
        </div>
        <p className="mt-6 mb-4 font-bold">آیا از حذف این مخاطب مطمئن هستید؟</p>
        <button
          type="submit"
          className="rounded-md bg-red-600 px-3 py-2 font-semibold text-white hover:bg-red-500 cursor-pointer"
        >
          بله، حذف شود
        </button>
      </form>
    </Modal>
  );
}
