import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const hobi = ["Mengaji Al-Qur'an", "Bermain Futsal"];

const citaCita = [
  "Menjadi Frontend Developer",
  "Membuat website yang menarik, responsif, dan interaktif",
];

const skills = [
  { nama: "HTML", level: "Dasar" },
  { nama: "CSS", level: "Dasar" },
  { nama: "JavaScript", level: "Dasar" },
  { nama: "PHP", level: "Dasar" },
  { nama: "Laravel", level: "Dasar" },
  { nama: "MySQL", level: "Dasar" },
];

const jadwal = [
  { hari: "Senin", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Selasa", kegiatan: "Belajar JavaScript" },
  { hari: "Rabu", kegiatan: "Latihan membuat halaman website" },
  { hari: "Kamis", kegiatan: "Belajar PHP dan Laravel" },
  { hari: "Jumat", kegiatan: "Belajar MySQL" },
  { hari: "Sabtu", kegiatan: "Mengerjakan project website" },
  { hari: "Minggu", kegiatan: "Mengulang materi dan istirahat" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <Hero
        nama="Allif Pangestu Aji"
        tagline="Siswa SMK PGRI 3 Malang jurusan Pengembangan Perangkat Lunak dan Gim yang sedang belajar Web Development."
      />

      <div className="mt-10 grid gap-6">
        <Kartu judul="Tentang Saya">
          <p className="leading-relaxed text-gray-700">
            Halo! Nama saya Allif Pangestu Aji. Saya merupakan siswa SMK PGRI
            3 Malang jurusan Pengembangan Perangkat Lunak dan Gim. Saya
            tertarik dengan dunia teknologi, khususnya pengembangan website.
            Saat ini saya sedang mempelajari HTML, CSS, JavaScript, PHP,
            Laravel, dan MySQL untuk mengembangkan kemampuan programming saya.
          </p>
        </Kartu>

        <div className="grid gap-6 md:grid-cols-2">
          <Kartu judul="Hobi">
            <ul className="list-inside list-disc space-y-2 text-gray-700">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <ul className="list-inside list-disc space-y-2 text-gray-700">
              {citaCita.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>
        </div>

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

        <Kartu judul="Jadwal Belajar">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3">Hari</th>
                  <th className="border p-3">Kegiatan</th>
                </tr>
              </thead>
              <tbody>
                {jadwal.map((item) => (
                  <tr key={item.hari}>
                    <td className="border p-3 font-medium">{item.hari}</td>
                    <td className="border p-3">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>
      </div>
    </main>
  );
}