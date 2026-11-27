const nama ="Omni Sudya Joy";
let usia ="18"

let Biodata = document.getElementById ('Biodata');


function generatebiodata (){
    let generasi;

    if (usia > 10 && usia <= 18){
        generasi ='generasi remaja';
        
    } 
    else if ( usia > 18 && usia <= 30 ){
        generasi ='generasi Dewasa';
    }
    else if (usia > 30) {
        generasi ='kamu udah lewat batas usia'
    } 
    else if (usia > 2 && usia < 10) {
        generasi = 'generasi anak-anak'
    }
    else {
        generasi = 'generasi bayi'
    }
    if (Biodata) Biodata.innerHTML = generasi;
    return generasi
}

console.log (nama)
console.log (usia)

generatebiodata();

/* ==========================================================
   INTERAKSI HALAMAN PROFIL
   toast, salin email, suka, info keahlian, form pesan, kuis
   ========================================================== */
const $ = (selektor, induk = document) => induk.querySelector(selektor);
const $$ = (selektor, induk = document) => [...induk.querySelectorAll(selektor)];

/* localStorage kadang diblokir browser, jadi dibungkus try/catch */
function simpan(kunci, nilai) { try { localStorage.setItem(kunci, nilai); } catch { /* abaikan */ } }
function ambil(kunci) { try { return localStorage.getItem(kunci); } catch { return null; } }

/* ---------- Toast (pesan kecil di bawah layar) ---------- */
const toast = $('#toast');
let timerToast;
function tampilToast(teks) {
    toast.textContent = teks;
    toast.classList.add('tampil');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => toast.classList.remove('tampil'), 2400);
}

/* ---------- Salin email ---------- */
async function salin(teks) {
    try {
        await navigator.clipboard.writeText(teks);
        tampilToast('Tersalin: ' + teks);
    } catch {
        tampilToast('Gagal menyalin, salin manual ya.');
    }
}
$$('[data-salin]').forEach(tombol => {
    tombol.addEventListener('click', () => salin(tombol.dataset.salin));
});

/* ---------- Tombol suka (tersimpan di perangkat ini) ---------- */
const tombolSuka = $('#btn-suka');
function aturSuka(aktif) {
    tombolSuka.classList.toggle('aktif', aktif);
    tombolSuka.setAttribute('aria-pressed', String(aktif));
    $('#suka-ikon').textContent = aktif ? '♥' : '♡';
    $('#suka-teks').textContent = aktif ? 'Kamu menyukai profil ini' : 'Suka profil ini';
}
aturSuka(ambil('profil-suka') === '1');

tombolSuka.addEventListener('click', () => {
    const aktif = !tombolSuka.classList.contains('aktif');
    aturSuka(aktif);
    simpan('profil-suka', aktif ? '1' : '0');
    if (aktif) {
        tampilToast('Terima kasih sudah mampir! ♥');
        tombolSuka.classList.add('pop');
        setTimeout(() => tombolSuka.classList.remove('pop'), 450);
    }
});

/* ---------- Keahlian: klik untuk lihat penjelasan ---------- */
const infoSkill = $('#info-skill');
const infoAwal = infoSkill.textContent;
$$('.Profile-chip button').forEach(tombol => {
    tombol.addEventListener('click', () => {
        const sudahAktif = tombol.parentElement.classList.contains('aktif');
        $$('.Profile-chip li').forEach(li => li.classList.remove('aktif'));
        $$('.Profile-chip button').forEach(b => b.setAttribute('aria-pressed', 'false'));

        if (sudahAktif) {                      // klik lagi = tutup
            infoSkill.textContent = infoAwal;
            return;
        }
        tombol.parentElement.classList.add('aktif');
        tombol.setAttribute('aria-pressed', 'true');
        infoSkill.textContent = tombol.dataset.info;
    });
});

/* ---------- Form pesan (dikirim lewat aplikasi email pengunjung) ---------- */
const formPesan = $('#form-pesan');
const kolomPesan = $('#pesan');
const statusForm = $('#form-status');

kolomPesan.addEventListener('input', () => {
    $('#pesan-hitung').textContent = kolomPesan.value.length + '/300';
});

formPesan.addEventListener('submit', (e) => {
    e.preventDefault();
    const namaPengirim = formPesan.elements.nama.value.trim();
    const isiPesan = kolomPesan.value.trim();

    if (!namaPengirim || isiPesan.length < 5) {
        statusForm.textContent = 'Isi nama dan pesan (minimal 5 huruf) dulu ya.';
        statusForm.className = 'Profile-status error';
        return;
    }

    const subjek = encodeURIComponent('Pesan dari website Violet Evergarden');
    const isi = encodeURIComponent('Halo Omni,\n\n' + isiPesan + '\n\nSalam,\n' + namaPengirim);
    statusForm.textContent = 'Membuka aplikasi emailmu... Kalau tidak terbuka, salin emailku di bagian Kontak.';
    statusForm.className = 'Profile-status ok';
    window.location.href = 'mailto:omnisudyajoy@gmail.com?subject=' + subjek + '&body=' + isi;
});

