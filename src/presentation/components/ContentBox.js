"use client";

import { usePathname } from "next/navigation";

export default function ContentBox({ children }) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className="min-h-[80vh] relative flex-1 rounded-2xl bg-white/60 shadow shadow-neutral-300 md:mt-10 md:min-h-0 scrollbar-thin md:overflow-y-auto scrollbar-thumb-gray-400 scrollbar-track-indigo-100"
    >
      {children}
    </div>
  );
}
