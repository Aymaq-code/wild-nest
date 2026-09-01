import { Josefin_Sans } from "next/font/google";
import { metadata } from "@/config/mainMetadata";
import "@/styles/globals.css";
import Providers from "@/hooks/SessionProvider";

import ToastProvider from "@/components/ui/ToastProvider";
import Header from "@/components/ui/Header";

export { metadata };

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr">
      <body className={josefin.className}>
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
        <ToastProvider />
      </body>
    </html>
  );
}
