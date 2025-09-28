import type { Metadata } from "next";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.rtl.min.css'
import BootstrapClient from "@/components/library/BootstrapClient";
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import Header from "@/components/layout/Header";
import ToastContainer from '@/components/library/Toastify';
import Footer from "@/components/layout/Footer";
import Providers from "@/components/library/ProgressBarProvider";
import { AuthProvider } from "@/context/AuthContext";
import ProvidersCart from "@/redux/Provider";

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
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth">
      <body>
        <ProvidersCart>
          <AuthProvider>
            <Providers>
              <Header />

              {children}

              <Footer />
              <BootstrapClient />
              <ToastContainer />
            </Providers>
          </AuthProvider>
        </ProvidersCart>

      </body>
    </html>
  );
}
