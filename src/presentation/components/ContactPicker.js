import Link from "next/link";
import SearchBox from "./SearchBox";
import { contactService } from "../container";
import getColor from "./getColor";

export default function ContactPicker({ title, basePath, query }) {
  const contacts = contactService.findContacts(query);

  return (
    <main className="mx-auto max-w-lg p-8">
      <h1 className="my-4 text-xl font-bold">{title}</h1>
      <SearchBox defaultValue={query} placeholder="نام یا شماره تلفن" />
      {contacts.length === 0 && <p>مخاطبی با مشخصات واردشده یافت نشد.</p>}
      {contacts.map((c) => (
        <Link
          key={c.contactId}
          href={`${basePath}/${c.contactId}`}
          className="mb-2 flex justify-between rounded-md bg-white  shadow shadow-neutral-300 hover:bg-indigo-50 overflow-hidden"
        >
          <span
            style={{
              backgroundColor: getColor(`${c.firstName} ${c.lastName}`.trim()),
              width: 15,
            }}
          ></span>
          <span className="p-3 w-1/2">
            {c.firstName} {c.lastName}
          </span>
          <span dir="ltr" className="p-3">
            {c.phoneNumber}
          </span>
          <span
            style={{
              backgroundColor: getColor(`${c.firstName} ${c.lastName}`.trim()),
              width: 15,
            }}
          ></span>
        </Link>
      ))}
    </main>
  );
}
