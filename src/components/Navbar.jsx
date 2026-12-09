"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import TombolTema from "./TombolTema";

export default function Navbar() {
  const pathname = usePathname();

  const menu = [
  { nama: "Beranda", href: "/" },
  { nama: "Tentang", href: "/tentang" },
  { nama: "Proyek", href: "/proyek" },
  { nama: "Buku Tamu", href: "/buku-tamu" },
  { nama: "Kontak", href: "/kontak" },
];

  return (
    <nav className="w-full bg-white text-gray-900 shadow-sm dark:bg-gray-900 dark:text-white">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold text-utama dark:text-white"
        >
          Allif Pangestu Aji
        </Link>

        <div className="flex gap-5 font-medium">
          {menu.map((item) => {
            const aktif =
              pathname === item.href ||
              (item.href === "/proyek" &&
                pathname.startsWith("/proyek/"));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  aktif
                    ? "text-blue-600 font-bold border-b-2 border-blue-600 dark:text-red-400 dark:border-red-400"
                    : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-white"
                }
              >
                {item.nama}
              </Link>
            );
          })}
        </div>

        <TombolTema />
      </div>
    </nav>
  );
}