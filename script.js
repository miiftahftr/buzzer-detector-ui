// GANTI URL INI dengan alamat Hugging Face Space Anda (tanpa garis miring di akhir)
const API_BASE_URL = "https://buzzer-detector-api-production.up.railway.app";

const PRESETS = {
  buzzer_ekstrem: {
    text: "RT @promo_bot: WIN FREE IPHONE 16 NOW!! Click link in bio immediately!! #giveaway #free #win #followback #f4f #rt",
    followers_count: 12,
    friends_count: 4990,
    statuses_count: 85000,
    account_age_days: 30,
    favourites_count: 0,
    listed_count: 0,
    verified: false,
  },
  portal_berita: {
    text: "BREAKING NEWS: Global markets rally today following central bank interest rate announcement. Read full report here.",
    followers_count: 450000,
    friends_count: 120,
    statuses_count: 320000,
    account_age_days: 2500,
    favourites_count: 15,
    listed_count: 3200,
    verified: true,
  },
  organik_normal: {
    text: "Just finished reading a great paper on machine learning interpretability. Really insightful discussion on feature attribution.",
    followers_count: 620,
    friends_count: 410,
    statuses_count: 2450,
    account_age_days: 1460,
    favourites_count: 1890,
    listed_count: 14,
    verified: false,
  },
};

// Kumpulan sampel acak terkuration: 12 profil realistis (bot spam, buzzer terkoordinasi,
// hingga pengguna organik dan edge case media ber-followers besar)
const RANDOM_POOL = [
  {
    label: "Pola Bot Retweet Terkoordinasi",
    text: "RT @WorldNewsDaily: BREAKING — major announcement expected within the hour, stay tuned for updates #news #breaking #viral",
    followers_count: 38,
    friends_count: 2840,
    statuses_count: 47200,
    account_age_days: 210,
    favourites_count: 12,
    listed_count: 0,
    verified: false,
  },
  {
    label: "Spam Follow-Back Otomatis",
    text: "Follow me and I will follow back instantly! Earn money from home, no experience needed, DM for details #followback #makemoney #earnfromhome",
    followers_count: 210,
    friends_count: 4750,
    statuses_count: 38900,
    account_age_days: 180,
    favourites_count: 25,
    listed_count: 1,
    verified: false,
  },
  {
    label: "Buzzer Kampanye Hashtag Terkoordinasi",
    text: "Everyone is talking about this today! Support the movement and share this everywhere #TrendingNow #SupportOurCause #MustWatch",
    followers_count: 156,
    friends_count: 3200,
    statuses_count: 29400,
    account_age_days: 340,
    favourites_count: 48,
    listed_count: 2,
    verified: false,
  },
  {
    label: "Amplifier Berita Palsu Otomatis",
    text: "SHOCKING footage they do not want you to see! Watch before it gets deleted, link in bio #shocking #viralvideo #exposed",
    followers_count: 89,
    friends_count: 4100,
    statuses_count: 52700,
    account_age_days: 260,
    favourites_count: 8,
    listed_count: 0,
    verified: false,
  },
  {
    label: "Bot Harga Kripto Otomatis",
    text: "BTC/USD 67,240 up 0.8% | ETH/USD 3,512 up 1.2% | Market update every hour. Not financial advice. Dashboard: link in bio",
    followers_count: 1240,
    friends_count: 890,
    statuses_count: 95200,
    account_age_days: 720,
    favourites_count: 310,
    listed_count: 18,
    verified: false,
  },
  {
    label: "Pengguna Organik Sehari-hari",
    text: "Morning coffee and a long walk before work. Finally finished that novel I have been reading all month, highly recommend it.",
    followers_count: 348,
    friends_count: 512,
    statuses_count: 2860,
    account_age_days: 2100,
    favourites_count: 1740,
    listed_count: 22,
    verified: false,
  },
  {
    label: "Peneliti Teknologi Organik",
    text: "Our new paper is out: we benchmarked sparse retrieval methods across 12 datasets and found calibration matters more than scale for small collections. Thread below.",
    followers_count: 2850,
    friends_count: 740,
    statuses_count: 6420,
    account_age_days: 2890,
    favourites_count: 5980,
    listed_count: 310,
    verified: false,
  },
  {
    label: "Developer Komunitas Teknologi",
    text: "Shipped a small fix today: lazy loading for the image grid cut page load from 3.1s to 1.8s on mid-range phones. Small wins compound.",
    followers_count: 920,
    friends_count: 430,
    statuses_count: 3980,
    account_age_days: 1750,
    favourites_count: 3210,
    listed_count: 45,
    verified: false,
  },
  {
    label: "Media Berita Terverifikasi (Edge Case)",
    text: "JUST IN: City council approves the new transit plan after a six-hour session. Full story, reactions and what it means for commuters, linked below.",
    followers_count: 184000,
    friends_count: 1350,
    statuses_count: 96400,
    account_age_days: 3650,
    favourites_count: 2140,
    listed_count: 9800,
    verified: true,
  },
  {
    label: "Kreator Konten Berpengaruh (Edge Case)",
    text: "New video is live! I tried learning piano for 30 days and tracked every practice session. What surprised me most is in the final chapter.",
    followers_count: 96500,
    friends_count: 612,
    statuses_count: 14800,
    account_age_days: 1320,
    favourites_count: 28400,
    listed_count: 4200,
    verified: true,
  },
  {
    label: "Mahasiswa Organik Beraktivitas Rendah",
    text: "First week of the semester done. Library, two part-time shifts, and way too much coffee. Grateful for the group project team though.",
    followers_count: 86,
    friends_count: 214,
    statuses_count: 430,
    account_age_days: 320,
    favourites_count: 612,
    listed_count: 3,
    verified: false,
  },
];

