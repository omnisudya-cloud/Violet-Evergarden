// ====== DATA KARAKTER ======
// Urutan di sini = urutan slide. Samakan "foto" dengan nama file gambarmu.
// Nama file di bawah mengikuti nama file kirimanmu; foto dipasangkan sesuai orang di gambarnya.
// "fokus" = bagian gambar yang dipertahankan saat dipotong (horizontal vertikal).
const karakter = [
    {
        nama: "Violet Evergarden", peran: "Auto Memory Doll",
        foto: "Picture.Char-Violet.png", fokus: "67% 50%",
        deskripsi: "Mantan prajurit yang kehilangan kedua lengannya di akhir perang. Ia menjadi penulis surat untuk memahami arti kata \"Aku mencintaimu\".",
        pekerjaan: "Penulis surat di CH Postal Company",
        relasi: "Dibimbing dan dilindungi Gilbert",
        ciri: "Jujur, tekun, dan perlahan belajar mengenali perasaan."
    },
    {
        nama: "Gilbert Bougainvillea", peran: "Mayor",
        foto: "Picture.Char-Gilbert.jpg", fokus: "45% 50%",
        deskripsi: "Komandan Violet semasa perang. Ia memandang Violet sebagai manusia, bukan sekadar senjata.",
        pekerjaan: "Perwira Angkatan Darat Leidenschaftlich",
        relasi: "Adik Dietfried, sahabat Hodgins",
        ciri: "Lembut, bertanggung jawab, dan sangat peduli pada Violet."
    },
    {
        nama: "Claudia Hodgins", peran: "Presiden CH Postal",
        foto: "Picture.Char-Dietfried.png", fokus: "58% 50%",
        deskripsi: "Mantan perwira yang mendirikan perusahaan pos. Ia menampung Violet dan memberinya pekerjaan setelah perang.",
        pekerjaan: "Pemimpin CH Postal Company",
        relasi: "Sahabat Gilbert",
        ciri: "Ramah, hangat, dan perhatian pada karyawannya."
    },
    {
        nama: "Dietfried Bougainvillea", peran: "Kapten Angkatan Laut",
        foto: "Picture.Char-Gilbert.png", fokus: "25% 50%",
        deskripsi: "Kakak Gilbert. Dialah yang menyerahkan Violet kepada adiknya, dan awalnya bersikap sangat dingin kepada Violet.",
        pekerjaan: "Perwira Angkatan Laut",
        relasi: "Kakak Gilbert",
        ciri: "Tajam dan keras di luar, menyimpan kepedulian pada keluarganya."
    },
    {
        nama: "Cattleya Baudelaire", peran: "Auto Memory Doll",
        foto: "Picture.Char-Cattleya.png", fokus: "43% 50%",
        deskripsi: "Auto Memory Doll andalan di CH Postal Company yang pandai memahami isi hati kliennya.",
        pekerjaan: "Penulis surat di CH Postal Company",
        relasi: "Rekan kerja Violet",
        ciri: "Dewasa, percaya diri, dan peka."
    },
    {
        nama: "Benedict Blue", peran: "Tukang Pos",
        foto: "Picture.Char-Benedict.png", fokus: "19% 50%",
        deskripsi: "Pengantar surat di CH Postal Company yang sering terlibat dalam keseharian Violet.",
        pekerjaan: "Pengantar surat",
        relasi: "Rekan kerja Violet",
        ciri: "Blak-blakan, santai, tetapi setia kawan."
    },
    {
        nama: "Iris Cannary", peran: "Auto Memory Doll",
        foto: "Picture.Char-Iris.png", fokus: "46% 50%",
        deskripsi: "Auto Memory Doll di CH Postal Company yang bersemangat membuktikan kemampuannya sebagai penulis surat.",
        pekerjaan: "Penulis surat di CH Postal Company",
        relasi: "Rekan kerja Violet",
        ciri: "Ceria, ekspresif, dan penuh ambisi."
    },
    {
        nama: "Erica Brown", peran: "Auto Memory Doll",
        foto: "Picture.Char-Erica.png", fokus: "50% 50%",
        deskripsi: "Auto Memory Doll di CH Postal Company yang sempat ragu pada kemampuannya, tetapi tetap mencintai dunia tulisan.",
        pekerjaan: "Penulis surat di CH Postal Company",
        relasi: "Rekan kerja Violet",
        ciri: "Pendiam, lembut, dan tulus."
    }
];

