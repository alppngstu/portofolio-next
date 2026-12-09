import Link from "next/link";
import { supabase } from "@/lib/supabase";
import FilterProyek from "@/components/FilterProyek";

export default async function ProyekPage() {
  const { data: proyek, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold">Daftar Proyek</h1>
        <p className="mt-4 text-red-500">
          Gagal mengambil data proyek.
        </p>
      </main>
    );
  }

  if (!proyek || proyek.length === 0) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold">Daftar Proyek</h1>
        <p className="mt-4">Belum ada proyek.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-white">
        Daftar Proyek
      </h1>

      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Berikut adalah proyek-proyek yang telah saya kerjakan.
      </p>

      <div className="mt-8">
        <FilterProyek proyek={proyek} />
      </div>
    </main>
  );
}