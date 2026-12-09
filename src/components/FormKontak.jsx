
"use client";

import { useState } from "react";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");

  const [error, setError] = useState({});
  const [berhasil, setBerhasil] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorBaru = {};

    if (!nama.trim()) {
      errorBaru.nama = "Nama wajib diisi.";
    }

    if (!email.trim()) {
      errorBaru.email = "Email wajib diisi.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errorBaru.email = "Format email tidak valid.";
    }

    if (!pesan.trim()) {
      errorBaru.pesan = "Pesan wajib diisi.";
    }

    setError(errorBaru);
    setBerhasil(Object.keys(errorBaru).length === 0);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mt-8 max-w-xl space-y-5 rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
      >
        <div>
          <label htmlFor="nama" className="mb-2 block font-medium text-gray-900 dark:text-white">
            Nama
          </label>
          <input
            type="text"
            id="nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Masukkan nama kamu"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-300"
          />
          {error.nama && <p className="text-sm text-red-500">{error.nama}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block font-medium text-gray-900 dark:text-white">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email kamu"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-300"
          />
          {error.email && <p className="text-sm text-red-500">{error.email}</p>}
        </div>

        <div>
          <label htmlFor="pesan" className="mb-2 block font-medium text-gray-900 dark:text-white">
            Pesan
          </label>
          <textarea
            id="pesan"
            rows="5"
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            placeholder="Tulis pesan kamu..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-300"
          />
          {error.pesan && <p className="text-sm text-red-500">{error.pesan}</p>}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Kirim Pesan
        </button>

        {berhasil && (
          <p className="font-medium text-green-600 dark:text-green-400">
            Pesan berhasil dikirim!
          </p>
        )}
      </form>

      <p className="mt-4 text-sm text-muted-foreground">
        Form ini belum mengirim pesan. Untuk menyapa saya, tulis pesan di halaman Buku Tamu.
      </p>
    </>
  );
}
