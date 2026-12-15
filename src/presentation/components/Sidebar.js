"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  ["/add", "افزودن مخاطب"],
  ["/contacts", "فهرست مخاطبان"],
  ["/edit", "ویرایش مخاطب"],
  ["/delete", "حذف مخاطب"],
  ["/search", "جستجوی مخاطب"],
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <aside className="sticky top-0 z-30 -mx-4 -mt-4 bg-sky-50 px-4 pt-4 pb-2 md:static md:m-0 md:w-48 md:shrink-0 md:bg-transparent md:p-0">
      <div className="flex items-center justify-between md:mb-3 md:justify-center">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-lg font-bold text-blue-700 flex justify-between items-center"
        >
          <span className="ml-2">
            <img width={32} src="/icons/logo.svg" alt="دفترچه تلفن" />
          </span>
          <span className="grow w-full">دفترچه تلفن</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="منو"
          aria-expanded={open}
          className="rounded-md bg-white px-3 py-1 text-2xl shadow shadow-neutral-300 md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      <nav
        className={`absolute inset-x-4 top-full z-40 divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 ease-in-out ${open ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-2"} md:static md:max-h-none md:translate-y-0 md:opacity-100 md:shadow md:shadow-neutral-300`}
      >
        {menu.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            onClick={closeMenu}
            className={`block px-4 py-3 text-center font-semibold ${
              pathname.startsWith(href)
                ? "bg-blue-600 text-white"
                : "hover:bg-indigo-50"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
