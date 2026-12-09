
"use client";

import { useState } from "react";
import ProyekCard from "./ProyekCard";

export default function FilterProyek({ proyek }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [kata, setKata] = useState("");

  const kategori = [
    "Semua",
    ...new Set(proyek.map((item) => item.kategori)),
  ];

  const hasil = proyek.filter((p) => {
    const cocokKategori =
      kategoriAktif === "Semua" ||
      p.kategori === kategoriAktif;

    const cocokPencarian =
      p.judul.toLowerCase().includes(kata.toLowerCase()) ||
      p.deskripsi.toLowerCase().includes(kata.toLowerCase()) ||
      p.minggu.toLowerCase().includes(kata.toLowerCase());

    return cocokKategori && cocokPencarian;
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-3">
        {kategori.map((item) => (
          <button
            key={item}
            onClick={() => setKategoriAktif(item)}
            className={
              kategoriAktif === item
                ? "rounded-lg border border-aksen bg-aksen px-4 py-2 font-semibold text-white"
                : "rounded-lg border border-gray-300 px-4 py-2 font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mb-6">
        <input
          type="text"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Cari proyek..."
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
        />

        {kata !== "" && (
          <button
            onClick={() => setKata("")}
            className="mt-2 font-medium text-blue-600 hover:underline dark:text-orange-400"
          >
            Hapus pencarian
          </button>
        )}
      </div>

      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Menampilkan {hasil.length} dari {proyek.length} proyek
      </p>

      {hasil.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((p) => (
            <ProyekCard key={p.slug} proyek={p} />
          ))}
        </div>
      ) : (
        <p className="rounded-lg bg-gray-100 p-5 text-center text-gray-600 dark:bg-gray-800 dark:text-gray-300">
          Proyek tidak ditemukan.
        </p>
      )}
    </div>
  );
}
