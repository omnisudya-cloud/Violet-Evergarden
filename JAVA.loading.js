/* ==========================================================
   LAYAR LOADING + ANIMASI MASUK
   1. Layar loading tampil sampai halaman selesai dimuat
      (minimal sebentar supaya animasinya sempat terlihat).
   2. Setelah layar loading hilang, kotak-kotak muncul dengan animasi
      naik dan memudar, sama seperti di halaman profil.
   ========================================================== */
(function () {
    const layar = document.getElementById('loading-screen');
    const isiBar = document.getElementById('loading-bar-isi');
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const WAKTU_MINIMAL = kurangiGerak ? 500 : 1500;   // ms, supaya loading tidak berkedip
    const WAKTU_MAKSIMAL = 6000;                       // ms, jangan menunggu selamanya

    // Kotak yang dianimasikan (selector halaman lain yang tidak ada akan diabaikan)
    const SELECTOR_KOTAK = [
        '.Login-kartu',
        '.Container-side-judul',
        '.Container-info-card',
        '.Container-kotak',
        '.Container-teks',
        '.Story-card'
    ].join(', ');

    /* ---------- Siapkan kotak (disembunyikan dulu di balik layar loading) ---------- */
    const daftarKotak = kurangiGerak ? [] : Array.from(document.querySelectorAll(SELECTOR_KOTAK));
    let urutanHero = 0;
    let urutanLain = 0;
    daftarKotak.forEach((kotak) => {
        const jeda = kotak.closest('.Container-hero')
            ? Math.min(urutanHero++ * 0.12, 0.7)       // kotak di bagian atas muncul berurutan
            : (urutanLain++ % 3) * 0.12;               // kotak lain: per baris
        kotak.classList.add('anim-awal');
        kotak.style.setProperty('--jeda', jeda.toFixed(2) + 's');

        // setelah animasi selesai, bersihkan kelasnya supaya efek hover tetap jalan
        kotak.addEventListener('animationend', (e) => {
            if (e.target !== kotak) return;
            kotak.classList.remove('anim-awal', 'muncul');
            kotak.style.removeProperty('--jeda');
        });
    });

    function mulaiAnimasiMasuk() {
        document.documentElement.classList.add('halaman-siap');
        if (!daftarKotak.length) return;

        if (!('IntersectionObserver' in window)) {
            daftarKotak.forEach(k => k.classList.add('muncul'));
            return;
        }
        const pengamat = new IntersectionObserver((daftar) => {
            daftar.forEach((entri) => {
                if (entri.isIntersecting) {
                    entri.target.classList.add('muncul');
                    pengamat.unobserve(entri.target);
                }
            });
        }, { threshold: 0.12 });
        daftarKotak.forEach(k => pengamat.observe(k));
    }

    /* ---------- Tidak ada layar loading di halaman ini ---------- */
    if (!layar) {
        mulaiAnimasiMasuk();
        return;
    }

    /* ---------- Layar loading ---------- */
    const mulai = performance.now();
    let persen = 0;
    let termuat = document.readyState === 'complete';
    let sudahTutup = false;

    document.documentElement.style.overflow = 'hidden';      // kunci scroll selama loading

    if (!termuat) {
        window.addEventListener('load', () => { termuat = true; });
    }
    setTimeout(() => { termuat = true; }, WAKTU_MAKSIMAL);   // pengaman

    function tutup() {
        if (sudahTutup) return;
        sudahTutup = true;
        layar.classList.add('selesai');
        document.documentElement.style.overflow = '';
        mulaiAnimasiMasuk();
        setTimeout(() => layar.remove(), 800);
    }

    function langkah() {
        const lewat = performance.now() - mulai;
        // menunggu: bar berhenti di 90%; setelah termuat: bar menuju 100%
        const target = termuat
            ? Math.min(100, (lewat / WAKTU_MINIMAL) * 100)
            : Math.min(90, (lewat / WAKTU_MINIMAL) * 90);
        persen += (target - persen) * 0.15;
        if (isiBar) isiBar.style.width = persen.toFixed(1) + '%';

        if (termuat && lewat >= WAKTU_MINIMAL && persen > 98) {
            if (isiBar) isiBar.style.width = '100%';
            setTimeout(tutup, 150);
        } else {
            requestAnimationFrame(langkah);
        }
    }
    requestAnimationFrame(langkah);
})();
