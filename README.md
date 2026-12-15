<div align="center">

# 🖥️ Buzzer Detector UI

**Antarmuka Web Interaktif Purwarupa Klasifikasi Akun Buzzer Media Sosial**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

_Antarmuka Demonstrasi Sidang Tugas Akhir (Skripsi) — Universitas AMIKOM Yogyakarta_

</div>

---

## 📌 Tentang Aplikasi

**Buzzer Detector UI** adalah aplikasi web _frontend_ statis yang ringan, responsif, dan bebas ketergantungan _framework_ berat, dirancang sebagai antarmuka demonstrasi interaktif untuk model **Hybrid Stacking Ensemble Learning**.

Aplikasi ini berkomunikasi secara asinkron (`Fetch API`) dengan layanan backend [`buzzer-detector-api`](https://github.com/miiftahftr/buzzer-detector-api.git) yang di-host di Render untuk menampilkan hasil klasifikasi akun media sosial secara _real-time_.

---

## ✨ Fitur Utama Antarmuka

- **🟢 Indikator Status Server Otomatis (`/health`):** Secara otomatis memeriksa kesiapan API backend saat halaman dimuat sehingga pengguna langsung mengetahui apakah _server_ dalam kondisi aktif (_online_) atau sedang _cold start_.
- **⚡ 1-Click Demo Presets:** Dilengkapi 3 skenario pengujian cepat (_Buzzer Spam Ekstrem_, _Portal Berita / Edge Case_, dan _Akun Organik Normal_) untuk mempercepat demonstrasi tanpa risiko salah ketik parameter.
- **📊 Visualisasi Probabilitas 2-Level:**
  - **Level-1 (_Meta-Learner_):** Banner keputusan akhir (`Buzzer` vs `Non-Buzzer`) lengkap dengan _progress bar_ probabilitas masing-masing kelas.
  - **Level-0 (_Base Learners Breakdown_):** Kartu rincian kontribusi probabilitas dari masing-masing model dasar (_Logistic Regression_, _Random Forest_, dan _XGBoost Classifier_).
- **🧮 Transparansi Rekayasa Fitur:** Menampilkan tabel nilai 5 fitur perilaku yang dihitung menggunakan _Laplace smoothing (+1)_ serta pratinjau hasil _text cleaning_ yang masuk ke vektorizer TF-IDF.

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

## 👨‍💻 Penulis

**Muhammad Miftah Faturohman Adi**  
NIM: `22.11.5027`  
Program Studi Informatika — **Universitas AMIKOM Yogyakarta**