// ====== SLIDER ======
const viewport = document.getElementById("char-viewport");
const dots = document.getElementById("char-dots");
const counter = document.getElementById("char-counter");
const prev = document.getElementById("char-prev");
const next = document.getElementById("char-next");
const section = document.getElementById("Character");
let aktif = 0;

// Kartu dibuat sekali saja, lalu hanya posisinya yang diubah (supaya animasinya jalan)
const kartu = karakter.map((k, i) => {
    const el = document.createElement("article");
    el.className = "Char-card";
    el.innerHTML = `
        <div class="Char-photo">
            <img src="${k.foto}" alt="${k.nama}" style="object-position: ${k.fokus}" draggable="false">
        </div>
        <div class="Char-detail">
            <p class="Char-role">${k.peran}</p>
            <h3 class="Char-name">${k.nama}</h3>
            <p class="Char-desc">${k.deskripsi}</p>
            <dl class="Char-info">
                <dt>Pekerjaan</dt><dd>${k.pekerjaan}</dd>
                <dt>Relasi</dt><dd>${k.relasi}</dd>
            </dl>
            <p class="Char-trait">${k.ciri}</p>
        </div>`;
    el.addEventListener("click", () => tampilkan(i));
    viewport.appendChild(el);
    return el;
});

const titik = karakter.map((k, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "Char-dot";
    b.setAttribute("aria-label", "Lihat " + k.nama);
    b.addEventListener("click", () => tampilkan(i));
    dots.appendChild(b);
    return b;
});

// Jarak antar tumpukan dihitung agar semua kartu muat di layar
function hitungJarak(kedalaman) {
    const maks = karakter.length - 1;
    const lebarKartu = kartu[0].offsetWidth;
    const batas = viewport.clientWidth / 2 - 4;
    const skalaTerjauh = 1400 / (1400 + maks * kedalaman);
    const jarak = (batas / skalaTerjauh - lebarKartu / 2) / maks;
    return Math.max(4, Math.min(70, jarak));
}

function tampilkan(index) {
    aktif = Math.max(0, Math.min(karakter.length - 1, index));

    const hp = window.innerWidth <= 700;
    const kedalaman = hp ? 40 : 60;
    const jarak = hitungJarak(kedalaman);

    kartu.forEach((el, i) => {
        const d = i - aktif;            // negatif = kiri, positif = kanan
        const n = Math.abs(d);
        const putar = Math.sign(d) * (hp ? 4 : 8);

        el.style.transform =
            `translateX(calc(-50% + ${d * jarak}px)) translateZ(${-n * kedalaman}px) rotateY(${putar}deg)`;
        el.style.zIndex = 100 - n;
        el.style.setProperty("--gelap", Math.min(n * 0.14, 0.7));
        el.classList.toggle("is-active", d === 0);
        el.setAttribute("aria-hidden", d !== 0);
    });

    titik.forEach((t, i) => {
        t.classList.toggle("is-active", i === aktif);
        t.setAttribute("aria-current", i === aktif);
    });

    const dua = (angka) => String(angka).padStart(2, "0");
    counter.textContent = `${dua(aktif + 1)} / ${dua(karakter.length)}`;
    prev.disabled = aktif === 0;
    next.disabled = aktif === karakter.length - 1;
}

prev.addEventListener("click", () => tampilkan(aktif - 1));
next.addEventListener("click", () => tampilkan(aktif + 1));

// Tombol panah keyboard (saat fokus ada di bagian Character)
section.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") tampilkan(aktif - 1);
    if (e.key === "ArrowRight") tampilkan(aktif + 1);
});

// Geser dengan jari
let awalX = null;
viewport.addEventListener("pointerdown", (e) => { awalX = e.clientX; });
viewport.addEventListener("pointerup", (e) => {
    if (awalX === null) return;
    const selisih = e.clientX - awalX;
    awalX = null;
    if (Math.abs(selisih) > 50) tampilkan(aktif + (selisih < 0 ? 1 : -1));
});
viewport.addEventListener("pointercancel", () => { awalX = null; });

window.addEventListener("resize", () => tampilkan(aktif));
tampilkan(0);