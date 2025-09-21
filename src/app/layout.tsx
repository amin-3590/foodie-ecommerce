import type { Metadata } from "next";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.rtl.min.css'
import BootstrapClient from "@/components/library/BootstrapClient";
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "foodie",
  description: "Foodie Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <Header />
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
