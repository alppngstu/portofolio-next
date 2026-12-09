import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Geist } from "next/font/google";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Portofolio Saya",
    template: "%s | Portofolio Saya",
  },
  description: "Website portofolio pribadi saya",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}