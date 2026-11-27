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

const HALAMAN_LOGIN = "html_login.html";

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

