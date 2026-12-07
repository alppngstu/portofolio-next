import Link from "next/link";

export default function ProyekCard({ proyek }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      <h2 className="text-xl font-bold text-utama dark:text-white">
        {proyek.judul}
      </h2>

      <p className="mt-2 text-gray-600 dark:text-gray-300">
        {proyek.deskripsi}
      </p>

      <p className="mt-3 text-sm font-medium text-gray-500 dark:text-gray-400">
        Kategori: {proyek.kategori}
      </p>

      <Link
        href={`/proyek/${proyek.slug}`}
        className="mt-4 inline-block font-semibold text-utama hover:underline dark:text-orange-400"
      >
        Lihat Detail →
      </Link>
    </article>
  );
}
