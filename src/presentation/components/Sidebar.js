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
    <aside className="md:w-48 md:shrink-0">
      <div className="mb-3 flex items-center justify-between md:justify-center">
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
        className={`${open ? "block" : "hidden"} divide-y divide-gray-200 overflow-hidden rounded-xl bg-white shadow shadow-neutral-300 md:block`}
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