/* ---------- Kuis Violet Evergarden ---------- */
const daftarSoal = [
    {
        tanya: 'Studio mana yang membuat anime Violet Evergarden?',
        pilihan: ['Kyoto Animation', 'Ufotable', 'MAPPA', 'Bones'],
        benar: 'Kyoto Animation'
    },
    {
        tanya: 'Siapa penulis novel Violet Evergarden?',
        pilihan: ['Kana Akatsuki', 'Akiko Takase', 'Reiko Yoshida', 'Taishi Ishidate'],
        benar: 'Kana Akatsuki'
    },
    {
        tanya: 'Apa pekerjaan Violet setelah perang berakhir?',
        pilihan: ['Auto Memory Doll', 'Dokter militer', 'Pustakawan', 'Pilot kapal udara'],
        benar: 'Auto Memory Doll'
    }
];

const wadahKuis = $('#kuis-isi');
let nomorSoal = 0;
let skor = 0;

function acak(daftar) {
    const salinan = [...daftar];
    for (let i = salinan.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [salinan[i], salinan[j]] = [salinan[j], salinan[i]];
    }
    return salinan;
}

function buatElemen(tag, kelas, teks) {
    const el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks !== undefined) el.textContent = teks;
    return el;
}

function tampilSoal() {
    const soal = daftarSoal[nomorSoal];
    wadahKuis.replaceChildren();

    wadahKuis.append(buatElemen('p', 'Kuis-nomor', 'Soal ' + (nomorSoal + 1) + ' dari ' + daftarSoal.length));
    wadahKuis.append(buatElemen('p', 'Kuis-tanya', soal.tanya));

    const kotakPilihan = buatElemen('div', 'Kuis-pilihan');
    const umpanBalik = buatElemen('p', 'Kuis-umpan');
    umpanBalik.setAttribute('aria-live', 'polite');
    const tombolLanjut = buatElemen('button', 'Profile-btn Kuis-lanjut',
        nomorSoal === daftarSoal.length - 1 ? 'Lihat hasil' : 'Soal berikutnya');
    tombolLanjut.type = 'button';
    tombolLanjut.hidden = true;

    acak(soal.pilihan).forEach(teks => {
        const tombol = buatElemen('button', 'Kuis-opsi', teks);
        tombol.type = 'button';
        tombol.addEventListener('click', () => {
            const benar = teks === soal.benar;
            if (benar) skor++;
            $$('.Kuis-opsi', kotakPilihan).forEach(o => {
                o.disabled = true;
                if (o.textContent === soal.benar) o.classList.add('benar');
            });
            if (!benar) tombol.classList.add('salah');
            umpanBalik.textContent = benar ? 'Benar!' : 'Belum tepat. Jawabannya: ' + soal.benar;
            tombolLanjut.hidden = false;
            tombolLanjut.focus();
        });
        kotakPilihan.append(tombol);
    });

    tombolLanjut.addEventListener('click', () => {
        nomorSoal++;
        if (nomorSoal < daftarSoal.length) tampilSoal();
        else tampilHasil();
    });

    wadahKuis.append(kotakPilihan, umpanBalik, tombolLanjut);
}

function tampilHasil() {
    const terbaik = Math.max(skor, Number(ambil('kuis-terbaik')) || 0);
    simpan('kuis-terbaik', String(terbaik));

    let komentar = 'Yuk tonton ulang animenya!';
    if (skor === daftarSoal.length) komentar = 'Sempurna! Kamu benar-benar penggemar Violet Evergarden.';
    else if (skor >= 2) komentar = 'Hampir sempurna, bagus sekali!';

    wadahKuis.replaceChildren(
        buatElemen('p', 'Kuis-skor', skor + ' / ' + daftarSoal.length),
        buatElemen('p', 'Kuis-tanya', komentar),
        buatElemen('p', 'Kuis-nomor', 'Skor terbaikmu di perangkat ini: ' + terbaik + ' / ' + daftarSoal.length)
    );

    const ulang = buatElemen('button', 'Profile-btn', 'Main lagi');
    ulang.type = 'button';
    ulang.addEventListener('click', () => {
        nomorSoal = 0;
        skor = 0;
        tampilSoal();
    });
    wadahKuis.append(ulang);
}

tampilSoal();


/* ---------- Animasi kotak: muncul pelan saat di-scroll ---------- */
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!kurangiGerak && 'IntersectionObserver' in window) {
    const pengamat = new IntersectionObserver((daftar) => {
        daftar.forEach((entri) => {
            if (entri.isIntersecting) {
                entri.target.classList.add('muncul');
                pengamat.unobserve(entri.target);
            }
        });
    }, { threshold: 0.12 });

    $$('.Profile-kartu').forEach((kartu, urutan) => {
        kartu.classList.add('anim-awal');
        kartu.style.setProperty('--jeda', (urutan % 3) * 0.12 + 's');   // kotak sebaris muncul berurutan

        // setelah animasi masuk selesai, bersihkan kelasnya supaya efek hover tetap jalan
        kartu.addEventListener('animationend', () => {
            kartu.classList.remove('anim-awal', 'muncul');
            kartu.style.removeProperty('--jeda');
        }, { once: true });

        pengamat.observe(kartu);
    });
}