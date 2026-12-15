import Link from "next/link";
import { notFound } from "next/navigation";
import { contactService } from "@/presentation/container";

export default async function ContactDetailsPage({ params }) {
  const { id } = await params;
  const contact = contactService.getContactById(id);
  if (!contact) notFound();

  const rows = [
    // ["شناسه", contact.contactId],
    ["نام", contact.firstName],
    ["نام خانوادگی", contact.lastName],
    ["شماره تلفن", contact.phoneNumber],
    ["شماره دوم", contact.alternativePhone],
    ["ایمیل", contact.email],
    ["آدرس", contact.address],
    ["توضیحات", contact.description],
  ];

  return (
    <main className="mx-auto max-w-lg p-8">
      <Link href="/contacts" className="text-blue-600">
        بازگشت به فهرست
      </Link>
      <h1 className="my-4 text-xl font-bold">اطلاعات مخاطب</h1>
      <dl className="rounded-md bg-white p-6 shadow shadow-neutral-300">
        {rows.map(([label, value]) => (
          <div key={label} className="mb-2 flex gap-2">
            <dt className="font-bold">{label}:</dt>
            <dd>{value || "—"}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex gap-3">
        <Link
          href={`/edit/${contact.contactId}`}
          className="rounded-md bg-blue-600 px-3 py-2 font-semibold text-white"
        >
          ویرایش
        </Link>
        <Link
          href={`/delete/${contact.contactId}`}
          className="rounded-md bg-red-600 px-3 py-2 font-semibold text-white"
        >
          حذف
        </Link>
      </div>
    </main>
  );
}
