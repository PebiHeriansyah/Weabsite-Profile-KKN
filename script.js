/* ── Data ─────────────────────────────────────────── */
const members = [
  {
    name: "Iqbal Haris Maulana Efendi",
    nim: "B1A023300",
    role: "Ketua Kelompok",
    initials: "IH",
  },
  {
    name: "Meliya Putriani",
    nim: "B1A023057",
    role: "Sekretaris",
    initials: "MP",
  },
  {
    name: "Yeda Mardianti Putri",
    nim: "C1A023066",
    role: "Bendahara",
    initials: "YM",
  },
  {
    name: "Pebi Heriansyah",
    nim: "G1A023003",
    role: "Koordinator Acara",
    initials: "PH",
  },
  {
    name: "Nabila Putri Laudy",
    nim: "H1A023017",
    role: "Koordinator Humas",
    initials: "NP",
  },
  { 
    name: "Ahmad Mubarok", 
    nim: "E1J023037", 
    role: "Divisi Pendidikan", 
    initials: "AM" 
  },
  {
    name: "Rizki Anugerah Utami",
    nim: "D1A023024",
    role: "Divisi Kesehatan",
    initials: "RA",
  },
  { 
    name: "Aldi Jansel", 
    nim: "D1C023050", 
    role: "Divisi Lingkungan", 
    initials: "AJ" 
  },
  {
    name: "Putri Mayorga Amanda",
    nim: "E1J023077",
    role: "Divisi Ekonomi",
    initials: "PM",
  },
];

const prokers = [
  {
    icon: "fa-book-open",
    cls: "edu",
    name: "Bimbingan Belajar Anak",
    desc: "Program pembelajaran interaktif untuk siswa SD dan SMP dengan fokus pada peningkatan literasi, numerasi, dan pengembangan karakter.",
    status: "done",
  },
  {
    icon: "fa-heart-pulse",
    cls: "health",
    name: "Posyandu & Penyuluhan Kesehatan",
    desc: "Digitalisasi sistem posyandu, pemeriksaan kesehatan gratis, dan edukasi pola hidup sehat untuk masyarakat desa.",
    status: "running",
  },
  {
    icon: "fa-leaf",
    cls: "env",
    name: "Penghijauan & Kebersihan Lingkungan",
    desc: "Penanaman pohon produktif, pembuatan taman obat keluarga (TOGA), dan kampanye pengelolaan sampah ramah lingkungan.",
    status: "running",
  },
  {
    icon: "fa-store",
    cls: "econ",
    name: "Pemberdayaan UMKM Desa",
    desc: "Pelatihan manajemen usaha, branding produk lokal, dan strategi pemasaran digital untuk meningkatkan ekonomi masyarakat.",
    status: "upcoming",
  },
  {
    icon: "fa-wifi",
    cls: "social",
    name: "Literasi Digital & Media Sosial",
    desc: "Workshop penggunaan teknologi digital, keamanan berinternet, dan pemanfaatan media sosial untuk produktivitas warga.",
    status: "done",
  },
];

/* Pastel blue gallery colors */
const galleries = [
  { color: "#93c5fd", label: "Pembukaan KKN", h: "220px" },
  { color: "#bfdbfe", label: "Bimbingan Belajar", h: "160px" },
  { color: "#7dd3fc", label: "Penghijauan", h: "200px" },
  { color: "#a5d8ff", label: "Gotong Royong", h: "180px" },
  { color: "#60a5fa", label: "Posyandu", h: "240px" },
  { color: "#74c0fc", label: "Pelatihan Digital", h: "220px" },
];

const timeline = [
  {
    date: "17 Juni 2026",
    title: "Keberangkatan & Penerimaan",
    desc: "Penyambutan kelompok KKN oleh perangkat Desa Lokasi Baru beserta seremoni penerimaan resmi.",
  },
  {
    date: "19 Juni 2026",
    title: "Survei dan Observasi Lapangan",
    desc: "Pemetaan potensi dan permasalahan desa melalui wawancara warga dan kunjungan ke lokasi target.",
  },
  {
    date: "25 Juni 2026",
    title: "Kick-off Program Kerja",
    desc: "Pembukaan resmi seluruh program kerja KKN yang disaksikan oleh seluruh elemen masyarakat desa.",
  },
  {
    date: "10 Juli 2026",
    title: "Implementasi Program",
    desc: "Pelaksanaan program bimbingan belajar, kesehatan, dan lingkungan secara intensif.",
  },
  {
    date: "29 Juli 2026",
    title: "Evaluasi & Perpisahan",
    desc: "Evaluasi program bersama perangkat desa, serah terima hasil kerja, dan perpisahan warga.",
  },
  {
    date: "31 Juli 2026",
    title: "Penarikan Mahasiswa KKN",
    desc: "Penarikan resmi seluruh mahasiswa KKN Kelompok 27 Periode 108 Universitas Bengkulu.",
  },
];

