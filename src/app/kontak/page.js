
import FormKontak from "@/components/FormKontak";

export const metadata = {
  title: "Kontak",
  description: "Hubungi saya melalui formulir kontak.",
};

export default function Kontak() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <h1 className="text-3xl font-bold text-gray-900 md:text-4xl dark:!text-white">
        Hubungi Saya
      </h1>

      <p className="mt-3 text-lg text-gray-700 dark:!text-gray-100">
        Silakan isi formulir berikut untuk menghubungi saya.
      </p>

      <FormKontak />
    </main>
  );
}