let lastRandomIndex = -1;

// Tema tampilan: default gelap, pilihan pengguna disimpan di localStorage
const THEME_STORAGE_KEY = "buzzer-theme";

function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = normalized;
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", normalized === "light" ? "true" : "false");
  }
  return normalized;
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_STORAGE_KEY);
  } catch (err) {
    saved = null;
  }
  applyTheme(saved === "light" || saved === "dark" ? saved : "dark");

  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch (err) {
      // Penyimpanan tidak tersedia (mis. mode privat) — tema tetap berlaku untuk sesi ini.
    }
  });
}

// Cek status server Hugging Face otomatis saat halaman dibuka
async function checkServerHealth() {
  const pill = document.getElementById("api-status");
  const statusText = document.getElementById("api-status-text");

  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (res.ok) {
      pill.className = "status-pill status-online";
      statusText.textContent = "Model API Online & Siap";
    } else {
      throw new Error("Server tidak merespons");
    }
  } catch (err) {
    pill.className = "status-pill status-offline";
    statusText.textContent = "Model API Sleep / Offline (Menunggu Bangun)";
  }
}

function fillForm(data) {
  document.getElementById("text-input").value = data.text;
  document.getElementById("followers_count").value = data.followers_count;
  document.getElementById("friends_count").value = data.friends_count;
  document.getElementById("statuses_count").value = data.statuses_count;
  document.getElementById("account_age_days").value = data.account_age_days;
  document.getElementById("favourites_count").value = data.favourites_count;
  document.getElementById("listed_count").value = data.listed_count;
  document.getElementById("verified").checked = data.verified;
}

function hideRandomCaption() {
  const caption = document.getElementById("random-sample-caption");
  if (!caption) return;
  caption.textContent = "";
  caption.classList.add("hidden");
}

function applyPreset(key) {
  const data = PRESETS[key];
  if (!data) return;
  fillForm(data);
  hideRandomCaption();
}

function applyRandomSample() {
  if (!RANDOM_POOL.length) return;
  let index;
  do {
    index = Math.floor(Math.random() * RANDOM_POOL.length);
  } while (RANDOM_POOL.length > 1 && index === lastRandomIndex);
  lastRandomIndex = index;

  const data = RANDOM_POOL[index];
  fillForm(data);

  const caption = document.getElementById("random-sample-caption");
  if (caption) {
    caption.textContent = `Sampel Acak: ${data.label}`;
    caption.classList.remove("hidden");
  }
}

function resetForm() {
  document.getElementById("predict-form").reset();
  document.getElementById("result-section").classList.add("hidden");
  hideRandomCaption();
}

