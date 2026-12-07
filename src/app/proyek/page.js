
import Link from "next/link";

const daftarProyek = [
  {
    slug: "website-portfolio",
    judul: "Website Portfolio",
    deskripsi: "Website portfolio pribadi menggunakan Next.js.",
  },
  {
    slug: "aplikasi-kasir",
    judul: "Aplikasi Kasir",
    deskripsi: "Aplikasi kasir sederhana untuk transaksi.",
  },
  {
    slug: "desain-ui",
    judul: "Desain UI",
    deskripsi: "Desain antarmuka pengguna aplikasi modern.",
  },
];

export default function DaftarProyek() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama md:text-4xl">
        Proyek Saya
      </h1>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {daftarProyek.map((proyek) => (
          <div
            key={proyek.slug}
            className="rounded-xl border p-5 shadow-sm"
          >
            <h2 className="text-xl font-bold">
              {proyek.judul}
            </h2>

            <p className="mt-2 text-gray-600">
              {proyek.deskripsi}
            </p>

            <Link
              href={`/proyek/${proyek.slug}`}
              className="mt-4 inline-block font-semibold text-utama hover:underline"
            >
              Lihat Detail →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
