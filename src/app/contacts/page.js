import ContactCard from "@/presentation/components/ContactCard";
import Toast from "@/presentation/components/Toast";
import { contactService } from "@/presentation/container";
import Link from "next/link";

const messages = {
  deleted: "مخاطب با موفقیت حذف شد.",
  "not-found": "مخاطب موردنظر وجود ندارد.",
};

export default async function ContactsPage({ searchParams }) {
  const { status } = await searchParams;
  const contacts = contactService.getAllContacts();

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="my-4 text-xl font-bold">فهرست مخاطبان</h1>

      <div className="fixed left-5 top-5 z-50 flex flex-col gap-3">
        {messages[status] && (
          <Toast type="success" message={messages[status]} />
        )}
      </div>
      <Link
        href="/add"
        className="mb-6 block rounded-md bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-500 sm:mx-auto sm:w-40"
      >
        مخاطب جدید
      </Link>
      {contacts.length === 0 && <p>دفترچه تلفن خالی است.</p>}
      <div className="flex flex-wrap justify-center gap-4">
        {contacts.map((contact) => (
          <ContactCard key={contact.contactId} contact={contact} />
        ))}
      </div>
    </main>
  );
}