document.getElementById("predict-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Memproses Inferensi Model...";

  const payload = {
    text: document.getElementById("text-input").value,
    followers_count: parseInt(document.getElementById("followers_count").value, 10) || 0,
    friends_count: parseInt(document.getElementById("friends_count").value, 10) || 0,
    statuses_count: parseInt(document.getElementById("statuses_count").value, 10) || 0,
    account_age_days: parseInt(document.getElementById("account_age_days").value, 10) || 0,
    favourites_count: parseInt(document.getElementById("favourites_count").value, 10) || 0,
    listed_count: parseInt(document.getElementById("listed_count").value, 10) || 0,
    verified: document.getElementById("verified").checked,
  };

  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();
    renderResult(result);
  } catch (error) {
    alert(
      "Gagal terhubung ke Backend Hugging Face. Pastikan Space berstatus 'Running' dan URL di script.js sudah benar.\nDetail: " +
        error.message
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Jalankan Klasifikasi Hybrid Stacking Ensemble";
  }
});

function renderResult(data) {
  const resultSection = document.getElementById("result-section");
  const banner = document.getElementById("result-banner");
  const title = document.getElementById("result-title");
  const desc = document.getElementById("result-desc");

  resultSection.classList.remove("hidden");

  if (data.prediction === 1) {
    banner.className = "result-banner banner-buzzer";
    title.textContent = "TERDETEKSI AKUN BUZZER (KELAS 1)";
    desc.textContent =
      "Meta-Learner Level-1 mengklasifikasikan akun ini sebagai akun buzzer berdasarkan sintesis probabilitas teks dan rasio perilaku.";
  } else {
    banner.className = "result-banner banner-organic";
    title.textContent = "AKUN ORGANIK / NON-BUZZER (KELAS 0)";
    desc.textContent =
      "Meta-Learner Level-1 mengklasifikasikan akun ini sebagai pengguna organik dengan pola interaksi dan narasi alami.";
  }

  const pctBuzzer = (data.prob_buzzer * 100).toFixed(2);
  const pctOrganic = (data.prob_non_buzzer * 100).toFixed(2);

  document.getElementById("prob-buzzer-text").textContent = `${pctBuzzer}%`;
  document.getElementById("prob-buzzer-bar").style.width = `${pctBuzzer}%`;

  document.getElementById("prob-organic-text").textContent = `${pctOrganic}%`;
  document.getElementById("prob-organic-bar").style.width = `${pctOrganic}%`;

  // Render Level-0 Base Learners Breakdown
  const l0Grid = document.getElementById("level0-grid");
  l0Grid.innerHTML = "";
  if (data.level_0_breakdown) {
    Object.entries(data.level_0_breakdown).forEach(([name, probs]) => {
      const card = document.createElement("div");
      card.className = "l0-card";
      card.innerHTML = `
        <div class="l0-title">${name}</div>
        <div class="l0-stat">Prob. Buzzer: <strong>${(probs.prob_buzzer * 100).toFixed(2)}%</strong></div>
        <div class="l0-stat">Prob. Non-Buzzer: ${(probs.prob_non_buzzer * 100).toFixed(2)}%</div>
      `;
      l0Grid.appendChild(card);
    });
  }

  // Render Tabel 5 Fitur Perilaku
  const bf = data.behavior_features;
  const rows = [
    ["1", "followers_ratio", "followers_count / (friends_count + 1)", bf.followers_ratio.toFixed(4)],
    ["2", "tweet_freq", "statuses_count / (account_age_days + 1)", bf.tweet_freq.toFixed(4)],
    ["3", "fav_per_tweet", "favourites_count / (statuses_count + 1)", bf.fav_per_tweet.toFixed(4)],
    ["4", "listed_ratio", "listed_count / (followers_count + 1)", bf.listed_ratio.toFixed(4)],
    ["5", "verified_flag", "1 if verified else 0", bf.verified_flag.toFixed(4)],
  ];

  const tbody = document.getElementById("feature-table-body");
  tbody.innerHTML = rows
    .map(
      (r) =>
        `<tr><td>${r[0]}</td><td><code>${r[1]}</code></td><td>${r[2]}</td><td><strong>${r[3]}</strong></td></tr>`
    )
    .join("");

  document.getElementById("cleaned-text-output").textContent =
    data.cleaned_text || "(kosong setelah cleaning)";
}

window.addEventListener("DOMContentLoaded", () => {
  initTheme();
  checkServerHealth();
});
