/* ============================================================
   Dapur Muffin Siti Munirah — Script
   - Data menu muffin & galeri
   - Penjana ilustrasi SVG muffin (tiada imej luar)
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
   DATA MUFFIN
   Setiap muffin ada "palette" untuk warna ilustrasi SVG
   dan "deco" untuk jenis hiasan atas muffin.
   ============================================================ */
const MUFFINS = [
  {
    id: "muffin-coklat-chip",
    nama: "Muffin Coklat Chip",
    perihal: "Gebu sarat cip coklat premium yang cair di mulut. Pilihan paling digemari.",
    harga: "18",
    saiz: "6 pcs",
    tag: "Paling Laris",
    palette: { top: "#8a5a2f", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#3f2415" },
    deco: "chips"
  },
  {
    id: "muffin-blueberry",
    nama: "Muffin Blueberry",
    perihal: "Blueberry segar meletup dalam setiap gigitan, manis masam seimbang.",
    harga: "22",
    saiz: "6 pcs",
    tag: "Pilihan Segar",
    palette: { top: "#edc98e", liner: "#d9cdf2", linerDark: "#b9a9dd", accent: "#6a5acd" },
    deco: "berries"
  },
  {
    id: "muffin-pisang-walnut",
    nama: "Muffin Pisang Walnut",
    perihal: "Pisang masak ranum dan walnut rangup — wangi & mengenyangkan.",
    harga: "20",
    saiz: "6 pcs",
    tag: "",
    palette: { top: "#e6c68a", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#f6d98a", accent2: "#8a5a34" },
    deco: "banana"
  },
  {
    id: "muffin-red-velvet",
    nama: "Muffin Red Velvet",
    perihal: "Merah lembut berpadu lelehan krim keju — mewah & memikat.",
    harga: "24",
    saiz: "6 pcs",
    tag: "Mewah",
    palette: { top: "#b23a48", liner: "#f0dcdd", linerDark: "#d9b7bb", accent: "#ffffff" },
    deco: "redvelvet"
  },
  {
    id: "muffin-vanilla-choco-chip",
    nama: "Muffin Vanilla Choco Chip",
    perihal: "Vanilla halus wangi dengan taburan cip coklat. Klasik yang tak jemu.",
    harga: "18",
    saiz: "6 pcs",
    tag: "",
    palette: { top: "#f6e8cf", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#5a3a24" },
    deco: "vanilla"
  },
  {
    id: "muffin-pandan-kelapa",
    nama: "Muffin Pandan Kelapa",
    perihal: "Aroma pandan asli dengan hirisan kelapa — rasa tradisi yang menyegarkan.",
    harga: "20",
    saiz: "6 pcs",
    tag: "Tradisi",
    palette: { top: "#dce7b4", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#5f8a3a" },
    deco: "pandan"
  },
  {
    id: "muffin-cheese",
    nama: "Muffin Cheese",
    perihal: "Keju cheddar meleleh di atas muffin lembut — sedap dimakan panas-panas.",
    harga: "24",
    saiz: "6 pcs",
    tag: "",
    palette: { top: "#f2c94c", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#e08a2e" },
    deco: "cheese"
  },
  {
    id: "muffin-mini-box",
    nama: "Muffin Mini Box",
    perihal: "Sekotak 12 biji muffin mini pelbagai rasa. Jimat & sesuai untuk majlis.",
    harga: "35",
    saiz: "12 pcs",
    tag: "Jimat",
    palette: { top: "#8a5a2f", liner: "#e9dfcc", linerDark: "#c8b899", accent: "#3f2415" },
    deco: "minibox"
  }
];

/* ============================================================
   PENJANA ILUSTRASI SVG MUFFIN
   ============================================================ */

function chipsSVG(c) {
  return `
    <g fill="${c}">
      <rect x="78" y="86" width="9" height="12" rx="2" transform="rotate(24 82 92)"/>
      <rect x="112" y="80" width="9" height="12" rx="2" transform="rotate(-16 116 86)"/>
      <rect x="96" y="104" width="9" height="12" rx="2" transform="rotate(40 100 110)"/>
      <rect x="68" y="108" width="9" height="12" rx="2" transform="rotate(-32 72 114)"/>
      <rect x="126" y="104" width="9" height="12" rx="2" transform="rotate(14 130 110)"/>
      <rect x="102" y="72" width="8" height="11" rx="2" transform="rotate(58 106 77)"/>
    </g>`;
}

function berriesSVG(c) {
  return `
    <g fill="${c}">
      <circle cx="80" cy="92" r="10"/>
      <circle cx="112" cy="84" r="10"/>
      <circle cx="96" cy="108" r="10"/>
      <circle cx="128" cy="110" r="9"/>
      <circle cx="66" cy="110" r="9"/>
    </g>
    <g fill="#ffffff" opacity="0.55">
      <circle cx="77" cy="89" r="2.5"/><circle cx="109" cy="81" r="2.5"/>
      <circle cx="93" cy="105" r="2.5"/><circle cx="125" cy="107" r="2.5"/>
      <circle cx="63" cy="107" r="2.5"/>
    </g>`;
}

function bananaSVG(ban, wal) {
  return `
    <g fill="${ban}">
      <circle cx="82" cy="94" r="10"/><circle cx="112" cy="88" r="10"/>
      <circle cx="96" cy="110" r="9"/><circle cx="70" cy="112" r="8"/><circle cx="126" cy="110" r="8"/>
    </g>
    <g fill="${wal}">
      <path d="M82 90 q6 -6 10 0 q-4 6 -10 0 Z"/>
      <path d="M108 86 q5 -5 9 0 q-4 5 -9 0 Z"/>
      <path d="M96 108 q5 -5 8 0 q-3 5 -8 0 Z"/>
    </g>`;
}

function redvelvetSVG() {
  return `
    <path d="M62 92 q8 -11 16 0 q8 -11 16 0 q8 -11 16 0 q8 -11 16 0 q8 -11 16 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.95"/>
    <g stroke="#ffffff" stroke-width="6" stroke-linecap="round">
      <line x1="82" y1="98" x2="82" y2="114"/>
      <line x1="118" y1="96" x2="118" y2="112"/>
    </g>`;
}

function pandanSVG(leaf) {
  return `
    <g fill="#ffffff" opacity="0.9">
      <rect x="74" y="88" width="5" height="3" rx="1.5" transform="rotate(20 76 89)"/>
      <rect x="110" y="82" width="5" height="3" rx="1.5" transform="rotate(-18 112 83)"/>
      <rect x="92" y="104" width="5" height="3" rx="1.5" transform="rotate(35 94 105)"/>
      <rect x="120" y="104" width="5" height="3" rx="1.5" transform="rotate(-25 122 105)"/>
      <rect x="70" y="106" width="5" height="3" rx="1.5" transform="rotate(40 72 107)"/>
      <rect x="100" y="74" width="5" height="3" rx="1.5" transform="rotate(12 102 75)"/>
    </g>
    <path d="M100 64 q-3 -20 16 -26 q-4 22 -16 26 Z" fill="${leaf}"/>
    <path d="M100 64 q8 -12 24 -14 q-12 16 -24 18 Z" fill="${leaf}" opacity="0.7"/>`;
}

function cheeseSVG(c) {
  return `
    <g fill="${c}">
      <rect x="72" y="90" width="14" height="5" rx="2.5" transform="rotate(24 79 92)"/>
      <rect x="108" y="82" width="14" height="5" rx="2.5" transform="rotate(-18 115 84)"/>
      <rect x="92" y="106" width="14" height="5" rx="2.5" transform="rotate(38 99 108)"/>
      <rect x="66" y="110" width="12" height="5" rx="2.5" transform="rotate(-30 72 112)"/>
      <rect x="122" y="108" width="12" height="5" rx="2.5" transform="rotate(12 128 110)"/>
    </g>`;
}

function miniMuffinSVG(cx, cy, p) {
  return `
    <g>
      <path d="M${cx - 16} ${cy - 6} L${cx - 12} ${cy} L${cx + 12} ${cy} L${cx + 16} ${cy - 6} Z" fill="${p.liner}"/>
      <path d="M${cx - 20} ${cy - 6} C${cx - 20} ${cy - 22} ${cx - 6} ${cy - 28} ${cx} ${cy - 28} C${cx + 6} ${cy - 28} ${cx + 20} ${cy - 22} ${cx + 20} ${cy - 6} Z" fill="${p.top}"/>
      <g fill="${p.accent}">
        <rect x="${cx - 6}" y="${cy - 20}" width="4" height="5" rx="1"/>
        <rect x="${cx + 3}" y="${cy - 14}" width="4" height="5" rx="1"/>
      </g>
    </g>`;
}

function miniboxSVG(p) {
  return `
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <ellipse cx="100" cy="188" rx="66" ry="8" fill="#3a2a1a" opacity="0.08"/>
      <rect x="46" y="112" width="108" height="72" rx="6" fill="${p.liner}"/>
      <rect x="46" y="112" width="108" height="14" rx="6" fill="${p.linerDark}"/>
      <g fill="#ffffff" opacity="0.6">
        <rect x="52" y="118" width="8" height="3" rx="1.5"/><rect x="66" y="118" width="8" height="3" rx="1.5"/>
        <rect x="80" y="118" width="8" height="3" rx="1.5"/><rect x="94" y="118" width="8" height="3" rx="1.5"/>
        <rect x="108" y="118" width="8" height="3" rx="1.5"/><rect x="122" y="118" width="8" height="3" rx="1.5"/>
      </g>
      ${miniMuffinSVG(66, 112, p)}
      ${miniMuffinSVG(100, 112, p)}
      ${miniMuffinSVG(134, 112, p)}
      ${miniMuffinSVG(66, 160, p)}
      ${miniMuffinSVG(100, 160, p)}
      ${miniMuffinSVG(134, 160, p)}
    </svg>`;
}

function muffinSVG(p) {
  if (p.deco === "minibox") return miniboxSVG(p);

  let deco = "";
  switch (p.deco) {
    case "chips":
    case "vanilla":
      deco = chipsSVG(p.accent);
      break;
    case "berries":
      deco = berriesSVG(p.accent);
      break;
    case "banana":
      deco = bananaSVG(p.accent, p.accent2);
      break;
    case "redvelvet":
      deco = redvelvetSVG();
      break;
    case "pandan":
      deco = pandanSVG(p.accent);
      break;
    case "cheese":
      deco = cheeseSVG(p.accent);
      break;
  }

  return `
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
      <ellipse cx="100" cy="188" rx="58" ry="7" fill="#3a2a1a" opacity="0.08"/>
      <path d="M63 126 L72 183 L128 183 L137 126 Z" fill="${p.liner}"/>
      <g stroke="${p.linerDark}" stroke-width="2" opacity="0.7">
        <line x1="76" y1="128" x2="80" y2="183"/>
        <line x1="88" y1="128" x2="90" y2="183"/>
        <line x1="100" y1="128" x2="100" y2="183"/>
        <line x1="112" y1="128" x2="110" y2="183"/>
        <line x1="124" y1="128" x2="120" y2="183"/>
      </g>
      <path d="M50 124 C50 84 72 62 100 62 C128 62 150 84 150 124 Z" fill="${p.top}"/>
      <ellipse cx="80" cy="90" rx="14" ry="9" fill="#ffffff" opacity="0.22" transform="rotate(-20 80 90)"/>
      ${deco}
    </svg>`;
}

/* ============================================================
   RENDER MENU
   ============================================================ */
const menuGrid = document.getElementById("menuGrid");
const jenisMuffin = document.getElementById("jenisMuffin");

MUFFINS.forEach((m) => {
  const card = document.createElement("article");
  card.className = "menu-card reveal";
  const tagHTML = m.tag ? `<span class="menu-tag">${m.tag}</span>` : "";
  card.innerHTML = `
    <div class="muffin-art">${muffinSVG(m.palette)}</div>
    <div class="menu-body">
      ${tagHTML}
      <h3>${m.nama}</h3>
      <p class="desc">${m.perihal}</p>
      <p class="menu-price">RM ${m.harga} <small>/ ${m.saiz}</small></p>
      <button class="menu-btn" type="button" data-muffin="${m.id}">Tempah</button>
    </div>`;
  menuGrid.appendChild(card);

  const opt = document.createElement("option");
  opt.value = m.nama;
  opt.textContent = m.nama;
  jenisMuffin.appendChild(opt);
});

/* ============================================================
   RENDER GALERI (grid kad visual dari data yang sama)
   ============================================================ */
const galleryGrid = document.getElementById("galleryGrid");

MUFFINS.forEach((m) => {
  const item = document.createElement("figure");
  item.className = "gallery-item reveal";
  item.innerHTML = `
    <div class="muffin-art">${muffinSVG(m.palette)}</div>
    <figcaption>${m.nama}</figcaption>`;
  galleryGrid.appendChild(item);
});

/* ============================================================
   PRA-ISI BORANG BILA KLIK "Tempah" PADA KAD MENU
   ============================================================ */
document.querySelectorAll(".menu-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const muffinId = btn.getAttribute("data-muffin");
    const muffin = MUFFINS.find((m) => m.id === muffinId);
    if (!muffin) return;
    jenisMuffin.value = muffin.nama;
    jenisMuffin.classList.remove("invalid");
    document.getElementById("err-jenisMuffin").textContent = "";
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
const jenisMuffinSelect = document.getElementById("jenisMuffin");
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

  if (!jenisMuffinSelect.value) {
    setError(jenisMuffinSelect, "err-jenisMuffin", "Sila pilih jenis muffin.");
    valid = false;
  } else {
    setError(jenisMuffinSelect, "err-jenisMuffin", "");
  }

  return valid;
}

[namaInput, telefonInput].forEach((el) => {
  el.addEventListener("input", () => setError(el, "err-" + el.id, ""));
});
jenisMuffinSelect.addEventListener("change", () => setError(jenisMuffinSelect, "err-jenisMuffin", ""));

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validate()) {
    const firstInvalid = orderForm.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const nama = namaInput.value.trim();
  const telefon = telefonInput.value.trim();
  const jenis = jenisMuffinSelect.value;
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
    `Assalamualaikum Dapur Muffin Siti Munirah! 🧁\n\n` +
    `Saya ingin membuat tempahan muffin.\n\n` +
    `👤 Nama: ${nama}\n` +
    `📞 Telefon: ${telefon}\n` +
    `🧁 Jenis Muffin: ${jenis}\n` +
    `📦 Kuantiti: ${kuantiti}\n` +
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
