import { Vazirmatn } from "next/font/google";
import ContentBox from "@/presentation/components/ContentBox";
import Sidebar from "@/presentation/components/Sidebar";
import "./globals.css";

const font = Vazirmatn({ subsets: ["arabic", "latin"] });

export const metadata = { title: "دفترچه تلفن" };

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${font.className} min-h-screen bg-sky-50 text-gray-700`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 p-4 md:h-screen md:flex-row">
          <Sidebar />
          <ContentBox>{children}</ContentBox>
        </div>
      </body>
    </html>
  );
}
