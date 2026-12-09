
export const metadata = {
  title: "Tentang Saya",
  description: "Profil, hobi, dan cita-cita saya.",
};

export default function Tentang() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama md:text-4xl">
        Tentang Saya
      </h1>

      <section className="mt-6 rounded-2xl border p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-utama">
          Profil Saya
        </h2>
        <p className="mt-3 text-lg text-gray-700">
          Halo! Nama saya Allif Pangestu Aji. Saya merupakan siswa
          SMK PGRI 3 Malang jurusan Pengembangan Perangkat Lunak
          dan Gim.
        </p>
        <p className="mt-3 text-lg text-gray-700">
          Saya tertarik dengan dunia teknologi, khususnya
          pengembangan website. Saat ini saya sedang mempelajari
          HTML, CSS, JavaScript, PHP, Laravel, dan MySQL untuk
          mengembangkan kemampuan programming saya.
        </p>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-utama">Hobi</h2>
          <ul className="mt-3 list-disc pl-6 text-lg text-gray-700">
            <li>Mengaji Al-Qur&apos;an</li>
            <li>Futsal</li>
          </ul>
        </section>

        <section className="rounded-2xl border p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-utama">
            Cita-cita
          </h2>
          <ul className="mt-3 list-disc pl-6 text-lg text-gray-700">
            <li>Menjadi Frontend Developer</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
