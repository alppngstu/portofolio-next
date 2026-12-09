# Struktur Database Portofolio

Database disimpan di Supabase, project `portofolio-allif` (region Southeast Asia, Singapore). Project URL dan publishable key disimpan di `.env.local`, yang tidak ikut di-commit karena tercantum di `.gitignore` (`.env*`).

## Tabel `projects`

Daftar proyek portofolio.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()` |
| `slug` | `text` | Penanda unik proyek |
| `judul` | `text` | Judul proyek |
| `deskripsi` | `text` | Kalimat singkat tentang proyek |
| `kategori` | `text` | Kategori proyek |
| `minggu` | `text` | Minggu proyek dibuat |
| `fitur` | `text[]` | Daftar fitur proyek |
| `gambar_url` | `text` | Alamat gambar proyek |

RLS aktif. Policy `Pengunjung boleh membaca proyek`: peran `anon` boleh `select` semua baris.

## Tabel `messages`

Pesan dari formulir kontak.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()` |
| `nama` | `text` | Nama pengirim |
| `email` | `text` | Email pengirim |
| `pesan` | `text` | Isi pesan |

RLS aktif tanpa policy, sehingga pengunjung tidak bisa membaca pesan. Policy `insert` dibuat di Minggu 15.

## Tabel `skills`

Daftar keahlian.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis 1, 2, 3, ... |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()` |
| `nama` | `text` | Nama keahlian |
| `level` | `text` | Dasar, Menengah, atau Mahir |

RLS aktif. Policy `Pengunjung boleh membaca keahlian`: peran `anon` boleh `select` semua baris.


## Tabel `buku_tamu`

Pesan publik dari halaman Buku Tamu. Dibuat dengan SQL `create table` di SQL Editor.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis 1, 2, 3, ... |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()` |
| `nama` | `text` | Nama pengirim (wajib) |
| `pesan` | `text` | Isi pesan (wajib) |
| `disematkan` | `bool` | `true` jika pesan disematkan di atas, bawaan `false` |

RLS aktif. Policy `Pengunjung boleh membaca buku tamu` (`select`) dan `Pengunjung boleh menulis buku tamu` (`insert`) untuk peran `anon`. Mengubah dan menghapus pesan hanya lewat halaman `/kelola` dengan secret key.
