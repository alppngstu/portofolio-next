import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  const { data: proyekTerbaru } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <Hero
        nama="Allif Pangestu Aji"
        tagline="Siswa SMK PGRI 3 Malang jurusan Pengembangan Perangkat Lunak dan Gim yang sedang belajar Web Development."
      />

      <section className="mt-10">
        <Kartu judul="Keahlian">
          <div className="grid gap-4 md:grid-cols-3">
            {skills?.map((skill) => (
              <SkillCard
                key={skill.id}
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
            {proyekTerbaru?.map((proyek) => (
              <article
                key={proyek.id}
                className="rounded-xl border border-gray-200 p-4 dark:border-gray-700 dark:bg-gray-800"
              >
                <h3 className="text-lg font-bold text-utama dark:text-white">
                  {proyek.judul}
                </h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {proyek.deskripsi}
                </p>
                <Link
                  href={`/proyek/${proyek.slug}`}
                  className="mt-4 inline-block font-medium text-blue-600 hover:underline dark:text-orange-400"
                >
                  Lihat Detail →
                </Link>
              </article>
            ))}
          </div>
        </Kartu>
      </section>
    </main>
  );
}