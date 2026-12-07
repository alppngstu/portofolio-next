
const daftarProyek = [
  {
    slug: "website-portfolio",
    judul: "Website Portfolio",
    deskripsi: "Website portfolio pribadi menggunakan Next.js dan Tailwind CSS.",
    teknologi: "Next.js, React, Tailwind CSS",
  },
  {
    slug: "aplikasi-kasir",
    judul: "Aplikasi Kasir",
    deskripsi: "Aplikasi kasir sederhana untuk membantu proses transaksi.",
    teknologi: "React, JavaScript",
  },
  {
    slug: "desain-ui",
    judul: "Desain UI",
    deskripsi: "Desain antarmuka pengguna untuk aplikasi modern.",
    teknologi: "Figma, UI/UX",
  },
];

export function generateStaticParams() {
  return daftarProyek.map((proyek) => ({
    slug: proyek.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const proyek = daftarProyek.find(
    (item) => item.slug === slug
  );

  if (!proyek) {
    return {
      title: "Proyek tidak ditemukan",
    };
  }

  return {
    title: proyek.judul,
    description: proyek.deskripsi,
  };
}

export default async function DetailProyek({ params }) {
  const { slug } = await params;

  const proyek = daftarProyek.find(
    (item) => item.slug === slug
  );

  if (!proyek) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold">Proyek tidak ditemukan</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama md:text-4xl">
        {proyek.judul}
      </h1>

      <p className="mt-4 text-lg text-gray-700">
        {proyek.deskripsi}
      </p>

      <p className="mt-4 text-gray-600">
        <strong>Teknologi:</strong> {proyek.teknologi}
      </p>
    </main>
  );
}
