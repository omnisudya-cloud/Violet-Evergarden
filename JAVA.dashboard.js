import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDhfD5FGQVFYZNV875PWgy-UZq5P322jU4",
    authDomain: "violet-evergarden-5ddbd.firebaseapp.com",
    projectId: "violet-evergarden-5ddbd",
    storageBucket: "violet-evergarden-5ddbd.firebasestorage.app",
    messagingSenderId: "618272200151",
    appId: "1:618272200151:web:43d1312ab65b0fddcfe792",
    measurementId: "G-349TDZQ1G8"
};

const HALAMAN_LOGIN = "index.html";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Belum login -> kembali ke halaman login
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = HALAMAN_LOGIN;
        return;
    }
    const nama = user.displayName || (user.email ? user.email.split("@")[0] : "Pengguna");
    const el = document.getElementById("nama-user");
    if (el) el.textContent = "Halo, " + nama;
});

// Tombol Keluar
const tombolKeluar = document.getElementById("btn-keluar");
if (tombolKeluar) {
    tombolKeluar.addEventListener("click", (e) => {
        e.preventDefault();
        signOut(auth).then(() => {
            window.location.href = HALAMAN_LOGIN;
        });
    });
}


(function () {
    const permata = document.getElementById('permata');
    const bagianChar = document.getElementById('Character');
    if (!permata || !bagianChar) return;

    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (kurangiGerak) {                       // tanpa animasi: cukup bercahaya lembut
        permata.style.setProperty('--glow', '0.4');
        return;
    }

    let glow = 0.25;          // tingkat cahaya sekarang (0 sampai 1)
    let kecepatan = 0;        // kecepatan scroll yang sudah dihaluskan
    let yTerakhir = window.scrollY;
    let berjalan = false;

    // seberapa jauh halaman sudah di-scroll: 0 (atas) sampai 1 (akhir bagian Character)
    function progres() {
        const akhir = bagianChar.offsetTop + bagianChar.offsetHeight - window.innerHeight;
        return akhir > 0 ? Math.min(1, Math.max(0, window.scrollY / akhir)) : 0;
    }

    function frame() {
        const y = window.scrollY;
        kecepatan += (Math.abs(y - yTerakhir) - kecepatan) * 0.25;
        yTerakhir = y;

        const dasar = 0.25 + 0.3 * progres();
        const target = Math.min(1, dasar + kecepatan / 25);
        glow += (target - glow) * 0.12;

        permata.style.setProperty('--glow', glow.toFixed(3));
        permata.style.setProperty('--miring', (Math.sin(y / 260) * 24).toFixed(1) + 'deg');

        // berhenti menghitung kalau sudah tenang (hemat baterai)
        if (kecepatan > 0.05 || Math.abs(target - glow) > 0.004) {
            requestAnimationFrame(frame);
        } else {
            berjalan = false;
        }
    }

    function mulai() {
        if (berjalan) return;
        berjalan = true;
        requestAnimationFrame(frame);
    }

    window.addEventListener('scroll', mulai, { passive: true });
    window.addEventListener('resize', mulai);
    mulai();
})();