/* ── Render Members ──────────────────────────────── */
const memberWrapper = document.getElementById("memberWrapper");
/* Professional pastel blue gradient pairs for avatars */
const colors = [
  ["#bfdbfe", "#93c5fd"],
  ["#a5d8ff", "#74c0fc"],
  ["#93c5fd", "#7dd3fc"],
  ["#7ec8f5", "#60a5fa"],
  ["#a5d8ff", "#91d5ff"],
  ["#bae6fd", "#7dd3fc"],
  ["#93c5fd", "#60a5fa"],
  ["#a5d8ff", "#93c5fd"],
  ["#bfdbfe", "#7dd3fc"],
];
members.forEach((m, i) => {
  const c = colors[i % colors.length];
  memberWrapper.innerHTML += `
  <div class="swiper-slide" data-aos="fade-up" data-aos-delay="${(i % 4) * 60}">
    <div class="member-card">
      <div class="member-avatar" style="background:linear-gradient(135deg,${c[0]},${c[1]})">${m.initials}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-nim">${m.nim}</div>
      <span class="member-badge">${m.role}</span>
    </div>
  </div>`;
});

/* ── Render Proker ───────────────────────────────── */
const statusMap = {
  done: "status-done",
  running: "status-running",
  upcoming: "status-upcoming",
};
const statusLabel = {
  done: "Selesai",
  running: "Berjalan",
  upcoming: "Mendatang",
};
const prokerGrid = document.getElementById("prokerGrid");
prokers.forEach((p, i) => {
  prokerGrid.innerHTML += `
  <div class="proker-card" data-aos="fade-up" data-aos-delay="${(i % 3) * 80}">
    <div class="pk-header">
      <div class="pk-icon"><i class="fa-solid ${p.icon}"></i></div>
      <span class="status-badge ${statusMap[p.status]}">${statusLabel[p.status]}</span>
    </div>
    <div class="pk-title">${p.name}</div>
    <div class="pk-desc">${p.desc}</div>
  </div>`;
});

/* ── Render Gallery ──────────────────────────────── */
const galleryGrid = document.getElementById("galleryGrid");
galleries.forEach((g, i) => {
  galleryGrid.innerHTML += `
  <div class="gallery-item" data-aos="fade-up" data-aos-delay="${(i % 3) * 60}" onclick="openLightbox('${g.color}','${g.label}')">
    <div style="height:${g.h};background:linear-gradient(135deg,${g.color},#f0f9ff);display:flex;align-items:center;justify-content:center;">
      <i class="fa-solid fa-image" style="font-size:3rem;color:rgba(30,58,95,0.15)"></i>
    </div>
    <div class="gallery-overlay"><span><i class="fa-solid fa-expand" style="margin-right:.4rem"></i>${g.label}</span></div>
  </div>`;
});

/* ── Lightbox ────────────────────────────────────── */
function openLightbox(color, label) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lbImg");
  const c = document.createElement("canvas");
  c.width = 800;
  c.height = 500;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 800, 500);
  grad.addColorStop(0, color);
  grad.addColorStop(1, "#f0f9ff");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 800, 500);
  ctx.fillStyle = "rgba(30,58,95,0.9)";
  ctx.font = "bold 32px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 400, 260);
  img.src = c.toDataURL();
  lb.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("active");
  document.body.style.overflow = "";
}

