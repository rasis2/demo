/* ============================================================
   Dapur Donut Siti Munirah — Script
   - Data menu donut & galeri
   - Penjana ilustrasi SVG donut (tiada imej luar)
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
   DATA DONUT
   Setiap donut ada "colors" (bg/base/frosting) untuk warna
   ilustrasi SVG dan "deco" untuk jenis topping.
   ============================================================ */
const DONUTS = [
  {
    id: "donut-glazed-gula",
    nama: "Donut Glazed Gula",
    perihal: "Klasik gebu bersalut glaze gula berkilau — manis sederhana, lembut di mulut.",
    harga: "3.50",
    saiz: "/ biji",
    tag: "Klasik",
    deco: "glazed",
    colors: { bg: "#fff6f0", base: "#e8a15c", frosting: "#f6d186" }
  },
  {
    id: "donut-coklat-sprinkle",
    nama: "Donut Coklat Sprinkle",
    perihal: "Bersalut coklat pekat bertabur sprinkle warna-warni — ceria & digemari ramai.",
    harga: "4.50",
    saiz: "/ biji",
    tag: "Paling Laris",
    deco: "choco",
    colors: { bg: "#fff1f5", base: "#c98a5e", frosting: "#6b4a2f" }
  },
  {
    id: "donut-strawberi",
    nama: "Donut Strawberi",
    perihal: "Glaze strawberi manis masam menyegarkan dengan drizzle krim lembut.",
    harga: "4.50",
    saiz: "/ biji",
    tag: "Manis",
    deco: "strawberry",
    colors: { bg: "#ffe1ea", base: "#e8a15c", frosting: "#ff9eb5" }
  },
  {
    id: "donut-matcha",
    nama: "Donut Matcha",
    perihal: "Rasa matcha asli yang lembut dan tidak pahit — pilihan sihat & menyegarkan.",
    harga: "5.00",
    saiz: "/ biji",
    tag: "",
    deco: "matcha",
    colors: { bg: "#f0f7e6", base: "#e8a15c", frosting: "#a8c97f" }
  },
  {
    id: "donut-biscoff",
    nama: "Donut Biscoff",
    perihal: "Glaze biscoff karamel mewah bertabur serbuk biskut rangup.",
    harga: "5.50",
    saiz: "/ biji",
    tag: "Premium",
    deco: "biscoff",
    colors: { bg: "#fdf0e0", base: "#d9974e", frosting: "#e0a35f" }
  },
  {
    id: "donut-cheese",
    nama: "Donut Cheese",
    perihal: "Salutan keju lembut & savoury — gabungan manis masin yang mengasyikkan.",
    harga: "5.00",
    saiz: "/ biji",
    tag: "",
    deco: "cheese",
    colors: { bg: "#fff6e0", base: "#e8a15c", frosting: "#f2c94c" }
  },
  {
    id: "donut-pandan-gula-melaka",
    nama: "Donut Pandan Gula Melaka",
    perihal: "Aroma pandan asli disiram drizzle gula melaka — rasa tradisi yang istimewa.",
    harga: "4.50",
    saiz: "/ biji",
    tag: "Tradisi",
    deco: "pandan",
    colors: { bg: "#eef7e0", base: "#e8a15c", frosting: "#b6d48a" }
  },
  {
    id: "kotak-campur",
    nama: "Kotak Campur",
    perihal: "Sekotak donut pelbagai rasa untuk dikongsi — jimat & sesuai untuk majlis.",
    harga: "24 – 44",
    saiz: "/ 6 · 12 biji",
    tag: "Jimat",
    deco: "box",
    colors: { bg: "#fff1f5", base: "#e8a15c", frosting: "#ff9eb5" }
  }
];

/* ============================================================
   PENJANA ILUSTRASI SVG DONUT
   ============================================================ */
const RAINBOW = ["#ff5c8a", "#ffd166", "#57d9a3", "#6db3f2", "#b18cff", "#ff9a76"];

function sprinklesSVG(colors) {
  const pts = [
    [100, 42, 90], [56, 50, 35], [144, 50, -35], [40, 74, 70], [160, 74, -70],
    [48, 106, 20], [152, 106, -20], [66, 132, -40], [134, 132, 40], [82, 158, 15],
    [118, 158, -15], [76, 66, 55], [124, 66, -55], [52, 92, 80], [148, 92, -80]
  ];
  let out = "";
  pts.forEach((p, i) => {
    const c = colors[i % colors.length];
    const cx = p[0], cy = p[1], rot = p[2];
    out += `<rect x="${cx - 4.5}" y="${cy - 1.75}" width="9" height="3.5" rx="1.75" fill="${c}" transform="rotate(${rot} ${cx} ${cy})"/>`;
  });
  return out;
}

function drizzleSVG(color) {
  return `
    <g stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.92">
      <path d="M118 40 q9 13 -2 24 q-11 -9 -2 -24"/>
      <path d="M60 118 q7 11 -2 20 q-9 -7 -2 -20"/>
      <path d="M148 118 q7 11 -2 20 q-9 -7 -2 -20"/>
      <path d="M104 96 q7 11 -2 20 q-9 -7 -2 -20"/>
    </g>`;
}

