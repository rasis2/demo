/* ============================================================
   Dapur Kek Siti Munirah — Script
   - Data menu & galeri
   - Penjana ilustrasi SVG kek (tiada imej luar)
   - Navbar melekat + menu mudah alih
   - Scroll reveal animation
   - Validasi borang + bina pautan WhatsApp
   ============================================================ */

"use strict";

/* ============================================================
   KONFIGURASI — UBAH DI SINI SAHAJA
   ============================================================ */

// NOMBOR WHATSAPP PEMILIK — TUKAR INI dengan nombor sebenar.
// Format antarabangsa tanpa "+" dan tanpa sifar awal.
// Contoh: 60123456789  (ini nombor placeholder — sila tukar!)
const WHATSAPP_NUMBER = "60123456789";

/* ============================================================
   DATA KEK
   Setiap kek ada "palette" untuk warna ilustrasi SVG.
   ============================================================ */
const CAKES = [
  {
    id: "kek-lapis",
    nama: "Kek Lapis Sarawak",
    perihal: "Lapisan berwarna-warni yang kemas, rasa mentega kaya & rempah wangi.",
    harga: "65",
    saiz: "per buku",
    palette: { layer: "#b76e79", mid: "#f4d7dd", top: "#e8a0b4", frost: "#f6e7d3", cherry: "#d94f6a" }
  },
  {
    id: "red-velvet",
    nama: "Red Velvet",
    perihal: "Kek merah lembut berpadu krim keju, klasik yang sentiasa digemari.",
    harga: "55",
    saiz: "1kg",
    palette: { layer: "#b3344d", mid: "#d95a6e", top: "#e06a7c", frost: "#fdf2ec", cherry: "#a62b3f" }
  },
  {
    id: "choc-moist",
    nama: "Chocolate Moist",
    perihal: "Lembap dan pekat coklat, disalut ganache yang cair di mulut.",
    harga: "50",
    saiz: "1kg",
    palette: { layer: "#5b3a29", mid: "#6e462f", top: "#7b4a2d", frost: "#8a5738", cherry: "#3b2415" }
  },
  {
    id: "pandan-gula-melaka",
    nama: "Pandan Gula Melaka",
    perihal: "Haruman pandan asli dengan siraman gula melaka pekat.",
    harga: "58",
    saiz: "1kg",
    palette: { layer: "#6f8f5a", mid: "#8fae74", top: "#a5c28a", frost: "#f3ddc0", cherry: "#7a4a1f" }
  },
  {
    id: "cheesecake",
    nama: "Cheese Cake Bakar",
    perihal: "Keju krim lembut dan tidak terlalu manis, ditabur strawberi segar.",
    harga: "55",
    saiz: "8 inci",
    palette: { layer: "#f0d9a8", mid: "#f5e3bc", top: "#faeccf", frost: "#fdf6ec", cherry: "#d94f6a" }
  },
  {
    id: "brownies",
    nama: "Brownies Fudgy",
    perihal: "Padat, fudgy dan kaya coklat — taburan kekacang panggang.",
    harga: "35",
    saiz: "6 keping",
    palette: { layer: "#4a2c1c", mid: "#5b3a29", top: "#6e462f", frost: "#7b4a2d", cherry: "#2f1a10" }
  },
  {
    id: "kek-birthday",
    nama: "Kek Birthday Custom",
    perihal: "Reka bentuk ikut tema idaman anda — kartun, hantaran, atau minimalis.",
    harga: "80",
    saiz: "dari",
    palette: { layer: "#e8a0b4", mid: "#f4d7dd", top: "#fbe3ea", frost: "#ffffff", cherry: "#d94f6a" }
  },
  {
    id: "kek-pandan",
    nama: "Kek Pandan",
    perihal: "Kek pandan gebu yang ringan, sesuai untuk majlis kenduri & minum petang.",
    harga: "45",
    saiz: "1kg",
    palette: { layer: "#7f9c68", mid: "#98b283", top: "#b0c89a", frost: "#e9f0dc", cherry: "#f5b301" }
  }
];