/* ── Render Timeline ─────────────────────────────── */
const tlWrap = document.getElementById("tlWrap");
timeline.forEach((t, i) => {
  tlWrap.innerHTML += `
  <div class="tl-item" data-aos="fade-up" data-aos-delay="${i * 60}">
    <div class="tl-dot"></div>
    <div class="tl-date"><i class="fa-regular fa-calendar" style="margin-right:.35rem"></i>${t.date}</div>
    <div class="tl-card">
      <div class="tl-title">${t.title}</div>
      <div class="tl-text">${t.desc}</div>
    </div>
  </div>`;
});

/* ── Swiper ──────────────────────────────────────── */
new Swiper(".memberSwiper", {
  slidesPerView: "auto",
  spaceBetween: 20,
  loop: true,
  grabCursor: true,
  pagination: { el: ".swiper-pagination", clickable: true },
  autoplay: { delay: 3500, disableOnInteraction: false },
  breakpoints: {
    640: { spaceBetween: 24 },
    1024: { spaceBetween: 28 },
  },
});

/* ── Leaflet Map ─────────────────────────────────── */
const map = L.map("map", { zoomControl: false }).setView(
  [-3.973524, 102.416636],
  14,
);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="
    width:42px;height:42px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
    background:linear-gradient(135deg,#93c5fd,#60a5fa);
    box-shadow:0 4px 16px rgba(147, 197, 253, 0.5);
    display:flex;align-items:center;justify-content:center;
  "><i class="fa-solid fa-house" style="transform:rotate(45deg);color:#1e3a5f;font-size:16px"></i></div>`,
  iconSize: [42, 42],
  iconAnchor: [21, 42],
  popupAnchor: [0, -44],
});

L.marker([-3.973524, 102.416636], { icon: markerIcon })
  .addTo(map)
  .bindPopup(
    `
    <div style="font-family:DM Sans,sans-serif;padding:.25rem">
      <b style="font-size:.95rem">📍 Posko KKN 27</b><br>
      <span style="font-size:.8rem;color:#555">Desa Lokasi Baru, Kec. Air Periukan</span>
    </div>`,
  )
  .openPopup();

/* ── AOS ─────────────────────────────────────────── */
AOS.init({ duration: 700, once: true, offset: 60, easing: "ease-out-cubic" });

/* ── Dark Mode ───────────────────────────────────── */
const darkBtn = document.getElementById("darkToggle");
const darkIcon = document.getElementById("darkIcon");
const saved = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", saved);
darkIcon.className = saved === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";

darkBtn.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  const next = cur === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  darkIcon.className = next === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
});

/* ── Hamburger ───────────────────────────────────── */
const hbg = document.getElementById("hamburger");
const mMenu = document.getElementById("mobileMenu");
hbg.addEventListener("click", () => {
  hbg.classList.toggle("open");
  mMenu.classList.toggle("open");
  mMenu.style.display = mMenu.classList.contains("open") ? "flex" : "none";
});
document.querySelectorAll(".nav-m-link").forEach((l) => {
  l.addEventListener("click", () => {
    hbg.classList.remove("open");
    mMenu.classList.remove("open");
    setTimeout(() => (mMenu.style.display = "none"), 300);
  });
});

/* ── Navbar scroll ───────────────────────────────── */
const navbar = document.getElementById("navbar");
const btt = document.getElementById("btt");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", scrollY > 40);
  btt.classList.toggle("visible", scrollY > 400);
  highlightNav();
});

/* ── Active nav section ───────────────────────────── */
function highlightNav() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");
  let cur = "";
  sections.forEach((s) => {
    if (scrollY >= s.offsetTop - 120) cur = s.id;
  });
  links.forEach((l) => {
    l.classList.toggle("active", l.getAttribute("href") === "#" + cur);
  });
}

/* ── Counter Animation ───────────────────────────── */
function animateCounter(el) {
  const target = +el.dataset.count;
  if (!target) {
    if (el.dataset.text) el.textContent = el.dataset.text;
    return;
  }
  let cur = 0;
  const step = Math.ceil(target / 40);
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(t);
  }, 35);
}

const statObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target
          .querySelectorAll("[data-count],[data-text]")
          .forEach(animateCounter);
        statObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.3 },
);
document.querySelectorAll("#stats").forEach((s) => statObs.observe(s));

/* ── Loader ──────────────────────────────────────── */
window.addEventListener("load", () => {
  setTimeout(
    () => document.getElementById("loader").classList.add("hidden"),
    1500,
  );
});
