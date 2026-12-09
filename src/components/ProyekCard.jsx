
import Link from "next/link";
import Image from "next/image";

export default function ProyekCard({ proyek }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800">
      {proyek.gambar_url && (
        <div className="relative mb-4 h-36 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900">
          <Image
            src={proyek.gambar_url}
            alt={proyek.gambarAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
          />
        </div>
      )}

      <p className="text-sm font-semibold text-aksen dark:text-red-400">
        {proyek.minggu}
      </p>
      <h2 className="mt-1 text-xl font-bold text-utama dark:text-white">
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
        className="mt-4 inline-block rounded-lg bg-utama px-4 py-2 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksen dark:bg-blue-700 dark:hover:bg-blue-600"
      >
        Lihat Detail
      </Link>
    </article>
  );
}