function glazedSVG() {
  return `
    <g stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.6">
      <path d="M120 50 q8 12 -2 22 q-10 -8 -2 -22"/>
      <path d="M66 120 q6 10 -2 18 q-8 -6 -2 -18"/>
    </g>`;
}

function strawberrySVG() {
  return `
    <g stroke="#ffffff" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.9">
      <path d="M116 42 q9 13 -2 24 q-11 -9 -2 -24"/>
      <path d="M62 122 q7 11 -2 20 q-9 -7 -2 -20"/>
      <path d="M146 122 q7 11 -2 20 q-9 -7 -2 -20"/>
    </g>
    <g fill="#d6335c">
      <circle cx="132" cy="56" r="3.5"/><circle cx="70" cy="70" r="3.5"/><circle cx="84" cy="140" r="3"/>
      <circle cx="124" cy="146" r="3"/><circle cx="52" cy="104" r="3"/><circle cx="96" cy="96" r="3"/>
    </g>`;
}

function crumbsSVG() {
  return `
    <g fill="#a8642a">
      <circle cx="120" cy="52" r="3.5"/><circle cx="72" cy="78" r="3"/><circle cx="140" cy="96" r="3.5"/>
      <circle cx="58" cy="128" r="3"/><circle cx="112" cy="150" r="3"/><circle cx="86" cy="52" r="2.5"/>
      <circle cx="132" cy="132" r="2.5"/><circle cx="64" cy="96" r="2.5"/>
    </g>`;
}

function cheeseSVG() {
  return `
    <g fill="#fff7e0" opacity="0.9">
      <rect x="54" y="54" width="16" height="5" rx="2.5" transform="rotate(24 62 56)"/>
      <rect x="124" y="46" width="16" height="5" rx="2.5" transform="rotate(-18 132 48)"/>
      <rect x="60" y="120" width="16" height="5" rx="2.5" transform="rotate(-22 68 122)"/>
      <rect x="124" y="124" width="16" height="5" rx="2.5" transform="rotate(20 132 126)"/>
      <rect x="96" y="152" width="16" height="5" rx="2.5" transform="rotate(8 104 154)"/>
    </g>`;
}

function toppingSVG(deco) {
  switch (deco) {
    case "glazed": return glazedSVG();
    case "choco": return sprinklesSVG(RAINBOW);
    case "strawberry": return strawberrySVG();
    case "matcha": return drizzleSVG("#ffffff");
    case "biscoff": return crumbsSVG();
    case "cheese": return cheeseSVG();
    case "pandan": return drizzleSVG("#7a4a2d");
    default: return "";
  }
}

