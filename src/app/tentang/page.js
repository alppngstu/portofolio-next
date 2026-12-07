
export const metadata = {
  title: "Tentang Saya",
  description: "Profil, hobi, dan cita-cita saya.",
};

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
            <li>Mengaji Al-Qur'an</li>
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
    </main>
  );
}