/* ============================================================
   PENJANA ILLUSTRASI SVG KEK
   ============================================================ */
function cakeSVG(palette) {
  const { layer, mid, top, frost, cherry } = palette;
  return `
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <ellipse cx="100" cy="184" rx="80" ry="12" fill="#c99a72" opacity="0.55"/>
      <rect x="38" y="150" width="124" height="38" rx="8" fill="${layer}"/>
      <rect x="46" y="116" width="108" height="38" rx="8" fill="${mid}"/>
      <rect x="56" y="82" width="88" height="38" rx="8" fill="${top}"/>
      <path d="M38 156 q-7 22 6 34 q-14 -15 1 -34 Z" fill="${frost}"/>
      <path d="M56 122 q-7 20 6 30 q-13 -13 1 -30 Z" fill="${frost}"/>
      <path d="M72 88 q-7 18 6 28 q-12 -12 1 -28 Z" fill="${frost}"/>
      <circle cx="100" cy="76" r="9" fill="${cherry}"/>
      <rect x="96" y="52" width="8" height="20" rx="4" fill="#7b4a2d"/>
      <g fill="#fff" opacity="0.8">
        <circle cx="78" cy="100" r="2"/><circle cx="100" cy="98" r="2"/><circle cx="122" cy="100" r="2"/>
        <circle cx="70" cy="134" r="2"/><circle cx="130" cy="134" r="2"/>
        <circle cx="86" cy="168" r="2"/><circle cx="114" cy="168" r="2"/>
      </g>
    </svg>`;
}

/* ============================================================
   RENDER MENU
   ============================================================ */
const menuGrid = document.getElementById("menuGrid");
const jenisKek = document.getElementById("jenisKek");

CAKES.forEach((cake) => {
  // Kad menu
  const card = document.createElement("article");
  card.className = "menu-card";
  card.innerHTML = `
    <div class="cake-art">${cakeSVG(cake.palette)}</div>
    <div class="menu-body">
      <h3>${cake.nama}</h3>
      <p class="desc">${cake.perihal}</p>
      <p class="menu-price">RM ${cake.harga} <small>${cake.saiz}</small></p>
      <button class="menu-btn" type="button" data-kek="${cake.id}">Tempah</button>
    </div>`;
  menuGrid.appendChild(card);

  // Pilihan dropdown dalam borang
  const opt = document.createElement("option");
  opt.value = cake.nama;
  opt.textContent = cake.nama;
  jenisKek.appendChild(opt);
});

/* ============================================================
   RENDER GALERI (grid kad visual dari data yang sama)
   ============================================================ */
const galleryGrid = document.getElementById("galleryGrid");
const GALERI_LABEL = [
  "Kek Lapis Sarawak", "Red Velvet", "Chocolate Moist", "Pandan Gula Melaka",
  "Cheese Cake Bakar", "Brownies Fudgy", "Kek Birthday Custom", "Kek Pandan"
];

GALERI_LABEL.forEach((label, i) => {
  const cake = CAKES[i % CAKES.length];
  const item = document.createElement("figure");
  item.className = "gallery-item";
  item.innerHTML = `
    <div class="cake-art">${cakeSVG(cake.palette)}</div>
    <figcaption>${label}</figcaption>`;
  galleryGrid.appendChild(item);
});

/* ============================================================
   PRA-ISI BORANG BILA KLIK "Tempah" PADA KAD MENU
   ============================================================ */
document.querySelectorAll(".menu-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kekId = btn.getAttribute("data-kek");
    const cake = CAKES.find((c) => c.id === kekId);
    if (!cake) return;
    jenisKek.value = cake.nama;
    jenisKek.classList.remove("invalid");
    document.getElementById("err-jenisKek").textContent = "";
    document.getElementById("tempah").scrollIntoView({ behavior: "smooth" });
    document.getElementById("nama").focus({ preventScroll: true });
  });
});