function miniDonut(cx, cy, r, p, bg) {
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${p.base}"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 2}" fill="${p.frosting}"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.36).toFixed(1)}" fill="${bg}"/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.36).toFixed(1)}" fill="none" stroke="${p.base}" stroke-width="1.5" opacity="0.5"/>
    </g>`;
}

function boxSVG(m) {
  const p = m.colors;
  const bg = p.bg || "#fff6f0";
  const pos = [[56, 126], [100, 126], [144, 126], [56, 170], [100, 170], [144, 170]];
  let d = "";
  pos.forEach((pt) => { d += miniDonut(pt[0], pt[1], 17, p, bg); });
  return `
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <ellipse cx="100" cy="192" rx="76" ry="7" fill="#3b2415" opacity="0.08"/>
      <rect x="18" y="78" width="164" height="110" rx="12" fill="#f0e2cb"/>
      <rect x="18" y="78" width="164" height="18" rx="9" fill="#dcc39a"/>
      <g fill="#ffffff" opacity="0.5">
        <rect x="24" y="84" width="10" height="3" rx="1.5"/><rect x="40" y="84" width="10" height="3" rx="1.5"/>
        <rect x="56" y="84" width="10" height="3" rx="1.5"/><rect x="72" y="84" width="10" height="3" rx="1.5"/>
        <rect x="88" y="84" width="10" height="3" rx="1.5"/><rect x="104" y="84" width="10" height="3" rx="1.5"/>
        <rect x="120" y="84" width="10" height="3" rx="1.5"/><rect x="136" y="84" width="10" height="3" rx="1.5"/>
      </g>
      ${d}
    </svg>`;
}

function donutSVG(m) {
  if (m.deco === "box") return boxSVG(m);
  const p = m.colors;
  const bg = p.bg || "#fff6f0";
  const drips = `
    <ellipse cx="60" cy="168" rx="10" ry="16" fill="${p.frosting}"/>
    <ellipse cx="100" cy="176" rx="11" ry="18" fill="${p.frosting}"/>
    <ellipse cx="140" cy="168" rx="10" ry="16" fill="${p.frosting}"/>
    <ellipse cx="28" cy="146" rx="9" ry="14" fill="${p.frosting}"/>
    <ellipse cx="172" cy="146" rx="9" ry="14" fill="${p.frosting}"/>
    <ellipse cx="88" cy="152" rx="8" ry="12" fill="${p.frosting}"/>
    <ellipse cx="112" cy="152" rx="8" ry="12" fill="${p.frosting}"/>`;
  const shine = `<ellipse cx="70" cy="62" rx="20" ry="11" fill="#ffffff" opacity="0.32" transform="rotate(-30 70 62)"/>`;
  return `
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <ellipse cx="100" cy="188" rx="60" ry="8" fill="#3b2415" opacity="0.09"/>
      <circle cx="100" cy="100" r="82" fill="${p.base}"/>
      <circle cx="100" cy="100" r="76" fill="${p.frosting}"/>
      ${drips}
      <circle cx="100" cy="100" r="27" fill="${bg}"/>
      <circle cx="100" cy="100" r="27" fill="none" stroke="${p.base}" stroke-width="5" opacity="0.5"/>
      ${toppingSVG(m.deco)}
      ${shine}
    </svg>`;
}

/* ============================================================
   RENDER MENU
   ============================================================ */
const menuGrid = document.getElementById("menuGrid");
const jenisDonut = document.getElementById("jenisDonut");

DONUTS.forEach((m) => {
  const card = document.createElement("article");
  card.className = "menu-card reveal";
  const tagHTML = m.tag ? `<span class="menu-tag">${m.tag}</span>` : "";
  card.innerHTML = `
    <div class="donut-art" style="background:${m.colors.bg}">${donutSVG(m)}</div>
    <div class="menu-body">
      ${tagHTML}
      <h3>${m.nama}</h3>
      <p class="desc">${m.perihal}</p>
      <p class="menu-price">RM ${m.harga} <small>${m.saiz}</small></p>
      <button class="menu-btn" type="button" data-donut="${m.id}">Tempah</button>
    </div>`;
  menuGrid.appendChild(card);

  const opt = document.createElement("option");
  opt.value = m.nama;
  opt.textContent = m.nama;
  jenisDonut.appendChild(opt);
});

/* ============================================================
   RENDER GALERI (grid kad visual dari data yang sama)
   ============================================================ */
const galleryGrid = document.getElementById("galleryGrid");

DONUTS.forEach((m) => {
  const item = document.createElement("figure");
  item.className = "gallery-item reveal";
  item.innerHTML = `
    <div class="donut-art" style="background:${m.colors.bg}">${donutSVG(m)}</div>
    <figcaption>${m.nama}</figcaption>`;
  galleryGrid.appendChild(item);
});

/* ============================================================
   PRA-ISI BORANG BILA KLIK "Tempah" PADA KAD MENU
   ============================================================ */
document.querySelectorAll(".menu-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const donutId = btn.getAttribute("data-donut");
    const donut = DONUTS.find((m) => m.id === donutId);
    if (!donut) return;
    jenisDonut.value = donut.nama;
    jenisDonut.classList.remove("invalid");
    document.getElementById("err-jenisDonut").textContent = "";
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
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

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
const jenisDonutSelect = document.getElementById("jenisDonut");
const kuantitiSelect = document.getElementById("kuantiti");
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

  const telRaw = telefonInput.value.trim();
  if (!telRaw) {
    setError(telefonInput, "err-telefon", "Sila isi nombor telefon.");
    valid = false;
  } else if (!/^(\+?6?01\d{8,9}|01\d{8,9})$/.test(telRaw.replace(/\s+/g, ""))) {
    setError(telefonInput, "err-telefon", "Nombor telefon tidak sah (cth: 0123456789).");
    valid = false;
  } else {
    setError(telefonInput, "err-telefon", "");
  }

  if (!jenisDonutSelect.value) {
    setError(jenisDonutSelect, "err-jenisDonut", "Sila pilih jenis donut.");
    valid = false;
  } else {
    setError(jenisDonutSelect, "err-jenisDonut", "");
  }

  return valid;
}

[namaInput, telefonInput].forEach((el) => {
  el.addEventListener("input", () => setError(el, "err-" + el.id, ""));
});
jenisDonutSelect.addEventListener("change", () => setError(jenisDonutSelect, "err-jenisDonut", ""));

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) {
    const firstInvalid = orderForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const nama = namaInput.value.trim();
  const telefon = telefonInput.value.trim();
  const jenis = jenisDonutSelect.value;
  const kuantiti = kuantitiSelect.value;
  const tarikh = tarikhInput.value ? tarikhInput.value : "—";
  const catatan = catatanInput.value.trim() ? catatanInput.value.trim() : "—";

  // Format tarikh mesra baca (DD/MM/YYYY)
  let tarikhFormat = tarikh;
  if (tarikhInput.value) {
    const [y, m, d] = tarikhInput.value.split("-");
    tarikhFormat = `${d}/${m}/${y}`;
  }

  const mesej =
    `Assalamualaikum Dapur Donut Siti Munirah! 🍩\n\n` +
    `Saya ingin membuat tempahan donut.\n\n` +
    `👤 Nama: ${nama}\n` +
    `📞 Telefon: ${telefon}\n` +
    `🍩 Jenis Donut: ${jenis}\n` +
    `📦 Kuantiti / Kotak: ${kuantiti}\n` +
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
