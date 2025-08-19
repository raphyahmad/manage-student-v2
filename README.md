# keloladatasiswa

Aplikasi CRUD sederhana Next.js + MongoDB Atlas untuk mengelola data siswa. Siap deploy ke Vercel dengan proteksi API Key.

## Fitur
- Tambah, lihat, edit, hapus data siswa
- Koneksi database via environment variable (aman untuk PAAS)
- Proteksi API dengan API Key (mencegah spam)
- UI sederhana dengan desain elegan bergaya Jepang klasik

## Cara Jalankan Lokal
1. Clone repo ini
2. Install dependencies:
   ```bash
   npm install
   ```
3. Isi file `.env` dengan konfigurasi berikut:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/school
   API_KEY=your_secret_api_key_here
   NEXT_PUBLIC_API_KEY=your_secret_api_key_here
   ```
4. Jalankan development server:
   ```bash
   npm run dev
   ```
5. Buka [http://localhost:3000](http://localhost:3000)

## Deploy ke Vercel
1. Push ke GitHub
2. Import ke Vercel
3. Tambahkan environment variables di Settings → Environment Variables:
   - `MONGO_URI`: String koneksi MongoDB Atlas
   - `API_KEY`: Kunci API untuk proteksi backend
   - `NEXT_PUBLIC_API_KEY`: Kunci API untuk frontend (harus sama dengan API_KEY)
4. Deploy

## Keamanan API
API dilindungi dengan sistem API Key. Setiap request harus menyertakan header:
```
x-api-key: your_secret_api_key_here
```

Tanpa API key yang valid, semua endpoint akan mengembalikan response 401 Unauthorized.

## Struktur Folder
- `app/api/students/route.js` — API CRUD siswa dengan proteksi API key
- `lib/mongodb.js` — koneksi database
- `app/page.js` — frontend dengan desain Jepang klasik
- `app/layout.js` — layout aplikasi
- `app/globals.css` — styling dan animasi

## Endpoint API
- `GET /api/students` - Mendapatkan semua data siswa
- `POST /api/students` - Menambah siswa baru
- `PUT /api/students?id={id}` - Mengupdate data siswa
- `DELETE /api/students?id={id}` - Menghapus siswa

---

> **Catatan Keamanan:**
> - Jangan commit file `.env` ke repo publik!
> - Gunakan API key yang kuat dan unik untuk production
> - API key harus sama antara `API_KEY` dan `NEXT_PUBLIC_API_KEY`
