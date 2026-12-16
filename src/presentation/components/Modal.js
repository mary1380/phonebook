import Link from "next/link";

export default function Modal({ title, closeHref, children }) {
  return (
    <main className="fixed inset-0 z-50 overflow-y-auto bg-gray-500/75">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="w-full max-w-xl rounded-md bg-white p-4">
          <div className="flex items-center justify-between px-6 pt-2">
            <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
            <Link
              href={closeHref}
              className="rounded-md  px-3 py-1 bg-gray-50   hover:bg-gray-100"
            >
              <img src="/icons/close.svg" alt="بستن فرم" className="w-6" />
            </Link>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}
