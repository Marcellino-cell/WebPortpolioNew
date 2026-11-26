(() => {
    "use strict";

    const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
        ? window.PORTFOLIO_PROJECTS
        : [];

    const params = new URLSearchParams(window.location.search);
    const rawSlug = (params.get("project") || "").trim().toLowerCase();
    const aliases = new Map([["smart parking", "smart-parking-system"], ["samrt parking", "smart-parking-system"], ["smart parking system", "smart-parking-system"], ["quiziz edugenai", "quiziz-edugenai"], ["web-profil-desa", "webprofildesa"]]);
    const requestedSlug = aliases.get(rawSlug) || rawSlug;
    const project = projects.find(item => item.slug === requestedSlug);

    const titleEl = document.getElementById("projectTitle");
    const descriptionEl = document.getElementById("projectDescription");
    const summaryEl = document.getElementById("projectSummary");
    const categoryEl = document.getElementById("projectCategory");
    const numberEl = document.getElementById("projectNumber");
    const tagsEl = document.getElementById("projectTags");
    const cover = document.getElementById("projectCover");
    const coverFallback = document.getElementById("coverFallback");
    const barcodePanel = document.getElementById("bmiBarcodePanel");
    const barcodeImage = document.getElementById("bmiBarcodeImage");
    const barcodeLoading = document.getElementById("barcodeLoading");
    const barcodeError = document.getElementById("barcodeError");
    const barcodeNote = document.getElementById("barcodeNote");
    const barcodeTargetLink = document.getElementById("barcodeTargetLink");
    const openProjectWebsite = document.getElementById("openProjectWebsite");
    const projectLinkNote = document.getElementById("projectLinkNote");
    const notFound = document.getElementById("projectNotFound");

    function safeProjectUrl(projectItem) {
        return window.resolvePortfolioProjectUrl?.(projectItem) || "";
    }

    function setNotFound() {
        document.title = "Proyek tidak ditemukan | Marcellino Portfolio";
        if (titleEl) titleEl.textContent = "Proyek tidak ditemukan";
        if (descriptionEl) descriptionEl.textContent = "Tautan proyek tidak valid atau proyek tidak tercantum dalam katalog.";
        if (notFound) notFound.hidden = false;
        const grid = document.querySelector(".detail-grid");
        if (grid) grid.hidden = true;
    }

    function loadCover(projectItem) {
        if (!cover || !coverFallback) return;
        cover.alt = `Pratinjau ${projectItem.title}`;
        cover.hidden = true;
        coverFallback.hidden = false;
        cover.onload = () => {
            cover.hidden = false;
            coverFallback.hidden = true;
        };
        cover.onerror = () => {
            cover.hidden = true;
            coverFallback.hidden = false;
        };
        if (projectItem.image) cover.src = projectItem.image;
        else {
            cover.hidden = true;
            coverFallback.hidden = false;
        }
    }

    function renderTags(tags) {
        if (!tagsEl) return;
        tagsEl.replaceChildren();
        (Array.isArray(tags) ? tags : []).forEach(tagText => {
            const tag = document.createElement("span");
            tag.className = "detail-tag";
            tag.textContent = String(tagText);
            tagsEl.appendChild(tag);
        });
    }

    function renderBarcode(projectItem, configuredUrl) {
        if (!barcodePanel || !barcodeImage) return;
        barcodePanel.hidden = false;
        barcodeImage.hidden = true;
        barcodeError.hidden = true;
        barcodeLoading.hidden = false;


        const fallbackPageUrl = new URL(
            `project-detail.html?project=${encodeURIComponent(projectItem.slug)}`,
            window.location.href
        ).href;
        const targetUrl = configuredUrl || fallbackPageUrl;
        const localFile = !/^https?:/i.test(targetUrl);

        if (barcodeTargetLink) {
            barcodeTargetLink.href = targetUrl;
            barcodeTargetLink.hidden = localFile;
        }
        if (barcodeNote) {
            if (!configuredUrl && localFile) {
                barcodeNote.textContent = "Belum ada URL website live. QR otomatis belum dapat dibuat dari file lokal. Gunakan hosting atau tambahkan URL aplikasi BMI.";
            } else if (!configuredUrl) {
                barcodeNote.textContent = "Belum ada URL aplikasi BMI terpisah. QR mengarah ke halaman detail BMI ini. Isi properti url di projects-data.js agar QR mengarah langsung ke aplikasi BMI.";
            } else {
                barcodeNote.textContent = "QR mengarah ke alamat website BMI yang telah diatur pada projects-data.js.";
            }
        }

        // Probe each image independently so a late response cannot overwrite a newer QR.
        function tryQrImage(src, timeout, onSuccess, onFailure) {
            const probe = new Image();
            let settled = false;
            const timer = setTimeout(() => done(false), timeout);
            function done(ok) {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                probe.onload = probe.onerror = null;
                if (ok) {
                    barcodeImage.src = probe.src;
                    barcodeLoading.hidden = true;
                    barcodeError.hidden = true;
                    barcodeImage.hidden = false;
                    onSuccess?.();
                } else onFailure();
            }
            probe.onload = () => done(probe.naturalWidth > 0);
            probe.onerror = () => done(false);
            probe.src = src;
            if (probe.complete) done(probe.naturalWidth > 0);
        }
        const fail = () => {
            barcodeLoading.hidden = true;
            barcodeImage.hidden = true;
            barcodeError.hidden = false;
        };
        const useGeneratedQr = () => {
            if (localFile) {
                if (barcodeNote) barcodeNote.textContent = "QR otomatis belum tersedia dari file lokal.";
                barcodeError.textContent = "QR otomatis membutuhkan URL HTTP/HTTPS. Jalankan Live Server atau tambahkan foto barcode asli.";
                fail();
                return;
            }
            if (barcodeTargetLink) barcodeTargetLink.hidden = false;
            if (barcodeNote) barcodeNote.textContent = configuredUrl ? "QR mengarah ke URL aplikasi BMI." : "QR mengarah ke halaman detail BMI, bukan aplikasi BMI terpisah.";
            const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=12&data=" + encodeURIComponent(targetUrl);
            tryQrImage(qrUrl, 8000, null, fail);
        };
        const photoPath = String(projectItem.barcodeImage || "").trim();
        if (photoPath) {
            if (barcodeTargetLink) barcodeTargetLink.hidden = true;
            if (barcodeNote) barcodeNote.textContent = "Mencari foto QR asli proyek.";
            tryQrImage(photoPath, 5000, () => {
                if (barcodeNote) barcodeNote.textContent = "Foto QR asli proyek. Tujuan QR mengikuti isi gambar yang disediakan.";
            }, useGeneratedQr);
        } else useGeneratedQr();
    }

    function renderProject(projectItem) {
        const configuredUrl = safeProjectUrl(projectItem);
        const isBmi = projectItem.slug === "bmi-health-tracker";
        const codeNote = document.querySelector(".detail-code-note");
        if (codeNote) codeNote.hidden = Boolean(projectItem.private || configuredUrl);

        document.title = `${projectItem.title} | Marcellino Portfolio`;
        if (titleEl) titleEl.textContent = projectItem.title;
        if (descriptionEl) descriptionEl.textContent = projectItem.description || "Detail proyek portofolio.";
        if (summaryEl) summaryEl.textContent = projectItem.description || "Belum ada ringkasan proyek.";
        if (categoryEl) categoryEl.textContent = String(projectItem.category || "project").replaceAll("-", " ").toUpperCase();
        if (numberEl) numberEl.textContent = String(Number(projectItem.index) + 1).padStart(2, "0");

        renderTags(projectItem.tags);
        loadCover(projectItem);

        if (configuredUrl && openProjectWebsite) {
            openProjectWebsite.href = configuredUrl;
            openProjectWebsite.hidden = false;
            projectLinkNote.hidden = true;
        } else {
            if (openProjectWebsite) openProjectWebsite.hidden = true;
            if (projectLinkNote) {
                projectLinkNote.hidden = false;
                projectLinkNote.textContent = projectItem.private ? "Website ini bersifat privat dan tidak tersedia untuk akses publik." : "Link website live belum ditambahkan.";
            }
        }

        if (isBmi) {
            renderBarcode(projectItem, configuredUrl);
        } else if (barcodePanel) {
            barcodePanel.hidden = true;
        }
    }

    try { document.body.classList.toggle("dark", localStorage.getItem("theme") !== "light"); } catch (_) { /* default dark */ }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = document.body.classList.contains("dark") ? "#080E1C" : "#F5F7FB";

    if (document.getElementById("currentYear")) {
        document.getElementById("currentYear").textContent = String(new Date().getFullYear());
    }

    if (!project) {
        setNotFound();
    } else {
        renderProject(project);
    }
})();
