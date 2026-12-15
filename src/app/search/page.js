import Link from "next/link";
import ContactCard from "@/presentation/components/ContactCard";
import SearchBox from "@/presentation/components/SearchBox";
import { contactService } from "@/presentation/container";

export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;
  const result = q === undefined ? null : contactService.searchContacts(q);

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="my-4 text-xl font-bold">جست‌وجوی مخاطب</h1>
      <SearchBox
        defaultValue={q}
        placeholder="نام، نام خانوادگی یا شماره تلفن"
      />
      {result?.errors.map((error) => (
        <p key={error} className="text-red-600">
          {error}
        </p>
      ))}
      {result?.success && result.contacts.length === 0 && (
        <p className="text-orange-600">مخاطبی با مشخصات واردشده یافت نشد.</p>
      )}
      <div className="flex flex-wrap justify-center gap-4">
        {result?.contacts.map((contact) => (
          <ContactCard key={contact.contactId} contact={contact} />
        ))}
      </div>
    </main>
  );
}
