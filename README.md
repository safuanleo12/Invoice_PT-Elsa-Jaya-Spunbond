# PT. Elsa Jaya Spunbond - Invoice App (PWA GitHub Pages)

Paket ini membungkus Web App **Google Apps Script** Anda menjadi **Progressive Web App (PWA)** yang bisa di-install di HP Android, iPhone, maupun Desktop (Chrome/Edge), serta **dirancang terisolasi penuh agar tidak menimpa atau mengganggu PWA yang sudah ada** (seperti *Warehouse Inventory Control EJS* atau *Sakira Supply*).

---

## Perlindungan Anti-Menimpa PWA Lama

1. **ID & Start URL Unik (`manifest-ejs-invoice.json`):**
   - `"id": "./?app=ejs-invoice-app"`
   - `"start_url": "./?app=ejs-invoice-app"`
   - `"scope": "./"`
   Memastikan Android, iOS, dan Chrome mengenali aplikasi ini sebagai **aplikasi tersendiri** dan tidak menimpa ikon PWA lain meskipun berada di akun `username.github.io` yang sama.
2. **Nama File Unik:**
   - Menggunakan `manifest-ejs-invoice.json`, `sw-ejs-invoice.js`, dan ikon berawalan `ejs-invoice-*` (tidak bentrok dengan `manifest.json` / `sw.js` milik PWA lain).
3. **Cache & Storage Terisolasi:**
   - Service Worker hanya mengelola cache dengan prefix `ejs-invoice-shell-` dan hanya memproses request di dalam `scope` foldernya sendiri, sehingga tidak pernah menghapus cache PWA lain.
   - Kunci penyimpanan browser (`localStorage` & `sessionStorage`) memakai prefix `ejs_invoice_*`.
4. **Auto-Update Google Apps Script:**
   - Service Worker tidak pernah meng-cache domain `script.google.com`, sehingga setiap pembaruan deployment Google Apps Script langsung tampil di PWA.

---

## Struktur File

```text
ejs-invoice-pwa/
├── index.html
├── manifest-ejs-invoice.json
├── sw-ejs-invoice.js
├── .nojekyll
├── README.md
└── icons/
    ├── ejs-invoice-192.png
    ├── ejs-invoice-512.png
    ├── ejs-invoice-maskable-192.png
    ├── ejs-invoice-maskable-512.png
    ├── ejs-invoice-apple-180.png
    └── ejs-invoice-favicon-32.png
```

---

## Cara Deploy ke GitHub Pages (Tanpa Menimpa PWA Lama)

> **PENTING:** Jangan menimpa `index.html` di folder root repository PWA yang sudah ada. Pilih salah satu dari 2 cara aman di bawah ini:

### Opsi 1 (Direkomendasikan): Buat Repository GitHub Baru
1. Buat repository baru di GitHub dengan nama berbeda, misalnya: **`ejs-invoice-app`** (set **Public**).
2. Upload seluruh isi folder `ejs-invoice-pwa/` (`index.html`, `manifest-ejs-invoice.json`, `sw-ejs-invoice.js`, `.nojekyll`, dan folder `icons/`) ke branch `main`.
3. Buka **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → klik **Save**.
4. Tunggu 1–2 menit, lalu buka:
   `https://<username>.github.io/ejs-invoice-app/`

### Opsi 2: Gabung di Repository Lama Menggunakan Subfolder Khusus
Jika Anda ingin menaruhnya di dalam repository GitHub Pages yang sudah ada:
1. Buat folder baru bernama **`invoice`** di dalam repository Anda.
2. Upload seluruh isi folder `ejs-invoice-pwa/` ke dalam folder **`invoice/`** tersebut (sehingga `index.html` lama di root tetap utuh).
3. Aplikasi bisa diakses di:
   `https://<username>.github.io/<nama-repo-lama>/invoice/`

---

## Pastikan Setting Google Apps Script (`Code.gs`)

Agar Google mengizinkan Web App tampil di dalam PWA GitHub Pages, pastikan fungsi `doGet()` di `Code.gs` sudah memiliki `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`:

```javascript
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('PT. Elsa Jaya Spunbond - Invoice App')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
```

> **Setting Deploy Web App:**
> - **Execute as:** `Me`
> - **Who has access:** `Anyone`

---

## Cara Install di Perangkat

- **Android (Chrome):** Buka link GitHub Pages → ketuk tombol **Install** pada banner bawah (atau menu `⋮` → **Install app**).
- **iPhone / iPad (Safari):** Buka link GitHub Pages → ketuk tombol **Bagikan (Share)** → pilih **Tambahkan ke Layar Utama (Add to Home Screen)**.
- **Desktop (Chrome / Edge):** Buka link GitHub Pages → klik ikon **Install** di sisi kanan address bar.
