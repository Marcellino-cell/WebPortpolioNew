/*
 * SHARED PROJECT CATALOG
 * Add each published website address in `url` to make the portfolio's
 * "Lihat Detail" button open that live website directly.
 * For locally hosted projects, a relative path such as "projects/inventory/index.html" works too.
 *
 * BMI accepts an optional real barcode/photo at `project/BMI-barcode.png`.
 * If the image is absent, the BMI detail page generates a QR-code image for the configured URL
 * (or for the BMI detail page itself while no live URL is configured).
 */
(function () {
    "use strict";

    window.resolvePortfolioProjectUrl = function (project) {
        if (!project || project.private) return "";
        const raw = typeof project.url === "string" ? project.url.trim() : "";
        if (!raw || raw === "#" || /\s/.test(raw)) return "";
        if (!/^https?:\/\//i.test(raw) && (/^[a-z][a-z0-9+.-]*:/i.test(raw) || /^[\\/]{2}/.test(raw) || /^[?#]/.test(raw) || raw.includes("\\"))) return "";
        try {
            const url = new URL(raw, window.location.href);
            if (url.protocol === "http:" || url.protocol === "https:") return url.href;
            if (url.protocol === "file:" && window.location.protocol === "file:" && !/^\w+:/i.test(raw)) return url.href;
        } catch (_) { /* invalid URL */ }
        return "";
    };
    window.PORTFOLIO_PROJECTS = [
        {
            index: 0,
            slug: "website-portfolio",
            title: "Website Portfolio",
            image: "project/portopolio.jpeg",
            category: "website",
            url: "https://marcellino-cell.github.io/WebPortopolioNew/",
            barcodeImage: "",
            tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
            description: "Website portfolio pribadi dengan desain modern, responsif, dan interaktif untuk menampilkan profil, keterampilan, pengalaman, pendidikan, dan proyek."
        },
        {
            index: 1,
            slug: "webprofildesa",
            title: "Web Profil Desa",
            image: "project/WebProfilDesa.png",
            category: "website",
            url: "",
            barcodeImage: "",
            tags: ["Website", "Informasi Desa", "Layanan Masyarakat"],
            description: "Website Profil Desa merupakan platform digital untuk menyajikan informasi desa, potensi wilayah, layanan masyarakat, berita, dan kegiatan desa secara informatif dan mudah diakses."
        },
        {
            index: 2,
            slug: "desain-grafis-industri",
            title: "Desain Grafis Industri",
            image: "project/Desain Grafis.jpg",
            category: "design",
            url: "",
            barcodeImage: "",
            tags: ["Graphic Design", "Visual Design"],
            description: "Pembuatan desain grafis untuk kebutuhan promosi dan branding perusahaan dengan memperhatikan komposisi, estetika, dan identitas visual."
        },
        {
            index: 3,
            slug: "sistem-inventaris-it",
            title: "Sistem InventarisIT",
            image: "project/InventarisKu.png",
            category: "app",
            url: "https://marcellino-cell.github.io/PWAinventarisFinally/",
            barcodeImage: "",
            tags: ["JavaScript", "CRUD", "Database"],
            description: "Aplikasi pengelolaan inventaris barang untuk membantu pencatatan, melihat, mengubah, dan mengelola data barang secara terstruktur."
        },
        {
            index: 4,
            slug: "bmi-health-tracker",
            title: "BMI Health Tracker",
            image: "project/BMI.jpeg",
            category: "app",
            url: "",
            barcodeImage: "project/BMI-barcode.png",
            tags: ["React Native", "Expo", "BMI"],
            description: "Aplikasi penghitung Body Mass Index berdasarkan tinggi dan berat badan, dilengkapi kategori BMI serta pengembangan fitur aktivitas dan estimasi kalori."
        },
        {
            index: 5,
            slug: "database-inventori",
            title: "Database Inventori",
            image: "project/basisdata.PNG",
            category: "database",
            url: "",
            barcodeImage: "",
            tags: ["MySQL", "SQL", "Database Design"],
            description: "Database inventori untuk mengelola aset melalui tabel barang, kategori, lokasi, kondisi, serta tabel users sebagai pengontrol hak akses pengguna."
        },
        {
            index: 6,
            slug: "smart-parking-system",
            title: "SMART PARKING SYSTEM",
            image: "project/SMART PARKING.png",
            category: "app",
            url: "",
            barcodeImage: "",
            tags: ["UI/UX", "JavaScript", "Parking Digital"],
            description: "Smart Parking System adalah sistem parkir berbasis teknologi yang membantu mengelola ketersediaan tempat parkir secara otomatis, efisien, dan praktis."
        },
        {
            index: 7,
            slug: "quiziz-edugenai",
            title: "QUIZIZ EduGenAI",
            image: "project/QUIZIZ.png",
            category: "website",
            url: "https://marcellino-cell.github.io/QuizzAI/",
            barcodeImage: "",
            tags: ["HTML", "CSS", "JavaScript", "Animation"],
            description: "Quizizz EdugenAI adalah proyek kuis interaktif berbasis AI yang dirancang untuk membuat pembelajaran lebih menarik, menyenangkan, dan efektif."
        }
    ];
})();
