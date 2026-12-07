
import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const skills = [
  { nama: "HTML", level: "Dasar" },
  { nama: "CSS", level: "Dasar" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "PHP", level: "Dasar" },
  { nama: "Laravel", level: "Dasar" },
  { nama: "MySQL", level: "Dasar" },
];

const proyekTerbaru = [
  {
    nama: "Website Portfolio",
    deskripsi: "Website portfolio pribadi menggunakan Next.js.",
    slug: "website-portfolio",
  },
  {
    nama: "Aplikasi Kasir",
    deskripsi: "Aplikasi kasir sederhana untuk membantu proses transaksi.",
    slug: "aplikasi-kasir",
  },
  {
    nama: "Desain UI",
    deskripsi: "Desain antarmuka pengguna untuk aplikasi modern.",
    slug: "desain-ui",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <Hero
        nama="Allif Pangestu Aji"
        tagline="Siswa SMK PGRI 3 Malang jurusan Pengembangan Perangkat Lunak dan Gim yang sedang belajar Web Development."
      />

      <section className="mt-10">
        <Kartu judul="Keahlian">
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill.nama}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
        </Kartu>
      </section>

      <section className="mt-10">
        <Kartu judul="3 Proyek Terbaru">
          <div className="grid gap-4 md:grid-cols-3">
            {proyekTerbaru.map((proyek) => (
              <article
                key={proyek.slug}
                className="rounded-xl border border-gray-200 p-4 dark:border-gray-700 dark:bg-gray-800"
              >
                <h3 className="text-lg font-bold text-utama dark:text-white">
                  {proyek.nama}
                </h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {proyek.deskripsi}
                </p>
                <a
                  href={`/proyek/${proyek.slug}`}
                  className="mt-4 inline-block font-medium text-blue-600 hover:underline dark:text-orange-400"
                >
                  Lihat Detail →
                </a>
              </article>
            ))}
          </div>
        </Kartu>
      </section>
    </main>
  );
}
