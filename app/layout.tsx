import "./globals.css";
import { geologica, ptRootUI } from "./fonts";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import "dayjs/locale/ru";
import { getCurrentUser } from "@/features/auth/getCurrentUser";
import { AuthProvider } from "@/lib/providers/AuthProvider";
import type { Metadata } from "next";

dayjs.extend(utc);
dayjs.locale("ru");

// Layout читает cookies() для auth — пререндер в статику невозможен.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-64x64.png", sizes: "64x64", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="ru" className={`${geologica.variable} ${ptRootUI.variable}`}>
      <body>
        <AuthProvider user={user ?? null}>
          <Navbar user={user ?? null} />

          <main className="min-h-screen px-page-margin pb-inset-xl">
            {children}
          </main>
          <Footer user={user ?? null} />
        </AuthProvider>
      </body>
    </html>
  );
}
