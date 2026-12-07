
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menu = [
    { nama: "Beranda", href: "/" },
    { nama: "Tentang", href: "/tentang" },
    { nama: "Proyek", href: "/proyek" },
    { nama: "Kontak", href: "/kontak" },
  ];

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-utama">
          Portofolio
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
                    ? "text-blue-600 font-bold border-b-2 border-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }
              >
                {item.nama}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