/* ============================================================
   NAVBAR: scrolled state + menu mudah alih
   ============================================================ */
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
});

// Tutup menu mudah alih bila pautan diklik
navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealObserver.observe(el));

/* ============================================================
   AKTIF LINK NAVBAR (highlight ikut seksyen)
   ============================================================ */
const sections = ["utama", "tentang", "menu", "galeri", "testimoni", "tempah"];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach((l) => {
          l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

/* ============================================================
   BORANG TEMPAHAN — validasi + bina pautan WhatsApp
   ============================================================ */
const orderForm = document.getElementById("orderForm");
const namaInput = document.getElementById("nama");
const telefonInput = document.getElementById("telefon");
const jenisKekSelect = document.getElementById("jenisKek");
const saizSelect = document.getElementById("saiz");
const tarikhInput = document.getElementById("tarikh");
const catatanInput = document.getElementById("catatan");

function setError(input, errId, message) {
  input.classList.toggle("invalid", Boolean(message));
  document.getElementById(errId).textContent = message || "";
}

function validate() {
  let valid = true;

  const nama = namaInput.value.trim();
  if (!nama) {
    setError(namaInput, "err-nama", "Sila isi nama anda.");
    valid = false;
  } else if (nama.length < 2) {
    setError(namaInput, "err-nama", "Nama terlalu pendek.");
    valid = false;
  } else {
    setError(namaInput, "err-nama", "");
  }

  const tel = telefonInput.value.replace(/[^0-9]/g, "");
  if (!telefonInput.value.trim()) {
    setError(telefonInput, "err-telefon", "Sila isi nombor telefon.");
    valid = false;
  } else if (!/^(\+?6?01\d{8,9}|01\d{8,9})$/.test(telefonInput.value.trim().replace(/\s+/g, ""))) {
    setError(telefonInput, "err-telefon", "Nombor telefon tidak sah (cth: 0123456789).");
    valid = false;
  } else {
    setError(telefonInput, "err-telefon", "");
  }

  if (!jenisKekSelect.value) {
    setError(jenisKekSelect, "err-jenisKek", "Sila pilih jenis kek.");
    valid = false;
  } else {
    setError(jenisKekSelect, "err-jenisKek", "");
  }

  return valid;
}

// Buang tanda error semasa pengguna mula menaip/memilih
[namaInput, telefonInput].forEach((el) => {
  el.addEventListener("input", () => setError(el, "err-" + el.id, ""));
});
jenisKekSelect.addEventListener("change", () => setError(jenisKekSelect, "err-jenisKek", ""));

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) {
    // Fokus ke field pertama yang bermasalah
    const firstInvalid = orderForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const nama = namaInput.value.trim();
  const telefon = telefonInput.value.trim();
  const jenis = jenisKekSelect.value;
  const saiz = saizSelect.value;
  const tarikh = tarikhInput.value ? tarikhInput.value : "—";
  const catatan = catatanInput.value.trim() ? catatanInput.value.trim() : "—";

  // Format tarikh mesra baca (DD/MM/YYYY)
  let tarikhFormat = tarikh;
  if (tarikhInput.value) {
    const [y, m, d] = tarikhInput.value.split("-");
    tarikhFormat = `${d}/${m}/${y}`;
  }

  const mesej =
    `Assalamualaikum Dapur Kek Siti Munirah! 🍰\n\n` +
    `Saya ingin membuat tempahan kek.\n\n` +
    `👤 Nama: ${nama}\n` +
    `📞 Telefon: ${telefon}\n` +
    `🎂 Jenis Kek: ${jenis}\n` +
    `📏 Saiz: ${saiz}\n` +
    `📅 Tarikh Ambil: ${tarikhFormat}\n` +
    `📝 Catatan: ${catatan}\n\n` +
    `Terima kasih!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mesej)}`;
  window.open(url, "_blank", "noopener");
});

/* ============================================================
   TAHUN FOOTER
   ============================================================ */
document.getElementById("year").textContent = new Date().getFullYear();
