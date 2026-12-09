
export const metadata = {
  title: "Tentang Saya",
  description: "Profil, hobi, cita-cita, dan jadwal belajar saya.",
};

const jadwal = [
  { hari: "Senin", waktu: "19.00–20.00", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Selasa", waktu: "19.00–20.00", kegiatan: "Belajar JavaScript" },
  { hari: "Rabu", waktu: "19.00–20.00", kegiatan: "Latihan membuat halaman website" },
  { hari: "Kamis", waktu: "19.00–20.00", kegiatan: "Belajar PHP dan Laravel" },
  { hari: "Jumat", waktu: "19.00–20.00", kegiatan: "Belajar MySQL" },
  { hari: "Sabtu", waktu: "09.00–11.00", kegiatan: "Mengerjakan project website" },
  { hari: "Minggu", waktu: "19.00–20.00", kegiatan: "Mengulang materi dan istirahat" },
];

export default function Tentang() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 text-gray-900 dark:text-white">
      <h1 className="text-3xl font-bold text-utama md:text-4xl dark:text-white">
        Tentang Saya
      </h1>

      <section className="mt-6 rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="text-2xl font-bold text-utama dark:text-white">
          Profil Saya
        </h2>
        <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
          Halo! Nama saya Allif Pangestu Aji. Saya merupakan siswa
          SMK PGRI 3 Malang jurusan Pengembangan Perangkat Lunak dan Gim.
        </p>
        <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
          Saya tertarik dengan dunia teknologi, khususnya pengembangan
          website. Saat ini saya sedang mempelajari HTML, CSS, JavaScript,
          PHP, Laravel, dan MySQL.
        </p>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="text-2xl font-bold text-utama dark:text-white">
            Hobi
          </h2>
          <ul className="mt-3 list-disc pl-6 text-lg text-gray-700 dark:text-gray-300">
            <li>Mengaji Al-Qur&apos;an</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="text-2xl font-bold text-utama dark:text-white">
            Cita-cita
          </h2>
          <ul className="mt-3 list-disc pl-6 text-lg text-gray-700 dark:text-gray-300">
            <li>Menjadi Frontend Developer</li>
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-gray-200 p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
        <h2 className="mb-4 text-2xl font-bold text-utama dark:text-white">
          Jadwal Belajar Mingguan
        </h2>

        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white">
                <th
                  scope="col"
                  className="border-b border-gray-200 p-3 dark:border-gray-700"
                >
                  Hari
                </th>
                <th
                  scope="col"
                  className="border-b border-gray-200 p-3 dark:border-gray-700"
                >
                  Waktu
                </th>
                <th
                  scope="col"
                  className="border-b border-gray-200 p-3 dark:border-gray-700"
                >
                  Kegiatan
                </th>
              </tr>
            </thead>
            <tbody>
              {jadwal.map((item) => (
                <tr
                  key={item.hari}
                  className="odd:bg-white even:bg-gray-50 dark:odd:bg-gray-900 dark:even:bg-gray-800"
                >
                  <th
                    scope="row"
                    className="border-b border-gray-200 p-3 font-medium dark:border-gray-700"
                  >
                    {item.hari}
                  </th>
                  <td className="whitespace-nowrap border-b border-gray-200 p-3 dark:border-gray-700">
                    {item.waktu}
                  </td>
                  <td className="border-b border-gray-200 p-3 dark:border-gray-700">
                    {item.kegiatan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
