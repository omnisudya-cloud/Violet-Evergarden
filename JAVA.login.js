
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// 1) Ganti semua nilai ISI_... dengan konfigurasi dari Firebase Console
//    (Project settings > Your apps > Web app > SDK setup and configuration)

const firebaseConfig = {
    apiKey: "AIzaSyDhfD5FGQVFYZNV875PWgy-UZq5P322jU4",
    authDomain: "violet-evergarden-5ddbd.firebaseapp.com",
    projectId: "violet-evergarden-5ddbd",
    storageBucket: "violet-evergarden-5ddbd.firebasestorage.app",
    messagingSenderId: "618272200151",
    appId: "1:618272200151:web:43d1312ab65b0fddcfe792",
    measurementId: "G-349TDZQ1G8"
};


// Halaman tujuan setelah berhasil masuk
const HALAMAN_TUJUAN = "html_Dasbroard.html";

// ------------------------------------------------------------
const $ = (selector) => document.querySelector(selector);

const sudahDiatur = !Object.values(firebaseConfig).some((nilai) => String(nilai).includes("ISI_"));
let auth = null;

if (sudahDiatur) {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
} else {
    $("#catatan-config").hidden = false;
}

let mode = "masuk";          // "masuk" atau "daftar"
let sedangProses = false;    // mencegah pengalihan otomatis saat proses berjalan

// ---------- Tampilan ----------
function setPesan(teks, jenis = "info") {
    const el = $("#pesan");
    el.textContent = teks;
    el.className = "Login-pesan " + (teks ? jenis : "");
}

function setMode(modeBaru) {
    mode = modeBaru;

    document.querySelectorAll("[data-mode]").forEach((tombol) => {
        tombol.setAttribute("aria-pressed", String(tombol.dataset.mode === mode));
    });

    document.querySelectorAll("[data-mode-only]").forEach((el) => {
        el.hidden = el.dataset.modeOnly !== mode;
    });

    $("#judul-login").textContent = mode === "masuk" ? "Masuk" : "Daftar";
    $("#btn-submit").textContent = mode === "masuk" ? "Masuk" : "Buat Akun";
    $("#password").autocomplete = mode === "masuk" ? "current-password" : "new-password";
    setPesan("");
}

function setBusy(sibuk) {
    sedangProses = sibuk;
    $("#btn-submit").disabled = sibuk;
    $("#btn-google").disabled = sibuk;
    if (sibuk) {
        setPesan("Memproses...", "info");
    }
}

function keHalamanTujuan() {
    window.location.href = HALAMAN_TUJUAN;
}

// ---------- Pesan galat dalam bahasa Indonesia ----------
function pesanGalat(err) {
    const kode = err && err.code ? err.code : "";
    const daftar = {
        "auth/invalid-email": "Format email tidak valid.",
        "auth/missing-password": "Password wajib diisi.",
        "auth/invalid-credential": "Email atau password salah.",
        "auth/user-not-found": "Akun dengan email ini belum terdaftar.",
        "auth/wrong-password": "Email atau password salah.",
        "auth/email-already-in-use": "Email ini sudah terdaftar. Coba masuk.",
        "auth/weak-password": "Password terlalu lemah. Minimal 6 karakter.",
        "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.",
        "auth/network-request-failed": "Koneksi internet bermasalah. Coba lagi.",
        "auth/popup-closed-by-user": "Jendela Google ditutup sebelum selesai.",
        "auth/cancelled-popup-request": "Permintaan masuk dibatalkan.",
        "auth/popup-blocked": "Pop-up diblokir browser. Izinkan pop-up untuk situs ini.",
        "auth/unauthorized-domain": "Domain ini belum diizinkan di Firebase (Authentication > Settings > Authorized domains).",
        "auth/operation-not-allowed": "Metode masuk ini belum diaktifkan di Firebase Console.",
        "auth/user-disabled": "Akun ini dinonaktifkan."
    };
    return daftar[kode] || "Terjadi kesalahan. Coba lagi. (" + (kode || "tidak diketahui") + ")";
}

function cekKonfigurasi() {
    if (sudahDiatur) {
        return true;
    }
    setPesan("Firebase belum diatur. Isi firebaseConfig di login.js.", "galat");
    return false;
}

// ---------- Aksi ----------
async function masukDenganGoogle() {
    if (!cekKonfigurasi()) return;

    try {
        setBusy(true);
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        await signInWithPopup(auth, provider);
        setPesan("Berhasil masuk. Mengalihkan...", "sukses");
        setTimeout(keHalamanTujuan, 700);
    } catch (err) {
        setBusy(false);
        setPesan(pesanGalat(err), "galat");
    }
}

async function kirimForm(event) {
    event.preventDefault();
    if (!cekKonfigurasi()) return;

    const email = $("#email").value.trim();
    const password = $("#password").value;

    if (!email || !password) {
        setPesan("Email dan password wajib diisi.", "galat");
        return;
    }

    if (mode === "daftar") {
        if (password.length < 6) {
            setPesan("Password minimal 6 karakter.", "galat");
            return;
        }
        if (password !== $("#konfirmasi").value) {
            setPesan("Password dan ulangi password tidak sama.", "galat");
            return;
        }
    }

    try {
        setBusy(true);

        if (mode === "masuk") {
            await signInWithEmailAndPassword(auth, email, password);
        } else {
            const hasil = await createUserWithEmailAndPassword(auth, email, password);
            const nama = $("#nama").value.trim();
            if (nama) {
                await updateProfile(hasil.user, { displayName: nama });
            }
        }

        setPesan("Berhasil. Mengalihkan...", "sukses");
        setTimeout(keHalamanTujuan, 700);
    } catch (err) {
        setBusy(false);
        setPesan(pesanGalat(err), "galat");
    }
}

async function lupaPassword() {
    if (!cekKonfigurasi()) return;

    const email = $("#email").value.trim();
    if (!email) {
        setPesan("Isi email dulu, lalu klik Lupa password.", "galat");
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);
        setPesan("Jika email terdaftar, tautan atur ulang password sudah dikirim. Cek kotak masuk dan folder spam.", "sukses");
    } catch (err) {
        setPesan(pesanGalat(err), "galat");
    }
}

function tampilkanPassword() {
    const input = $("#password");
    const tombol = $("#btn-lihat");
    const tersembunyi = input.type === "password";
    input.type = tersembunyi ? "text" : "password";
    tombol.textContent = tersembunyi ? "Sembunyi" : "Lihat";
    tombol.setAttribute("aria-label", tersembunyi ? "Sembunyikan password" : "Tampilkan password");
}

// ---------- Pasang event ----------
document.querySelectorAll("[data-mode]").forEach((tombol) => {
    tombol.addEventListener("click", () => setMode(tombol.dataset.mode));
});

$("#form-login").addEventListener("submit", kirimForm);
$("#btn-google").addEventListener("click", masukDenganGoogle);
$("#btn-lupa").addEventListener("click", lupaPassword);
$("#btn-lihat").addEventListener("click", tampilkanPassword);

// Kalau sudah login sebelumnya, langsung ke halaman tujuan
if (auth) {
    onAuthStateChanged(auth, (user) => {
        if (user && !sedangProses) {
            keHalamanTujuan();
        }
    });
}

setMode("masuk");