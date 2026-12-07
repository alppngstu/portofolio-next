
export const metadata = {
  title: "Kontak",
  description: "Hubungi saya melalui formulir kontak.",
};

export default function Kontak() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama md:text-4xl">
        Hubungi Saya
      </h1>

      <p className="mt-3 text-lg text-gray-700">
        Silakan isi formulir berikut untuk menghubungi saya.
      </p>

      <form className="mt-8 max-w-xl space-y-5 rounded-2xl border p-6 shadow-sm">
        <div>
          <label htmlFor="nama" className="mb-2 block font-medium">
            Nama
          </label>
          <input
            type="text"
            id="nama"
            name="nama"
            placeholder="Masukkan nama kamu"
            required
            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block font-medium">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Masukkan email kamu"
            required
            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="pesan" className="mb-2 block font-medium">
            Pesan
          </label>
          <textarea
            id="pesan"
            name="pesan"
            rows="5"
            placeholder="Tulis pesan kamu..."
            required
            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Kirim Pesan
        </button>
      </form>
    </main>
  );
}
