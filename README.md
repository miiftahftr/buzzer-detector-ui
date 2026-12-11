<div align="center">

# 🖥️ Buzzer Detector UI
**Antarmuka Web Interaktif Purwarupa Klasifikasi Akun Buzzer Media Sosial**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

*Antarmuka Demonstrasi Sidang Tugas Akhir (Skripsi) — Universitas AMIKOM Yogyakarta*

</div>

---

## 📌 Tentang Aplikasi

**Buzzer Detector UI** adalah aplikasi web *frontend* statis yang ringan, responsif, dan bebas ketergantungan *framework* berat, dirancang sebagai antarmuka demonstrasi interaktif untuk model **Hybrid Stacking Ensemble Learning**.

Aplikasi ini berkomunikasi secara asinkron (`Fetch API`) dengan layanan backend [`buzzer-detector-api`](https://github.com/MiftahElfn/buzzer-detector-api) yang di-host di Render untuk menampilkan hasil klasifikasi akun media sosial secara *real-time*.

---

## ✨ Fitur Utama Antarmuka

- **🟢 Indikator Status Server Otomatis (`/health`):** Secara otomatis memeriksa kesiapan API backend saat halaman dimuat sehingga pengguna langsung mengetahui apakah *server* dalam kondisi aktif (*online*) atau sedang *cold start*.
- **⚡ 1-Click Demo Presets:** Dilengkapi 3 skenario pengujian cepat (*Buzzer Spam Ekstrem*, *Portal Berita / Edge Case*, dan *Akun Organik Normal*) untuk mempercepat demonstrasi tanpa risiko salah ketik parameter.
- **📊 Visualisasi Probabilitas 2-Level:**
  - **Level-1 (*Meta-Learner*):** Banner keputusan akhir (`Buzzer` vs `Non-Buzzer`) lengkap dengan *progress bar* probabilitas masing-masing kelas.
  - **Level-0 (*Base Learners Breakdown*):** Kartu rincian kontribusi probabilitas dari masing-masing model dasar (*Logistic Regression*, *Random Forest*, dan *XGBoost Classifier*).
- **🧮 Transparansi Rekayasa Fitur:** Menampilkan tabel nilai 5 fitur perilaku yang dihitung menggunakan *Laplace smoothing (+1)* serta pratinjau hasil *text cleaning* yang masuk ke vektorizer TF-IDF.

---

## 📁 Struktur Repositori

```text
buzzer-detector-ui/
├── index.html      # Struktur semantik halaman antarmuka & form input
├── style.css       # Desain tata letak modern responsif (CSS Grid & Flexbox)
├── script.js       # Logika preset skenario, ping kesehatan API, & inferensi POST
└── README.md       # Dokumentasi antarmuka pengguna
```

---

## ⚙️ Konfigurasi & Deployment (Vercel)

### 1. Menghubungkan ke Backend API
Buka berkas `script.js` pada baris pertama dan pastikan variabel `API_BASE_URL` mengarah ke URL publik layanan backend Render Anda (tanpa tanda `/` di akhir):

```javascript
const API_BASE_URL = "https://buzzer-detector-api.onrender.com";
```

### 2. Menjalankan Secara Lokal
Cukup buka berkas `index.html` langsung di peramban (*browser*) modern atau jalankan menggunakan ekstensi **Live Server** di VS Code.

### 3. Deployment ke Vercel
1. Unggah folder atau repositori `buzzer-detector-ui` ke akun GitHub Anda.
2. Buka dashboard [Vercel](https://vercel.com), klik **Add New...** $\rightarrow$ **Project**, lalu pilih repositori `buzzer-detector-ui`.
3. Biarkan pengaturan *Framework Preset* pada **Other** (Static HTML) dan klik **Deploy**.
4. Dalam hitungan detik, aplikasi antarmuka siap diakses melalui domain publik `*.vercel.app`.

---

## 👨‍💻 Penulis

**Muhammad Miftah Faturohman Adi**  
NIM: `22.11.5027`  
Program Studi Informatika — **Universitas AMIKOM Yogyakarta**