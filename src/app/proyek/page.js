
import FilterProyek from "@/components/FilterProyek";

const daftarProyek = [
  {
    slug: "website-portfolio",
    judul: "Website Portfolio",
    deskripsi: "Website portfolio pribadi menggunakan Next.js.",
    kategori: "Next.js",
  },
  {
    slug: "aplikasi-kasir",
    judul: "Aplikasi Kasir",
    deskripsi: "Aplikasi kasir sederhana untuk transaksi.",
    kategori: "JavaScript",
  },
  {
    slug: "desain-ui",
    judul: "Desain UI",
    deskripsi: "Desain antarmuka pengguna aplikasi modern.",
    kategori: "CSS",
  },
];

export default function DaftarProyek() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 text-gray-900 dark:text-white">
      <h1 className="text-3xl font-bold text-utama dark:text-white md:text-4xl">
        Proyek Saya
      </h1>

      <div className="mt-6">
        <FilterProyek proyek={daftarProyek} />
      </div>
    </main>
  );
}
