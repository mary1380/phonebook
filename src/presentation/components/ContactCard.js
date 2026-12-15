import Link from "next/link";
import getColor from "./getColor";

export default function ContactCard({ contact }) {
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();
  const initials = fullName
    .split(" ")
    .map((word) => word[0])
    .join("\u200c");
  return (
    <div className="flex w-full flex-col overflow-hidden rounded-md bg-gray-50 shadow shadow-neutral-300 sm:w-56 justify-between">
      <Link href={`/contacts/${contact.contactId}`} className="block">
        <div className="flex items-center border-b border-gray-200 ">
          <span
            className="p-3 text-white text-center"
            style={{ backgroundColor: getColor(fullName) }}
          >
            {initials}
          </span>
          <div className="grow text-center text-gray-600">{fullName}</div>
        </div>
      </Link>

      <div className="flex justify-evenly bg-indigo-50 ">
        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="flex grow justify-center hover:bg-blue-300 transition duration-150 ease-in-out py-1"
          >
            <img src="icons/email.svg" alt="ایمیل" className="w-8 p-1.5" />
          </a>
        )}

        <a
          href={`tel:${contact.phoneNumber}`}
          className="flex grow justify-center hover:bg-green-300 transition duration-150 ease-in-out py-1"
        >
          <img src="icons/phone.svg" alt="تماس" className="w-8 p-1.5" />
        </a>

        <Link
          href={`/edit/${contact.contactId}`}
          className="flex grow justify-center hover:bg-orange-200 transition duration-150 ease-in-out py-1"
        >
          <img src="/icons/edit.svg" alt="ویرایش" className="w-8 p-1.5" />
        </Link>

        <Link
          href={`/delete/${contact.contactId}`}
          className="flex grow justify-center hover:bg-red-300 transition duration-150 ease-in-out py-1"
        >
          <img src="/icons/delete.svg" alt="حذف" className="w-8 p-1.5" />
        </Link>
      </div>
    </div>
  );
}
