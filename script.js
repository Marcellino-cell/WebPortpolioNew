/* =========================================================
   MARCELLINO PORTFOLIO — CERTIFICATE DOCUMENT UPDATE
   Smooth navigation | Projects | Certificates | Theme
   Education / Experience dialog | Search | Responsive UI
========================================================= */
(() => {
    "use strict";

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const body = document.body;
    const header = $("header");
    const navMenu = $("#navMenu");
    const menuButton = $(".menu-btn");
    const themeButton = $("#theme-toggle");
    const progressBar = $("#progress-bar");
    const topButton = $("#topBtn");
    const projectGrid = $(".project-grid");
    const projectSearch = $("#projectSearch");
    const projectEmpty = $("#projectEmpty");
    const toast = $("#toastNotification");
    const popup = $("#educationPopup");
    const popupImage = $("#popupImage");
    const popupPdf = $("#popupPdf");
    const popupPdfOpen = $("#popupPdfOpen");
    const popupImageFallback = $("#popupImageFallback");
    const popupFallbackTitle = $("#popupFallbackTitle");
    const popupFallbackText = $("#popupFallbackText");
    const popupTitle = $("#popupTitle");
    const popupDescription = $("#popupDescription");
    const popupTags = $("#popupTags");
    const closePopupButton = $("#closeEducation");
    const copyEmailButton = $("#copyEmail");
    const currentYear = $("#currentYear");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const projectCards = $$(".project-card");
    const filterButtons = $$(".filter-btn");
    const navLinks = $$('#navMenu a[href^="#"]');
    const pageSections = $$("section[id]");
    const projectData = Array.isArray(window.PORTFOLIO_PROJECTS)
        ? window.PORTFOLIO_PROJECTS
        : [];

    let toastTimer = 0;
    let navigationFrame = 0;
    let navigationTargetId = null;
    let navigationTimer = 0;
    let previousFocus = null;
    let activeProjectFilter = "all";
    let activeProjectSearch = "";
    let activePopupData = null;
    let popupPreviewRequest = 0;

    /* -------------------- V11 CINEMATIC PIXEL PORTRAIT LOADER -------------------- */
    const loader = $("#loader");
    const loaderCanvas = $("#loaderPortrait");
    const loaderFallback = $("#loaderPortraitFallback");
    const loaderPercent = $("#loaderPercent");
    const loaderProgress = $("#loaderProgress");
    const loaderStatus = $("#loaderStatus");
    const loaderPhase = $("#loaderPhase");
    const loaderStatusCode = $("#loaderStatusCode");
    let loaderHidden = false;
    let loaderHideTimer = 0;
    let loaderAnimationFrame = 0;
    let loaderAnimationDone = false;
    let loaderImageReady = false;
    let loaderAnimationEndAt = 0;
    let loaderGlassFrame = 0;
    let loaderExitTimer = 0;
    const introInert = [];
    const loaderStartedAt = performance.now();
    const minimumLoaderDuration = 3300;

    const clamp01 = (value) => Math.max(0, Math.min(1, value));
    const easeOutQuint = (value) => 1 - Math.pow(1 - value, 5);

    function setLoaderProgress(percent, status, phase, code) {
        const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
        if (loaderPercent) loaderPercent.textContent = `${String(safePercent).padStart(2, "0")}%`;
        if (loaderProgress) loaderProgress.style.width = `${safePercent}%`;
        if (loaderStatus && status) loaderStatus.textContent = status;
        if (loaderPhase && phase) loaderPhase.innerHTML = phase;
        if (loaderStatusCode && code) loaderStatusCode.textContent = code;
    }

    function stopLoaderAnimation() {
        if (loaderAnimationFrame) {
            window.cancelAnimationFrame(loaderAnimationFrame);
            loaderAnimationFrame = 0;
        }
    }

    function showLoaderFallback() {
        if (loaderHidden || loaderImageReady) return;
        stopLoaderAnimation();
        loaderAnimationDone = true;
        loaderImageReady = true;
        if (loaderCanvas) loaderCanvas.hidden = true;
        if (loaderFallback) loaderFallback.hidden = false;
        setLoaderProgress(100, "Ruang digital Marcellino siap dibuka.", "SYSTEM READY <b>04 / 04</b>", "IDENTITY SYSTEM READY");
        hideLoader(false);
    }

    function renderPixelPortrait(image) {
        if (!loaderCanvas || !image || !image.naturalWidth) {
            showLoaderFallback();
            return;
        }

        const logicalSize = 360;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
        loaderCanvas.width = Math.round(logicalSize * pixelRatio);
        loaderCanvas.height = Math.round(logicalSize * pixelRatio);
        const context = loaderCanvas.getContext("2d", { alpha: true });
        if (!context) {
            showLoaderFallback();
            return;
        }
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const sampleCanvas = document.createElement("canvas");
        sampleCanvas.width = logicalSize;
        sampleCanvas.height = logicalSize;
        const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
        if (!sampleContext) {
            showLoaderFallback();
            return;
        }

        // Match the round crop used by the portrait area, retaining the supplied source image.
        const sourceSide = Math.min(image.naturalWidth, image.naturalHeight);
        const sourceX = (image.naturalWidth - sourceSide) / 2;
        const sourceY = (image.naturalHeight - sourceSide) / 2;
        sampleContext.drawImage(image, sourceX, sourceY, sourceSide, sourceSide, 0, 0, logicalSize, logicalSize);

        let pixels;
        try {
            pixels = sampleContext.getImageData(0, 0, logicalSize, logicalSize).data;
        } catch (_error) {
            showLoaderFallback();
            return;
        }

        const center = logicalSize / 2;
        const portraitRadius = 148;
        const particles = [];
        const step = 4.7;
        const paletteA = [157, 133, 255];
        const paletteB = [75, 223, 241];
        const paletteC = [231, 239, 255];

        for (let y = 10; y < logicalSize - 10; y += step) {
            for (let x = 10; x < logicalSize - 10; x += step) {
                const dx = x - center;
                const dy = y - center;
                const distance = Math.sqrt((dx * dx) + (dy * dy));
                if (distance > portraitRadius) continue;

                const index = (Math.floor(y) * logicalSize + Math.floor(x)) * 4;
                const red = pixels[index];
                const green = pixels[index + 1];
                const blue = pixels[index + 2];
                const alpha = pixels[index + 3] / 255;
                if (alpha < .10) continue;

                const luminance = (red * .2126) + (green * .7152) + (blue * .0722);
                const seedRaw = Math.sin((x + 11) * 127.1 + (y + 17) * 311.7) * 43758.5453;
                const seed = seedRaw - Math.floor(seedRaw);
                const blend = clamp01((x / logicalSize) * .72 + (1 - y / logicalSize) * .28);
                const accent = paletteA.map((value, i) => value * (1 - blend) + paletteB[i] * blend);
                const imageColor = [red, green, blue];
                const accentMix = .16 + (seed * .18);
                const color = imageColor.map((value, i) => Math.round(value * (1 - accentMix) + accent[i] * accentMix));
                const highlight = luminance > 175 || seed > .94;
                const finalColor = highlight ? color.map((value, i) => Math.round(value * .72 + paletteC[i] * .28)) : color;

                const angle = Math.atan2(dy, dx);
                // Each dot starts outside the portrait and spirals inward to its final photo position.
                const spiralOffset = .82 + (seed - .5) * 1.18;
                const startAngle = angle + spiralOffset;
                const startRadius = 174 + seed * 74;
                const startX = center + Math.cos(startAngle) * startRadius;
                const startY = center + Math.sin(startAngle) * startRadius;

                particles.push({
                    x, y, startX, startY,
                    delay: seed * .24,
                    phase: seed * Math.PI * 2,
                    radius: .72 + (luminance / 255) * 1.25 + seed * .28,
                    opacity: (.55 + (luminance / 255) * .42) * alpha,
                    color: finalColor,
                    streak: seed > .90,
                    glow: seed > .965
                });
            }
        }

        if (!particles.length) {
            showLoaderFallback();
            return;
        }

        const orbitParticles = Array.from({ length: 54 }, (_, index) => ({
            angle: (Math.PI * 2 * index) / 54,
            radius: 157 + ((index % 4) * 4),
            size: index % 7 === 0 ? 1.9 : .9 + ((index % 3) * .35),
            speed: index % 2 === 0 ? 1 : -1,
            alpha: .28 + ((index % 5) * .12)
        }));

        loaderImageReady = true;
        const animationDuration = 2450;
        const animationStart = performance.now();
        
        loaderAnimationEndAt = animationStart + animationDuration + 520;
        loaderAnimationDone = false;
        let lastPercent = -1;
        let lastStatus = "";
        const trailGradient = context.createLinearGradient(0, 0, logicalSize, logicalSize);
        trailGradient.addColorStop(0, "rgba(159, 132, 255, .68)");
        trailGradient.addColorStop(1, "rgba(76, 229, 241, .68)");

        function drawFrame(now) {
            if (loaderHidden || !loader || loader.classList.contains("is-hidden")) {
                stopLoaderAnimation();
                return;
            }

            const elapsed = now - animationStart;
            const rawProgress = clamp01(elapsed / animationDuration);
            const time = now * (reduceMotion ? .00055 : .001);
            context.clearRect(0, 0, logicalSize, logicalSize);

            // Atmospheric halo behind the particle portrait.
            const halo = context.createRadialGradient(center, center, 10, center, center, 178);
            halo.addColorStop(0, `rgba(104, 111, 255, ${.095 + Math.sin(time * 2) * .018})`);
            halo.addColorStop(.62, "rgba(54, 190, 226, .045)");
            halo.addColorStop(1, "rgba(54, 190, 226, 0)");
            context.fillStyle = halo;
            context.fillRect(0, 0, logicalSize, logicalSize);

            // Light orbit arcs and small comet points continue to move after the photo is formed.
            context.save();
            context.globalCompositeOperation = "lighter";
            orbitParticles.forEach((particle) => {
                const angle = particle.angle + time * particle.speed * (reduceMotion ? .42 : .92);
                const x = center + Math.cos(angle) * particle.radius;
                const y = center + Math.sin(angle) * particle.radius;
                const tailX = center + Math.cos(angle - particle.speed * .12) * (particle.radius - 9);
                const tailY = center + Math.sin(angle - particle.speed * .12) * (particle.radius - 9);
                context.beginPath();
                context.moveTo(tailX, tailY);
                context.lineTo(x, y);
                context.strokeStyle = `rgba(99, 221, 245, ${particle.alpha * .20})`;
                context.lineWidth = particle.size * .85;
                context.stroke();
                context.beginPath();
                context.arc(x, y, particle.size, 0, Math.PI * 2);
                context.fillStyle = `rgba(166, 229, 255, ${particle.alpha * (.65 + .35 * Math.sin(time * 3 + particle.angle))})`;
                context.shadowBlur = 7;
                context.shadowColor = "rgba(75, 221, 245, .9)";
                context.fill();
            });
            context.restore();

            // Spiral reconstruction: the scattered pixels gather into the actual profile image.
            context.save();
            context.globalCompositeOperation = "lighter";
            const streakStride = 13;
            particles.forEach((particle, index) => {
                const localProgress = clamp01((rawProgress - particle.delay) / (1 - particle.delay));
                const eased = easeOutQuint(localProgress);
                const gather = 1 - eased;
                const swirl = gather * (reduceMotion ? .045 : .105);
                const angle = particle.phase + time * .25;
                const offsetX = Math.cos(angle) * 5.5 * gather;
                const offsetY = Math.sin(angle) * 5.5 * gather;
                const x = particle.startX + (particle.x - particle.startX) * eased + offsetX * swirl;
                const y = particle.startY + (particle.y - particle.startY) * eased + offsetY * swirl;
                const idle = localProgress >= 1 ? 1 : 0;
                const twinkle = idle ? .88 + .12 * Math.sin(time * 2.7 + particle.phase) : .78 + .22 * Math.sin(time * 4 + particle.phase);
                const radius = particle.radius * (.75 + .25 * twinkle);
                const opacity = particle.opacity * Math.min(1, localProgress * 1.8) * (.86 + .14 * twinkle);

                // Draw a limited number of luminous trails during the assembling phase.
                if (particle.streak && localProgress < .88 && localProgress > .06 && index % streakStride === 0) {
                    context.beginPath();
                    context.moveTo(particle.startX, particle.startY);
                    context.lineTo(x, y);
                    context.strokeStyle = trailGradient;
                    context.globalAlpha = .13 * gather;
                    context.lineWidth = .65;
                    context.stroke();
                    context.globalAlpha = 1;
                }

                context.beginPath();
                context.fillStyle = `rgba(${particle.color[0]}, ${particle.color[1]}, ${particle.color[2]}, ${opacity})`;
                context.shadowBlur = particle.glow ? (localProgress > .84 ? 2.2 : 5 * gather) : 0;
                if (particle.glow) context.shadowColor = "rgba(93, 221, 245, .78)";
                context.arc(x, y, radius, 0, Math.PI * 2);
                context.fill();
            });
            context.restore();

            const percent = Math.min(99, Math.round(rawProgress * 100));
            if (percent !== lastPercent) {
                lastPercent = percent;
                const phase = percent < 28 ? "01 / 04" : percent < 57 ? "02 / 04" : percent < 86 ? "03 / 04" : "04 / 04";
                const phaseLabels = {
                    "01 / 04": ["Memindai identitas visual...", "SCANNING PROFILE DATA"],
                    "02 / 04": ["Mengumpulkan titik-titik cahaya...", "GATHERING PIXEL PARTICLES"],
                    "03 / 04": ["Menyusun foto dari partikel digital...", "RECONSTRUCTING PORTRAIT"],
                    "04 / 04": ["Menulis tanda tangan digital...", "SIGNATURE SEQUENCE"]
                };
                const messages = phaseLabels[phase];
                setLoaderProgress(percent, messages[0], `BOOT SEQUENCE <b>${phase}</b>`, messages[1]);
            }

            if (rawProgress < 1 || now < loaderAnimationEndAt) {
                loaderAnimationFrame = window.requestAnimationFrame(drawFrame);
            } else {
                if (!loaderAnimationDone) {
                    loaderAnimationDone = true;
                    setLoaderProgress(100, "Selamat datang di portofolio saya.", "SYSTEM READY <b>04 / 04</b>", "IDENTITY SYSTEM ONLINE");
                }
                // Keep the fully assembled frame for the glass transition.
                loaderAnimationFrame = 0;
                hideLoader(false);
            }
        }

        loaderAnimationFrame = window.requestAnimationFrame(drawFrame);
        hideLoader(false);
    }

    function initPixelPortrait() {
        if (!loaderCanvas) { showLoaderFallback(); return; }
        const portrait = new Image();
        let portraitRendered = false;
        portrait.decoding = "async";
        const handlePortraitReady = () => {
            if (portraitRendered || loaderHidden || loaderImageReady) return;
            portraitRendered = true;
            try { renderPixelPortrait(portrait); } catch (_) { showLoaderFallback(); }
        };
        portrait.onload = handlePortraitReady;
        portrait.onerror = showLoaderFallback;
        portrait.src = $(".hero-photo img")?.getAttribute("src") || "foto/foto home.jpeg";
        if (portrait.complete && portrait.naturalWidth > 0) handlePortraitReady();
    }

    function finishIntro() {
        loaderHidden = true;
        clearTimeout(loaderHideTimer);
        clearTimeout(loaderExitTimer);
        stopLoaderAnimation();
        cancelAnimationFrame(loaderGlassFrame);
        if (loader) {
            if (loader.contains(document.activeElement)) document.activeElement.blur();
            loader.hidden = true;
        }
        document.documentElement.classList.remove("intro-active");
        introInert.forEach(element => { element.inert = false; });
        requestScrollUI();
    }

    // Full-screen irregular triangular glass. Each shard carries a slice of
    // the original portrait and background, then falls away to reveal the page.
    function shatterIntro() {
        const glass = $("#loaderGlass");
        const ctx = glass?.getContext("2d");
        if (!ctx || reduceMotion || document.hidden) { finishIntro(); return; }
        const w = loader.clientWidth, h = loader.clientHeight;
        if (!w || !h) { finishIntro(); return; }
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        glass.width = Math.ceil(w * dpr); glass.height = Math.ceil(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const portraitRect = loaderCanvas.getBoundingClientRect();
        const bounds = loader.getBoundingClientRect();
        const cx = portraitRect.left - bounds.left + portraitRect.width / 2 || w / 2;
        const cy = portraitRect.top - bounds.top + portraitRect.height / 2 || h / 2;
        const random = (a, b) => a + Math.random() * (b - a);
        const rays = Array.from({length: 18}, (_, i) => (i + random(-.32,.32)) * Math.PI * 2 / 18);
        // Project each spoke to the rectangle; include corner spokes so there are no holes before impact.
        rays.push(...[[0,0],[w,0],[w,h],[0,h]].map(([x,y]) => Math.atan2(y-cy,x-cx)));
        const angles = rays.map(a => (a + Math.PI * 2) % (Math.PI * 2)).sort((a,b)=>a-b);
        const edge = angles.map(a => {
            const dx = Math.cos(a), dy = Math.sin(a);
            const t = Math.min(dx > 0 ? (w-cx)/dx : dx < 0 ? -cx/dx : Infinity, dy > 0 ? (h-cy)/dy : dy < 0 ? -cy/dy : Infinity);
            return [cx+dx*t,cy+dy*t];
        });
        const rings = [edge.map(([x,y]) => {const t=random(.20,.34);return [cx+(x-cx)*t,cy+(y-cy)*t];}), edge.map(([x,y]) => {const t=random(.58,.76);return [cx+(x-cx)*t,cy+(y-cy)*t];}), edge];
        const pieces = [];
        function add(points) {
            const x=points.reduce((a,p)=>a+p[0],0)/points.length, y=points.reduce((a,p)=>a+p[1],0)/points.length;
            pieces.push({points,x,y,vx:(x-cx)*random(.35,.85)+random(-55,55),vy:(y-cy)*random(.18,.55)+random(-60,25),spin:random(-.85,.85),shade:random(.05,.20)});
        }
        angles.forEach((_,i)=>{
            const j=(i+1)%angles.length;
            add([[cx,cy],rings[0][i],rings[0][j]]);
            for(let r=0;r<2;r++) {
                add([rings[r][i],rings[r+1][i],rings[r+1][j]]);
                add([rings[r][i],rings[r+1][j],rings[r][j]]);
            }
        });
        function path(points) {ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();}
        // Paint the loader face once, then reuse it for every clipped shard.
        const face=document.createElement("canvas");face.width=glass.width;face.height=glass.height;
        const fc=face.getContext("2d");fc.scale(dpr,dpr);
        const gradient=fc.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.78);
        gradient.addColorStop(0,"#202844");gradient.addColorStop(.45,"#10182e");gradient.addColorStop(1,"#060a16");
        fc.fillStyle=gradient;fc.fillRect(0,0,w,h);
        if (!loaderCanvas.hidden) fc.drawImage(loaderCanvas,portraitRect.left-bounds.left,portraitRect.top-bounds.top,portraitRect.width,portraitRect.height);
        else {fc.fillStyle="#b9acff";fc.font="bold 42px sans-serif";fc.textAlign="center";fc.fillText("MSY",cx,cy+14);}
        const sign=$("#loaderSignatureImage"), signRect=sign?.getBoundingClientRect();
        if (sign && !sign.hidden && sign.naturalWidth) fc.drawImage(sign,signRect.left-bounds.left,signRect.top-bounds.top,signRect.width,signRect.height);
        else {const r=$("#loaderSignatureFallback").getBoundingClientRect();fc.fillStyle="#eeeaff";fc.textAlign="center";fc.font=`italic ${Math.max(24,r.height*.53)}px Caveat, cursive`;fc.fillText("Marcellino",r.left+r.width/2-bounds.left,r.top+r.height*.65-bounds.top);}
        const identity=$(".loader-identity h1"); const ir=identity.getBoundingClientRect();
        fc.font=`bold ${parseFloat(getComputedStyle(identity).fontSize)}px sans-serif`;fc.textAlign="center";fc.fillStyle="#e4e8ff";fc.fillText(identity.textContent.trim(),ir.left+ir.width/2-bounds.left,ir.top+ir.height*.75-bounds.top);
        glass.hidden=false;
        loader.classList.add("is-cracking");
        const start=performance.now(), crackMs=220, flightMs=850;
        function draw(now) {
            try {
                const elapsed=now-start;
                ctx.clearRect(0,0,w,h);
                if (elapsed < crackMs) {
                    ctx.lineWidth=.9;ctx.strokeStyle=`rgba(194,235,255,${Math.min(.9,elapsed/100)})`;
                    ctx.shadowColor="#72d8ff";ctx.shadowBlur=6;
                    pieces.forEach(p=>{path(p.points);ctx.stroke();});ctx.shadowBlur=0;
                } else {
                    loader.classList.add("is-shattering");
                    const t=clamp01((elapsed-crackMs)/flightMs);
                    pieces.forEach(p=>{
                        ctx.save();ctx.globalAlpha=1-Math.pow(t,2.4);
                        ctx.translate(p.x+p.vx*t,p.y+p.vy*t+h*.85*t*t);
                        ctx.rotate(p.spin*t);ctx.scale(1-t*.14,1-t*.14);ctx.translate(-p.x,-p.y);
                        path(p.points);ctx.clip();ctx.drawImage(face,0,0,w,h);
                        ctx.fillStyle=`rgba(142,201,255,${p.shade})`;ctx.fillRect(0,0,w,h);
                        ctx.lineWidth=1.7;ctx.strokeStyle="rgba(194,235,255,.82)";ctx.stroke();ctx.restore();
                    });
                    if(t>=1) {finishIntro();return;}
                }
                loaderGlassFrame=requestAnimationFrame(draw);
            } catch (_) {finishIntro();}
        }
        loaderGlassFrame=requestAnimationFrame(draw);
        loaderExitTimer=setTimeout(finishIntro,crackMs+flightMs+350);
    }

    function hideLoader(force = false) {
        if (!loader || loaderHidden || loader.classList.contains("is-cracking")) return;
        clearTimeout(loaderHideTimer);
        if (!force && (!loaderImageReady || !loaderAnimationDone)) return;
        const wait = force ? 0 : Math.max(0, minimumLoaderDuration - (performance.now() - loaderStartedAt));
        loaderHideTimer = setTimeout(() => {
            if (loaderHidden) return;
            stopLoaderAnimation();
            setLoaderProgress(100,"Selamat datang di portofolio saya.","SYSTEM READY <b>04 / 04</b>","IDENTITY SYSTEM ONLINE");
            try { shatterIntro(); } catch (_) { finishIntro(); }
        },wait);
    }

    if (loader && !reduceMotion && !window.location.hash) {
        loader.hidden = false;
        document.documentElement.classList.add("intro-active");
        // Prevent keyboard and touch access to the page while it is covered.
        Array.from(body.children).forEach(element => {
            if (element !== loader && !element.inert && !["SCRIPT","STYLE","NOSCRIPT"].includes(element.tagName)) {
                element.inert = true; introInert.push(element);
            }
        });
        $("#skipIntro")?.addEventListener("click", finishIntro);
        document.addEventListener("keydown",event=>{if(!loaderHidden && event.key==="Escape") finishIntro();});
        const sign = $("#loaderSignatureImage");
        if (sign) {
            sign.onload = () => { if(!loaderHidden && !loader.classList.contains("is-cracking")) {sign.hidden=false;$("#loaderSignatureFallback").hidden=true;} };
            sign.src = "foto/tanda-tangan.png";
        }
        try { initPixelPortrait(); } catch (_) { showLoaderFallback(); }
        // A stalled image or a throttled animation cannot keep the page locked.
        setTimeout(()=>{if (!loaderHidden && !loaderImageReady) showLoaderFallback();},1900);
        setTimeout(()=>{if (!loaderHidden) finishIntro();},6500);
        document.addEventListener("visibilitychange",()=>{if(document.hidden && !loaderHidden) finishIntro();});
    } else { loaderHidden = true; }

    /* -------------------- TOAST -------------------- */
    function showToast(message) {
        if (!toast) {
            console.info(message);
            return;
        }
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.classList.add("show");
        toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
    }

    /* -------------------- THEME -------------------- */
    function readSavedTheme() {
        try {
            const value = localStorage.getItem("theme");
            return value === "light" || value === "dark" ? value : "dark";
        } catch (_error) {
            return "dark";
        }
    }

    function applyTheme(theme) {
        const nextTheme = theme === "light" ? "light" : "dark";
        const isDark = nextTheme === "dark";
        body.classList.toggle("dark", isDark);
        if (themeButton) {
            themeButton.innerHTML = isDark
                ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
                : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
            themeButton.setAttribute("aria-label", isDark ? "Gunakan tema terang" : "Gunakan tema gelap");
            themeButton.setAttribute("title", isDark ? "Gunakan tema terang" : "Gunakan tema gelap");
        }
        try {
            localStorage.setItem("theme", nextTheme);
        } catch (_error) {
            // Theme switching still works for this page when storage is blocked.
        }
        const themeMeta = $('meta[name="theme-color"]');
        if (themeMeta) themeMeta.content = isDark ? "#080E1C" : "#F5F7FB";
    }

    applyTheme(readSavedTheme());
    themeButton?.addEventListener("click", () => {
        applyTheme(body.classList.contains("dark") ? "light" : "dark");
    });

    /* -------------------- MOBILE NAVIGATION -------------------- */
    function closeMobileMenu() {
        if (!navMenu || !menuButton) return;
        navMenu.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Buka menu");
        const icon = $("i", menuButton);
        if (icon) icon.className = "fa-solid fa-bars";
    }

    menuButton?.addEventListener("click", () => {
        if (!navMenu) return;
        const opened = navMenu.classList.toggle("active");
        menuButton.setAttribute("aria-expanded", String(opened));
        menuButton.setAttribute("aria-label", opened ? "Tutup menu" : "Buka menu");
        const icon = $("i", menuButton);
        if (icon) icon.className = opened ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    document.addEventListener("click", event => {
        if (!navMenu || !menuButton || !navMenu.classList.contains("active")) return;
        const target = event.target;
        if (!(target instanceof Node)) return;
        if (!navMenu.contains(target) && !menuButton.contains(target)) closeMobileMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) closeMobileMenu();
    }, { passive: true });

    /* -------------------- THROTTLED SCROLL UI -------------------- */
    function setActiveNav(sectionId) {
        navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${sectionId}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }

    function updateScrollUI() {
        navigationFrame = 0;
        const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const percentage = maxScroll > 0 ? Math.min(100, Math.max(0, scrollY / maxScroll * 100)) : 0;

        if (progressBar) progressBar.style.width = `${percentage}%`;
        if (header) header.classList.toggle("scrolled", scrollY > 24);
        if (topButton) topButton.style.display = scrollY > 520 ? "inline-flex" : "none";

        if (pageSections.length) {
            const marker = (header?.getBoundingClientRect().height || 0) + 110;
            let current = pageSections[0];
            for (const section of pageSections) {
                if (section.getBoundingClientRect().top <= marker) current = section;
            }
            if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4) {
                current = pageSections[pageSections.length - 1];
            }
            const lockedTarget = navigationTargetId ? document.getElementById(navigationTargetId) : null;
            if (lockedTarget) {
                const targetTop = lockedTarget.getBoundingClientRect().top;
                const desiredTop = (header?.getBoundingClientRect().height || 0) + 6;
                setActiveNav(navigationTargetId);
                pageSections.forEach(section => section.classList.toggle("section-active", section === lockedTarget));
                if (Math.abs(targetTop - desiredTop) <= 28) clearNavigationLock();
            } else {
                setActiveNav(current.id);
                pageSections.forEach(section => section.classList.toggle("section-active", section === current));
            }
        }
    }

    function requestScrollUI() {
        if (navigationFrame) return;
        navigationFrame = window.requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener("scroll", requestScrollUI, { passive: true });
    window.addEventListener("resize", requestScrollUI, { passive: true });
    window.addEventListener("load", requestScrollUI, { once: true });

    function clearNavigationLock() {
        navigationTargetId = null;
        if (navigationTimer) window.clearTimeout(navigationTimer);
        navigationTimer = 0;
    }

    function scrollToSection(id) {
        const target = document.getElementById(id);
        if (!target) return false;
        closeMobileMenu();
        const offset = header?.getBoundingClientRect().height || 0;
        const top = window.scrollY + target.getBoundingClientRect().top - offset - 6;
        clearNavigationLock();
        navigationTargetId = id;
        setActiveNav(id);
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
        if (reduceMotion) {
            clearNavigationLock();
            requestScrollUI();
        } else {
            // Fallback for browsers that do not fire scrollend consistently.
            navigationTimer = window.setTimeout(() => {
                clearNavigationLock();
                requestScrollUI();
            }, 1900);
        }
        return true;
    }

    $$('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
            const href = link.getAttribute("href");
            if (!href || href === "#") {
                event.preventDefault();
                return;
            }
            const targetId = href.slice(1);
            if (!document.getElementById(targetId)) return;
            event.preventDefault();
            try { if (window.location.hash !== href) history.pushState(null, "", href); } catch (_) { /* scrolling still works */ }
            scrollToSection(targetId);
        });
    });

    topButton?.addEventListener("click", () => {
        clearNavigationLock();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        try { if (window.location.hash !== "#home") history.pushState(null, "", "#home"); } catch (_) { /* scrolling still works */ }
        setActiveNav("home");
    });

    /* -------------------- HERO ROLE LABEL -------------------- */
    // A stable role label avoids an always-running timer and keeps the page responsive.
    const typingElement = $("#typing");
    if (typingElement) typingElement.textContent = "Frontend Developer";

    /* -------------------- PROJECT SEARCH + FILTER -------------------- */
    function normalizeText(value) {
        return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }

    function filterProjects() {
        let visibleCount = 0;
        projectCards.forEach((card, position) => {
            const button = $(".project-btn", card);
            const slug = button?.dataset.projectSlug || "";
            const dataIndex = Number(button?.dataset.index ?? card.dataset.index ?? position);
            const data = projectData.find(project => project.slug === slug) || projectData.find(project => Number(project.index) === dataIndex);
            const category = card.dataset.category || data?.category || "all";
            const title = $("h3", card)?.textContent || "";
            const description = $("p", card)?.textContent || "";
            const tags = Array.isArray(data?.tags) ? data.tags.join(" ") : "";
            const matchingCategory = activeProjectFilter === "all" || category === activeProjectFilter;
            const matchingText = normalizeText(`${title} ${description} ${tags}`).includes(activeProjectSearch);
            const visible = matchingCategory && matchingText;
            card.hidden = !visible;
            if (visible) visibleCount += 1;
        });
        if (projectEmpty) projectEmpty.hidden = visibleCount !== 0;
        if (projectGrid) projectGrid.classList.toggle("project-grid-empty", visibleCount === 0);
    }

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeProjectFilter = button.dataset.filter || "all";
            filterButtons.forEach(item => {
                const active = item === button;
                item.classList.toggle("active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            filterProjects();
        });
    });

    projectSearch?.addEventListener("input", () => {
        activeProjectSearch = normalizeText(projectSearch.value);
        filterProjects();
    });

    /* Route project cards to their live website when configured. Otherwise use the local detail page. */
    function resolveProjectUrl(project) {
        return window.resolvePortfolioProjectUrl?.(project) || "";
    }

    projectCards.forEach((card, position) => {
        const detailLink = $(".project-btn", card);
        if (!detailLink) return;
        const slug = detailLink.dataset.projectSlug || "";
        const index = Number(detailLink.dataset.index ?? card.dataset.index ?? position);
        const project = projectData.find(item => item.slug === slug) || projectData.find(item => Number(item.index) === index);
        if (!project) {
            detailLink.href = `project-detail.html?project=${encodeURIComponent(slug)}`;
            return;
        }

        const liveUrl = resolveProjectUrl(project);
        const isBmi = project.slug === "bmi-health-tracker";
        if (liveUrl && !isBmi) {
            detailLink.href = liveUrl;
            detailLink.removeAttribute("data-local-detail");
            try {
                const parsed = new URL(liveUrl, window.location.href);
                const external = parsed.origin !== window.location.origin;
                if (external) {
                    detailLink.target = "_blank";
                    detailLink.rel = "noopener noreferrer";
                } else {
                    detailLink.removeAttribute("target");
                }
            } catch (_error) {
                detailLink.removeAttribute("target");
            }
            detailLink.setAttribute("aria-label", `Buka website ${project.title}`);
            detailLink.replaceChildren(Object.assign(document.createElement("i"), { className: "fa-solid fa-arrow-up-right-from-square" }), document.createTextNode(" Buka Website"));
        } else {
            detailLink.href = `project-detail.html?project=${encodeURIComponent(project.slug)}`;
            detailLink.dataset.localDetail = "true";
            detailLink.removeAttribute("target");
            detailLink.setAttribute("aria-label", isBmi ? "Lihat detail dan barcode BMI Health Tracker" : `Lihat detail ${project.title}`);
        }

        card.addEventListener("click", event => {
            if (event.target instanceof Element && event.target.closest("a, button, input, label")) return;
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || window.getSelection()?.toString()) return;
            detailLink.click();
        });
    });
    filterProjects();

    /* -------------------- SHARED DETAIL POPUP -------------------- */
    function setPopupFallback(data, message) {
        if (popupImage) {
            popupImage.hidden = true;
            popupImage.onload = null;
            popupImage.onerror = null;
            popupImage.removeAttribute("src");
            popupImage.removeAttribute("role");
            popupImage.removeAttribute("tabindex");
        }
        if (popupPdf) {
            popupPdf.hidden = true;
            popupPdf.removeAttribute("src");
        }
        if (popupPdfOpen) {
            popupPdfOpen.hidden = true;
            popupPdfOpen.removeAttribute("href");
        }
        if (popupImageFallback) popupImageFallback.hidden = false;
        if (popupFallbackTitle) popupFallbackTitle.textContent = data.fallbackTitle || "Pratinjau dokumen belum tersedia";
        if (popupFallbackText) popupFallbackText.textContent = message || data.fallbackText || "File gambar atau PDF belum ditemukan. Periksa nama file dan folder sertifikat/.";
    }

    function setPopupOpenLink(url, label, iconClass) {
        if (!popupPdfOpen) return;
        popupPdfOpen.href = encodeURI(url);
        popupPdfOpen.hidden = false;
        popupPdfOpen.target = "_blank";
        popupPdfOpen.rel = "noopener noreferrer";
        popupPdfOpen.innerHTML = `<i class="fa-solid ${iconClass}" aria-hidden="true"></i> ${label}`;
    }

    function preloadCertificateImage(url) {
        return new Promise(resolve => {
            const probe = new Image();
            let finished = false;
            const timer = setTimeout(() => done(false), 5000);
            const done = ok => {
                if (finished) return;
                finished = true;
                clearTimeout(timer);
                probe.onload = null;
                probe.onerror = null;
                resolve(ok);
            };
            probe.onload = () => done(probe.naturalWidth > 0);
            probe.onerror = () => done(false);
            probe.src = encodeURI(url);
            if (probe.complete) done(probe.naturalWidth > 0);
        });
    }

    async function certificateDocumentExists(url) {
        if (location.protocol === "file:") return false;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);
        try {
            const response = await fetch(encodeURI(url), { method: "HEAD", signal: controller.signal });
            const type = response.headers.get("content-type") || "";
            if (response.ok && /application\/pdf/i.test(type)) return true;
            if (!response.ok && ![405, 501].includes(response.status)) return false;
            if (response.ok && /text\/html/i.test(type)) return false;
            const range = await fetch(encodeURI(url), { headers: { Range: "bytes=0-4" }, signal: controller.signal });
            if (!range.ok) return false;
            const reader = range.body?.getReader();
            if (!reader) return false;
            let signature = "";
            try {
                while (signature.length < 5) {
                    const chunk = await reader.read();
                    if (chunk.done) break;
                    signature += new TextDecoder().decode(chunk.value.slice(0, 5 - signature.length));
                }
            } finally { await reader.cancel().catch(() => {}); }
            return signature === "%PDF-";
        } catch (_) { return false; }
        finally { clearTimeout(timeout); }
    }

    async function loadPopupPreview(data, requestId) {
        // IMPORTANT: image variants with the exact same filename stem are checked
        // before the PDF. This supports a folder containing matching .png files,
        // even when each record's document field still ends in .pdf.
        const imageCandidates = certificateImageCandidates(data);
        for (const imagePath of imageCandidates) {
            const loaded = await preloadCertificateImage(imagePath);
            if (requestId !== popupPreviewRequest || activePopupData !== data) return;
            if (!loaded) continue;

            if (popupImage) {
                popupImage.onload = null;
                popupImage.onerror = null;
                popupImage.src = encodeURI(imagePath);
                popupImage.alt = `${data.title || "Sertifikat"} — gambar pratinjau`;
                popupImage.title = "Klik gambar untuk memperbesar";
                popupImage.setAttribute("role", "button");
                popupImage.setAttribute("tabindex", "0");
                popupImage.hidden = false;
            }
            if (popupPdf) {
                popupPdf.hidden = true;
                popupPdf.removeAttribute("src");
            }
            if (popupImageFallback) popupImageFallback.hidden = true;
            setPopupOpenLink(imagePath, "Buka gambar asli", "fa-up-right-from-square");
            return;
        }

        // No matching image was found: display the matching PDF itself instead.
        const documentCandidates = uniquePaths([
            data.document,
            data.document ? data.document.replace(/^sertifikat\//i, "") : ""
        ]);
        if (location.protocol === "file:" && data.document) {
            setPopupFallback(data, "Pratinjau PDF membutuhkan Live Server atau hosting. Kamu tetap bisa mencoba membuka file asli.");
            setPopupOpenLink(data.document, "Buka PDF asli", "fa-file-pdf");
            return;
        }
        for (const documentPath of documentCandidates) {
            if (!documentPath) continue;
            const exists = await certificateDocumentExists(documentPath);
            if (requestId !== popupPreviewRequest || activePopupData !== data) return;
            if (!exists) continue;

            if (popupImage) {
                popupImage.hidden = true;
                popupImage.removeAttribute("src");
                popupImage.removeAttribute("role");
                popupImage.removeAttribute("tabindex");
            }
            if (popupImageFallback) popupImageFallback.hidden = true;
            if (popupPdf) {
                popupPdf.title = `${data.title || "Sertifikat"} — pratinjau PDF`;
                popupPdf.src = `${encodeURI(documentPath)}#toolbar=0&navpanes=0&view=Fit`;
                popupPdf.hidden = false;
            }
            setPopupOpenLink(documentPath, "Buka PDF di tab baru", "fa-file-pdf");
            return;
        }

        if (requestId !== popupPreviewRequest || activePopupData !== data) return;
        if (!data.document) { setPopupFallback(data); return; }
        const expectedImage = imageCandidates.length ? imageCandidates.join(", ") : "PNG/JPG dengan nama yang sama";
        const expectedPdf = data.document || "PDF belum ditentukan";
        setPopupFallback(
            data,
            `Gambar tidak ditemukan (${expectedImage}) dan PDF tidak ditemukan (${expectedPdf}). Pastikan file berada di folder sertifikat/ dengan ejaan nama yang sama persis.`
        );
    }

    function openPopup(data) {
        if (!popup || !data) return;
        previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        activePopupData = data;
        const requestId = ++popupPreviewRequest;

        if (popupTitle) popupTitle.textContent = data.title || "Detail";
        if (popupDescription) popupDescription.textContent = data.description || "Belum ada deskripsi.";
        if (popupTags) {
            popupTags.replaceChildren();
            (Array.isArray(data.tags) ? data.tags : []).forEach(label => {
                const tag = document.createElement("span");
                tag.className = "popup-tag";
                tag.textContent = String(label);
                popupTags.appendChild(tag);
            });
        }

        if (popupImage) {
            popupImage.hidden = true;
            popupImage.onload = null;
            popupImage.onerror = null;
            popupImage.removeAttribute("src");
            popupImage.removeAttribute("role");
            popupImage.removeAttribute("tabindex");
        }
        if (popupPdf) {
            popupPdf.hidden = true;
            popupPdf.removeAttribute("src");
        }
        if (popupPdfOpen) {
            popupPdfOpen.hidden = true;
            popupPdfOpen.removeAttribute("href");
        }
        if (popupImageFallback) popupImageFallback.hidden = false;
        if (popupFallbackTitle) popupFallbackTitle.textContent = "Memuat pratinjau...";
        if (popupFallbackText) popupFallbackText.textContent = "Mencari gambar atau dokumen yang tersedia.";

        popup.inert = false;
        popup.classList.add("active");
        $(".popup-content", popup)?.scrollTo(0, 0);
        popup.setAttribute("aria-hidden", "false");
        body.classList.add("popup-open");
        closePopupButton?.focus({ preventScroll: true });

        loadPopupPreview(data, requestId).catch(error => {
            console.warn("Pratinjau sertifikat tidak dapat dimuat:", error);
            if (requestId === popupPreviewRequest && activePopupData === data) {
                setPopupFallback(data, "Pratinjau tidak dapat dimuat. Pastikan nama file benar, file tersedia di folder sertifikat/, dan jalankan website melalui Live Server.");
            }
        });
    }

    /* -------------------- CERTIFICATE FULL-SIZE IMAGE VIEWER -------------------- */
    // Clicking the certificate image now enlarges it in an in-page lightbox.
    // The rest of the popup and the existing page layout remain unchanged.
    const certificateImageViewer = document.createElement("div");
    certificateImageViewer.className = "certificate-image-viewer";
    certificateImageViewer.hidden = true;
    certificateImageViewer.setAttribute("role", "dialog");
    certificateImageViewer.setAttribute("aria-modal", "true");
    certificateImageViewer.setAttribute("aria-label", "Foto sertifikat ukuran besar");
    certificateImageViewer.innerHTML = `
        <div class="certificate-image-viewer-inner">
            <div class="certificate-image-viewer-toolbar">
                <div class="certificate-image-viewer-heading">
                    <strong>PRATINJAU SERTIFIKAT</strong>
                    <span id="certificateImageViewerTitle">Klik tombol + untuk memperbesar</span>
                </div>
                <div class="certificate-image-viewer-controls" aria-label="Kontrol ukuran gambar">
                    <button type="button" data-certificate-zoom="out" aria-label="Perkecil gambar" title="Perkecil">
                        <i class="fa-solid fa-minus" aria-hidden="true"></i>
                    </button>
                    <button type="button" data-certificate-zoom="reset" class="certificate-image-zoom-level" aria-label="Kembalikan ukuran pas layar" title="Ukuran pas layar">100%</button>
                    <button type="button" data-certificate-zoom="in" aria-label="Perbesar gambar" title="Perbesar">
                        <i class="fa-solid fa-plus" aria-hidden="true"></i>
                    </button>
                    <a data-certificate-original target="_blank" rel="noopener noreferrer" aria-label="Buka gambar asli di tab baru" title="Buka gambar asli">
                        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                    <button type="button" data-certificate-viewer-close aria-label="Tutup tampilan gambar" title="Tutup">
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="certificate-image-viewer-stage" tabindex="0" aria-label="Area foto sertifikat; gulir untuk melihat bagian gambar yang diperbesar">
                <img class="certificate-image-viewer-image" alt="Foto sertifikat ukuran besar" draggable="false">
            </div>
            <p class="certificate-image-viewer-hint">Gunakan tombol + / − untuk zoom · Tekan Esc untuk menutup · Klik dua kali pada gambar untuk zoom 2×</p>
        </div>`;
    popup?.appendChild(certificateImageViewer);

    const certificateViewerImage = certificateImageViewer.querySelector(".certificate-image-viewer-image");
    const certificateViewerStage = certificateImageViewer.querySelector(".certificate-image-viewer-stage");
    const certificateViewerTitle = certificateImageViewer.querySelector("#certificateImageViewerTitle");
    const certificateViewerClose = certificateImageViewer.querySelector("[data-certificate-viewer-close]");
    const certificateViewerZoomLabel = certificateImageViewer.querySelector("[data-certificate-zoom=reset]");
    const certificateViewerOriginal = certificateImageViewer.querySelector("[data-certificate-original]");
    let certificateViewerZoom = 1;
    let certificateViewerFitSize = null;
    let certificateViewerReturnFocus = null;

    function updateCertificateViewerZoom() {
        if (!certificateViewerImage?.naturalWidth || !certificateViewerImage?.naturalHeight) return;
        const availableWidth = Math.max(240, Math.min(window.innerWidth - 64, 1600));
        const availableHeight = Math.max(180, window.innerHeight - 158);
        const fitScale = Math.min(availableWidth / certificateViewerImage.naturalWidth, availableHeight / certificateViewerImage.naturalHeight, 1);
        certificateViewerFitSize = {
            width: Math.max(1, certificateViewerImage.naturalWidth * fitScale),
            height: Math.max(1, certificateViewerImage.naturalHeight * fitScale)
        };
        certificateViewerImage.style.width = `${Math.round(certificateViewerFitSize.width * certificateViewerZoom)}px`;
        certificateViewerImage.style.height = `${Math.round(certificateViewerFitSize.height * certificateViewerZoom)}px`;
        certificateViewerZoomLabel.textContent = `${Math.round(certificateViewerZoom * 100)}%`;
        certificateImageViewer.querySelector('[data-certificate-zoom="out"]').disabled = certificateViewerZoom <= 1;
        certificateImageViewer.querySelector('[data-certificate-zoom="in"]').disabled = certificateViewerZoom >= 3;
        certificateViewerImage.classList.toggle("is-zoomed", certificateViewerZoom > 1);
    }

    function setCertificateViewerZoom(nextZoom) {
        certificateViewerZoom = Math.max(1, Math.min(3, Math.round(nextZoom * 4) / 4));
        updateCertificateViewerZoom();
    }

    function openCertificateImageViewer() {
        const imageUrl = popupImage?.currentSrc || popupImage?.src;
        if (!imageUrl || popupImage?.hidden || !popupImage.complete || !popupImage.naturalWidth) return;
        certificateViewerReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : popupImage;
        certificateViewerZoom = 1;
        certificateViewerImage.src = imageUrl;
        if (certificateViewerStage) {
            certificateViewerStage.scrollTop = 0;
            certificateViewerStage.scrollLeft = 0;
        }
        certificateViewerImage.alt = popupImage.alt || "Foto sertifikat ukuran besar";
        certificateViewerOriginal.href = imageUrl;
        certificateViewerTitle.textContent = popupTitle?.textContent || "Sertifikat";
        certificateImageViewer.hidden = false;
        certificateImageViewer.classList.add("active");
        certificateImageViewer.setAttribute("aria-hidden", "false");
        body.classList.add("certificate-image-viewer-open");
        if (certificateViewerImage.complete && certificateViewerImage.naturalWidth) {
            updateCertificateViewerZoom();
        } else {
            certificateViewerImage.onload = updateCertificateViewerZoom;
        }
        certificateViewerClose?.focus({ preventScroll: true });
    }

    function closeCertificateImageViewer() {
        if (!certificateImageViewer || !certificateImageViewer.classList.contains("active")) return;
        certificateImageViewer.classList.remove("active");
        certificateImageViewer.setAttribute("aria-hidden", "true");
        certificateImageViewer.hidden = true;
        body.classList.remove("certificate-image-viewer-open");
        certificateViewerImage.onload = null;
        certificateViewerImage.removeAttribute("src");
        certificateViewerImage.style.width = "";
        certificateViewerImage.style.height = "";
        certificateViewerZoom = 1;
        certificateViewerFitSize = null;
        if (certificateViewerReturnFocus?.isConnected) certificateViewerReturnFocus.focus({ preventScroll: true });
        else popupImage?.focus({ preventScroll: true });
    }

    popupImage?.addEventListener("click", openCertificateImageViewer);
    popupImage?.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCertificateImageViewer();
        }
    });
    certificateViewerClose?.addEventListener("click", closeCertificateImageViewer);
    certificateImageViewer.addEventListener("click", event => {
        if (event.target === certificateImageViewer) closeCertificateImageViewer();
    });
    certificateImageViewer.querySelectorAll("[data-certificate-zoom]").forEach(button => {
        button.addEventListener("click", () => {
            const action = button.dataset.certificateZoom;
            if (action === "in") setCertificateViewerZoom(certificateViewerZoom + 0.25);
            else if (action === "out") setCertificateViewerZoom(certificateViewerZoom - 0.25);
            else setCertificateViewerZoom(1);
        });
    });
    certificateViewerImage?.addEventListener("dblclick", () => {
        setCertificateViewerZoom(certificateViewerZoom === 1 ? 2 : 1);
    });
    window.addEventListener("resize", () => {
        if (certificateImageViewer.classList.contains("active")) updateCertificateViewerZoom();
    }, { passive: true });

    function closePopup() {
        if (!popup) return;
        closeCertificateImageViewer();
        popupPreviewRequest += 1;
        popup.classList.remove("active");
        popup.inert = true;
        popup.setAttribute("aria-hidden", "true");
        body.classList.remove("popup-open");
        activePopupData = null;
        if (popupImage) {
            popupImage.onload = null;
            popupImage.onerror = null;
        }
        if (popupPdf) {
            popupPdf.hidden = true;
            popupPdf.removeAttribute("src");
        }
        if (popupPdfOpen) {
            popupPdfOpen.hidden = true;
            popupPdfOpen.removeAttribute("href");
        }
        if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    }

    closePopupButton?.addEventListener("click", closePopup);
    popup?.addEventListener("click", event => {
        if (event.target === popup) closePopup();
    });
    document.addEventListener("keydown", event => {
        const popupIsOpen = Boolean(popup?.classList.contains("active"));
        const imageViewerIsOpen = Boolean(certificateImageViewer?.classList.contains("active"));
        if (event.key === "Escape") {
            if (imageViewerIsOpen) closeCertificateImageViewer();
            else if (popupIsOpen) closePopup();
            else if (navMenu?.classList.contains("active")) {
                closeMobileMenu();
                menuButton?.focus({ preventScroll: true });
            }
            return;
        }
        if (imageViewerIsOpen && (event.key === "+" || event.key === "=" || event.key === "Add")) {
            event.preventDefault();
            setCertificateViewerZoom(certificateViewerZoom + 0.25);
            return;
        }
        if (imageViewerIsOpen && (event.key === "-" || event.key === "_" || event.key === "Subtract")) {
            event.preventDefault();
            setCertificateViewerZoom(certificateViewerZoom - 0.25);
            return;
        }
        if (imageViewerIsOpen && event.key === "0") {
            event.preventDefault();
            setCertificateViewerZoom(1);
            return;
        }
        if (event.key === "Tab" && imageViewerIsOpen) {
            const viewerFocusable = Array.from(certificateImageViewer.querySelectorAll('button:not([disabled]), a[href]'))
                .filter(element => !element.hidden && element.getClientRects().length > 0);
            if (!viewerFocusable.length) return;
            const first = viewerFocusable[0];
            const last = viewerFocusable[viewerFocusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || !certificateImageViewer.contains(document.activeElement))) {
                event.preventDefault();
                last.focus({ preventScroll: true });
            } else if (!event.shiftKey && (document.activeElement === last || !certificateImageViewer.contains(document.activeElement))) {
                event.preventDefault();
                first.focus({ preventScroll: true });
            }
            return;
        }
        if (event.key === "Tab" && popupIsOpen && popup) {
            const focusable = Array.from(popup.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
                .filter(element => !element.hidden && element.getClientRects().length > 0);
            if (!focusable.length) {
                event.preventDefault();
                popup.focus?.({ preventScroll: true });
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || !popup.contains(document.activeElement))) {
                event.preventDefault();
                last.focus({ preventScroll: true });
            } else if (!event.shiftKey && (document.activeElement === last || !popup.contains(document.activeElement))) {
                event.preventDefault();
                first.focus({ preventScroll: true });
            }
        }
    });

    const educationDetails = [
        {
            title: "SMK Krian Sidoarjo",
            image: "foto/smk.jpg",
            tags: ["2024–2027", "Rekayasa Perangkat Lunak"],
            description: "Saya menempuh pendidikan di SMK Krian Sidoarjo pada jurusan Rekayasa Perangkat Lunak. Saya mempelajari pemrograman, pengembangan website, basis data, dan teknologi digital.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/smk.jpg untuk menampilkannya pada jendela ini."
        },
        {
            title: "SMP Negeri 1 Prambon",
            image: "foto/smp.jpg",
            tags: ["2021–2024"],
            description: "Di SMP Negeri 1 Prambon, saya mulai mengembangkan minat belajar dan ketertarikan pada komputer serta teknologi.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/smp.jpg untuk menampilkannya pada jendela ini."
        },
        {
            title: "SD Negeri Kedung Wonokerto",
            image: "foto/sd.jpeg",
            tags: ["2015–2021"],
            description: "Pendidikan dasar menjadi awal perjalanan belajar dan mengembangkan pengetahuan yang terus berlanjut.",
            fallbackTitle: "Foto dokumentasi sekolah belum tersedia",
            fallbackText: "Tambahkan foto sekolah di foto/sd.jpeg untuk menampilkannya pada jendela ini."
        }
    ];

    $$(".timeline-item[data-education]").forEach(item => {
        const openEducation = () => {
            const detail = educationDetails[Number(item.dataset.education)];
            if (detail) openPopup(detail);
        };
        item.addEventListener("click", openEducation);
        item.addEventListener("keydown", event => {
            if (event.target !== item) return;
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openEducation();
            }
        });
    });

    const experienceDetail = {
        title: "PT CNC Disain Nusantara",
        image: "foto/cnc.png",
        tags: ["Praktik Kerja Lapangan", "Web Development", "Motor Servo", "Graphic Design", "Simulator CNC"],
        description: "PT CNC Disain Nusantara bergerak di bidang Motion Control dan Industrial Automation serta merupakan Authorized Solution Partner Siemens.\n\nSelama PKL, saya memperoleh pengalaman dalam service motor servo, pengembangan Web Report Before & After Service, pembuatan desain grafis, serta perakitan simulator CNC. Pengalaman tersebut membantu meningkatkan kemampuan teknis, pemrograman, kerja sama tim, dan pemecahan masalah.",
        fallbackTitle: "Foto dokumentasi PKL belum tersedia",
        fallbackText: "Tambahkan foto dokumentasi PKL di foto/cnc.png untuk menampilkannya pada jendela ini."
    };

    const experienceCard = $("#experienceCard");
    const experienceDetailButton = $("#experienceDetailBtn");
    experienceCard?.addEventListener("click", event => {
        if (event.target instanceof Element && event.target.closest("button")) return;
        openPopup(experienceDetail);
    });
    experienceCard?.addEventListener("keydown", event => {
        if (event.target !== experienceCard) return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPopup(experienceDetail);
        }
    });
    experienceDetailButton?.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        openPopup(experienceDetail);
    });

    /* -------------------- CERTIFICATE DETAILS -------------------- */
    // Existing first three portfolio entries are retained. New PDF records use the exact filenames supplied by the user.
    const certificateDetails = [
        {
            title: "Sertifikat Praktik Kerja Lapangan",
            image: "sertifikat/sertifikat-pkl.jpg",
            tags: ["PKL", "PT CNC Disain Nusantara", "Pengalaman industri"],
            description: "Kegiatan Praktik Kerja Lapangan di PT CNC Disain Nusantara (Surabaya Office). Pengalaman ini membantu saya mengenal lingkungan kerja dan menerapkan kemampuan teknis secara langsung.",
            fallbackTitle: "Foto sertifikat PKL belum dilampirkan",
            fallbackText: "Simpan foto/scan asli dengan nama sertifikat-pkl.jpg di folder sertifikat/ agar dokumennya dapat dilihat di sini."
        },
        {
            title: "Kunjungan Industri",
            image: "sertifikat/kunjungan-industri.jpg",
            tags: ["Kunjungan industri", "Garudafood", "Aice"],
            description: "Dokumentasi pengalaman kunjungan industri ke PT Garudafood Putra Putri Jaya, Tbk dan PT Aice Ice Cream Jatim Industry untuk mengenal lingkungan kerja dan proses industri.",
            fallbackTitle: "Dokumentasi kunjungan industri belum dilampirkan",
            fallbackText: "Simpan foto/scan dokumen dengan nama kunjungan-industri.jpg di folder sertifikat/ untuk menampilkannya di sini."
        },
        {
            title: "Jujitsu PORKAB — Juara 3",
            image: "sertifikat/jujitsu-porkab.jpg",
            tags: ["Jujitsu", "PORKAB", "Juara 3"],
            description: "Pencapaian olahraga Jujitsu di PORKAB. Prestasi ini menjadi pengingat akan pentingnya disiplin, latihan, konsistensi, dan semangat untuk terus berkembang.",
            fallbackTitle: "Foto sertifikat/penghargaan belum dilampirkan",
            fallbackText: "Simpan foto/scan asli dengan nama jujitsu-porkab.jpg di folder sertifikat/ agar dokumennya dapat dilihat di sini."
        }
    ];

    // 25 named PDF files supplied by the user. Their exact course topics are not inferred from filenames.
    const suppliedCertificateFiles = [
        {
            "title": "Perencanaan Strategis di Era AI",
            "document": "sertifikat/Perencanaan Strategis di Era AI.pdf",
            "tags": [
                "Perencanaan Strategis",
                "AI"
            ],
            "description": "Membahas pemanfaatan teknologi AI untuk menyusun strategi, meningkatkan efisiensi, dan mendukung pengambilan keputusan.",
            "issuer": "HP life",
            "issuerDetail": "HP life Foundation",
            "status": "DOKUMEN PDF",
            "category": "STRATEGY / AI",
            "artCaption": "STRATEGIC AI",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Sertifikat Learning Portal ID-Networkers",
            "document": "sertifikat/Sertifikat · Learning Portal ID-Networkers.pdf",
            "tags": [
                "ID-Networkers",
                "Learning Portal"
            ],
            "description": "Mempelajari konsep dasar jaringan komputer, perangkat jaringan, topologi, serta cara kerja komunikasi dan pertukaran data.",
            "issuer": "ID-Networkers",
            "issuerDetail": "Learning Portal",
            "status": "DOKUMEN PDF",
            "category": "LEARNING",
            "artCaption": "ID-NETWORKERS",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Belajar Dasar Manajemen Proyek - Dicoding",
            "document": "sertifikat/sertifikat_course_570_6046911_271026122226.pdf",
            "tags": [
                "Belajar Dasar Manajemen Proyek",
                "Dicoding"
            ],
            "description": "Mempelajari dasar-dasar manajemen proyek, mulai dari perencanaan, pengorganisasian, pelaksanaan, hingga evaluasi proyek.",
            "issuer": "Dicoding",
            "issuerDetail": "Dicoding",
            "status": "DOKUMEN PDF",
            "category": "COURSE",
            "artCaption": "COURSE CERTIFICATE",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Lifelong Professional Skills — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 22_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Lifelong Professional Skills"
            ],
            "description": "Mengembangkan keterampilan profesional yang dibutuhkan untuk meningkatkan kemampuan diri, komunikasi, kolaborasi, dan kesiapan menghadapi dunia kerja.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Accepting the “Lifelong Professional Skills” Digital Credential — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 21_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Accepting the “Lifelong Professional Skills” Digital Credential"
            ],
            "description": "Merupakan pengakuan atas pencapaian keterampilan profesional, termasuk komunikasi, kolaborasi, pemecahan masalah, dan pengembangan diri secara berkelanjutan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Problem Solving and Critical Thinking — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 20_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Problem Solving and Critical Thinking"
            ],
            "description": "Mempelajari kemampuan memecahkan masalah, berpikir kritis, menganalisis informasi, dan menentukan solusi yang tepat secara efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Agile Ways of Working — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 19_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Agile Ways of Working"
            ],
            "description": "Mempelajari metode kerja Agile yang fleksibel dan kolaboratif untuk meningkatkan produktivitas, efisiensi, serta kemampuan beradaptasi dalam tim.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Interpersonal and Workplace Communication — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 18_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Interpersonal and Workplace Communication"
            ],
            "description": "Mempelajari keterampilan komunikasi interpersonal dan profesional di lingkungan kerja untuk membangun hubungan, meningkatkan kolaborasi, dan menyampaikan informasi secara efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Collaboration and Team Dynamics — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 17_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Collaboration and Team Dynamics — IBM SkillsBuild"
            ],
            "description": "Mempelajari keterampilan bekerja sama dalam tim, membangun hubungan yang baik, serta meningkatkan komunikasi dan koordinasi untuk mencapai tujuan bersama.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Effective Presentation and Communication — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 16_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Effective Presentation and Communication"
            ],
            "description": "Mempelajari teknik presentasi dan komunikasi yang efektif untuk menyampaikan informasi dengan jelas, percaya diri, dan menarik.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Fundamentals — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 15_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Fundamentals"
            ],
            "description": "Mempelajari konsep dasar kecerdasan buatan (AI), cara kerja, jenis teknologi, serta penerapannya dalam kehidupan sehari-hari.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Your Future in AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 14_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Your Future in AI"
            ],
            "description": "Mengenal peluang karier di bidang kecerdasan buatan serta keterampilan yang dibutuhkan untuk menghadapi perkembangan teknologi AI di masa depan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Agents — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 13_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Agents"
            ],
            "description": "Mempelajari teknologi AI Agents yang mampu menjalankan tugas secara mandiri, menganalisis informasi, dan membantu menyelesaikan pekerjaan secara otomatis.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Computer Vision — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 12_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Computer Vision"
            ],
            "description": "Mempelajari teknologi AI yang memungkinkan komputer mengenali, menganalisis, dan memahami gambar serta video secara otomatis.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Natural and Artificial Language Processing — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 11_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Natural and Artificial Language Processing"
            ],
            "description": "Mempelajari teknologi pemrosesan bahasa menggunakan AI untuk memahami, menganalisis, dan menghasilkan bahasa manusia maupun komputer.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI in the Real World — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 10_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI in the Real World"
            ],
            "description": "Mempelajari penerapan kecerdasan buatan dalam kehidupan nyata untuk membantu pekerjaan, meningkatkan efisiensi, dan menyelesaikan berbagai permasalahan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Fundamentals Glossary — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 9_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Fundamentals Glossary"
            ],
            "description": "Mengenal berbagai istilah, konsep dasar, dan teknologi kecerdasan buatan (AI) untuk memahami perkembangan serta penerapannya.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Introduction to Generative AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 8_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Introduction to Generative AI"
            ],
            "description": "Mempelajari dasar-dasar Generative AI, teknologi AI yang mampu menghasilkan teks, gambar, audio, dan berbagai konten secara otomatis.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Literacy — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 7_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Literacy"
            ],
            "description": "Mempelajari pemahaman dasar tentang kecerdasan buatan, cara kerjanya, manfaat, serta penggunaan AI secara bijak dan bertanggung jawab.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Interacting with AI — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 6_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Interacting with AI"
            ],
            "description": "Mempelajari cara berinteraksi dengan teknologi AI melalui perintah yang tepat untuk memperoleh informasi, menghasilkan ide, dan menyelesaikan tugas secara efektif.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Exploring Artificial Intelligence — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 5_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Exploring Artificial Intelligence"
            ],
            "description": "Mengenal dasar-dasar kecerdasan buatan, cara kerja, penerapan, serta manfaat AI dalam kehidupan sehari-hari dan dunia teknologi.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "MHow IBM Bob and AI Tools Are Changing the Way Solutions Are Built — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 4_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "How IBM Bob and AI Tools Are Changing the Way Solutions Are Built"
            ],
            "description": "Mempelajari bagaimana IBM Bob dan berbagai tools AI membantu pengembangan perangkat lunak, mempercepat proses coding, dan menciptakan solusi digital yang lebih efisien.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "AI Ethics — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 3_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "AI Ethics"
            ],
            "description": "BMempelajari prinsip etika dalam penggunaan dan pengembangan AI agar teknologi digunakan secara adil, aman, transparan, dan bertanggung jawab.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Mastering the Art of Prompting — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 2_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Mastering the Art of Prompting"
            ],
            "description": "Mempelajari teknik menyusun prompt yang efektif untuk menghasilkan respons AI yang akurat, relevan, dan sesuai kebutuhan.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        },
        {
            "title": "Completion Certificate 1 — IBM SkillsBuild",
            "document": "sertifikat/Completion Certificate 1_ SkillsBuild.pdf",
            "tags": [
                "IBM SkillsBuild",
                "PIJAK IBM",
                "Completion Certificate 1"
            ],
            "description": "Berkas ini bernama “Completion Certificate 1” dari SkillsBuild. Kamu menyebut rangkaian sertifikat ini sebagai bagian dari PIJAK IBM. Topik kursus, kompetensi yang dipelajari, dan tanggal penyelesaian perlu diverifikasi langsung dari isi PDF.",
            "issuer": "IBM SkillsBuild",
            "issuerDetail": "Program PIJAK IBM",
            "status": "DOKUMEN PDF",
            "category": "IBM / PIJAK",
            "artCaption": "IBM SKILLSBUILD",
            "icon": "fa-file-pdf"
        }
    ];

    certificateDetails.push(...suppliedCertificateFiles);

    // Keep 30 total entries: 3 existing records + 25 supplied PDFs + 2 reserved slots.
    for (let number = certificateDetails.length + 1; number <= 30; number += 1) {
        const paddedNumber = String(number).padStart(2, "0");
        certificateDetails.push({
            title: `Sertifikat Tambahan ${paddedNumber} — Belum Ditambahkan`,
            image: "",
            document: "",
            tags: ["Slot tambahan", "Belum ada berkas"],
            description: "Slot ini disediakan untuk sertifikat berikutnya. Belum ada nama atau dokumen yang diberikan untuk entri ini.",
            fallbackTitle: `Dokumen sertifikat ${paddedNumber} belum tersedia`,
            fallbackText: "Tambahkan nama file dan detail sertifikat yang benar setelah dokumen tersedia.",
            issuer: "Belum diisi",
            issuerDetail: "Menunggu dokumen asli",
            status: "MENUNGGU FILE",
            category: "CREDENTIAL",
            artCaption: "CERTIFICATE / RESERVED",
            icon: "fa-certificate",
            isPlaceholder: true
        });
    }

    const certificateContainer = $(".certificate-container");

    /* -------------------- CERTIFICATE IMAGE PREVIEWS -------------------- */
    // The supplied files end in .pdf, not .png. A same-basename PNG is used
    // when present; otherwise PDF.js renders the first PDF page into a real
    // PNG preview so the card shows the certificate itself, not only artwork.
    const PDFJS_WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    if (window.pdfjsLib?.GlobalWorkerOptions) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
    }

    function uniquePaths(paths) {
        return [...new Set(paths.filter(Boolean))];
    }

    function certificateImageCandidates(data) {
        const candidates = [];
        if (data.thumbnail) candidates.push(data.thumbnail);
        if (data.image) candidates.push(data.image);
        if (data.document && /\.pdf(?:[?#].*)?$/i.test(data.document)) {
            const stem = data.document.replace(/\.pdf([?#].*)?$/i, "");
            // Same name, image extension. PNG is preferred, followed by common formats.
            candidates.push(
                `${stem}.png`, `${stem}.PNG`,
                `${stem}.jpg`, `${stem}.JPG`,
                `${stem}.jpeg`, `${stem}.JPEG`,
                `${stem}.webp`, `${stem}.WEBP`
            );
        }
        return uniquePaths(candidates);
    }

    function showCertificatePreviewError(art, preview, label = "FILE PDF / PNG BELUM DITEMUKAN") {
        art.classList.remove("certificate-art--preview-pending", "certificate-art--preview");
        art.classList.add("certificate-art--preview-missing");
        preview.replaceChildren();
        preview.setAttribute("aria-label", label);
    }

    function setCertificatePreviewImage(art, preview, image, altText) {
        image.className = "certificate-preview-image";
        image.alt = altText;
        image.decoding = "async";
        preview.replaceChildren(image);
        art.classList.remove("certificate-art--preview-pending", "certificate-art--preview-missing");
        art.classList.add("certificate-art--preview");
    }

    async function renderPdfFirstPage(data, art, preview) {
        const pdfjs = window.pdfjsLib;
        if (!data.document) {
            showCertificatePreviewError(art, preview);
            return;
        }

        const documentCandidates = uniquePaths([
            data.document,
            data.document.replace(/^sertifikat\//i, "")
        ]);

        // Verify a real local document exists before asking the browser PDF viewer
        // to display it. This avoids blank embedded viewers for missing filenames.
        const fileExists = certificateDocumentExists;
        const showNativePdfFrame = async () => {
            for (const path of documentCandidates) {
                if (!(await fileExists(path))) continue;
                const frame = document.createElement("iframe");
                frame.className = "certificate-preview-frame";
                frame.loading = "lazy";
                frame.tabIndex = -1;
                frame.title = `${data.title || "Sertifikat"} — pratinjau PDF`;
                frame.src = `${encodeURI(path)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`;
                preview.replaceChildren(frame);
                art.classList.remove("certificate-art--preview-pending", "certificate-art--preview-missing");
                art.classList.add("certificate-art--preview");
                return true;
            }
            return false;
        };

        // If the PDF.js CDN is unavailable, use the browser's built-in PDF viewer.
        if (!pdfjs?.getDocument) {
            if (!(await showNativePdfFrame())) showCertificatePreviewError(art, preview);
            return;
        }

        for (const path of documentCandidates) {
            let loadingTask = null;
            try {
                loadingTask = pdfjs.getDocument({ url: encodeURI(path) });
                const pdf = await loadingTask.promise;
                const page = await pdf.getPage(1);
                const baseViewport = page.getViewport({ scale: 1 });
                const bounds = art.getBoundingClientRect();
                const targetWidth = Math.max(240, bounds.width - 18);
                const targetHeight = Math.max(130, bounds.height - 18);
                const fitScale = Math.min(targetWidth / baseViewport.width, targetHeight / baseViewport.height);
                const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.6);
                const viewport = page.getViewport({ scale: fitScale * pixelRatio });
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.ceil(viewport.width));
                canvas.height = Math.max(1, Math.ceil(viewport.height));
                const context = canvas.getContext("2d", { alpha: false });
                if (!context) throw new Error("Canvas 2D tidak tersedia");

                await page.render({
                    canvasContext: context,
                    viewport,
                    background: "#ffffff"
                }).promise;

                const thumbnail = new Image();
                thumbnail.onload = () => setCertificatePreviewImage(
                    art,
                    preview,
                    thumbnail,
                    `${data.title || "Sertifikat"} — pratinjau halaman pertama`
                );
                thumbnail.onerror = () => showCertificatePreviewError(art, preview);
                thumbnail.src = canvas.toDataURL("image/png");
                if (thumbnail.complete && thumbnail.naturalWidth > 0) {
                    setCertificatePreviewImage(art, preview, thumbnail, `${data.title || "Sertifikat"} — pratinjau halaman pertama`);
                }
                return;
            } catch (error) {
                // Try another candidate.
            } finally {
                try { await loadingTask?.destroy?.(); } catch (_cleanupError) { /* ignore cleanup errors */ }
                // Try the same filename in the site root before marking the file missing.
            }
        }

        if (!(await showNativePdfFrame())) showCertificatePreviewError(art, preview);
    }

    function mountCertificatePreview(art, data) {
        if (!art || !data || (!data.image && !data.thumbnail && !data.document)) return;
        if (art.querySelector(".certificate-preview-media")) return;

        const preview = document.createElement("div");
        preview.className = "certificate-preview-media";
        preview.setAttribute("aria-hidden", "true");
        art.prepend(preview);
        art.classList.add("certificate-art--preview-pending");

        const imageCandidates = certificateImageCandidates(data);
        const tryImage = (index) => {
            if (index >= imageCandidates.length) {
                renderPdfFirstPage(data, art, preview).catch(() => showCertificatePreviewError(art, preview));
                return;
            }
            const image = new Image();
            let settled = false;
            const timer = setTimeout(() => done(false), 5000);
            function done(ok) {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                image.onload = image.onerror = null;
                if (ok) setCertificatePreviewImage(art, preview, image, `${data.title || "Sertifikat"} — gambar pratinjau`);
                else tryImage(index + 1);
            }
            image.onload = () => done(image.naturalWidth > 0);
            image.onerror = () => done(false);
            image.src = encodeURI(imageCandidates[index]);
            if (image.complete) done(image.naturalWidth > 0);
        };

        tryImage(0);
    }

    function observeCertificatePreview(art, data) {
        if (!art || !data) return;
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    observer.unobserve(entry.target);
                    mountCertificatePreview(art, data);
                });
            }, { rootMargin: "320px 0px" });
            observer.observe(art);
        } else {
            mountCertificatePreview(art, data);
        }
    }

    function createCertificateElement(tagName, className, text) {
        const element = document.createElement(tagName);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function createCertificateIcon(iconName) {
        const icon = document.createElement("i");
        icon.className = `fa-solid ${iconName || "fa-certificate"}`;
        icon.setAttribute("aria-hidden", "true");
        return icon;
    }

    function renderAdditionalCertificates() {
        if (!certificateContainer || certificateDetails.length <= 3) return;

        const fragment = document.createDocumentFragment();
        certificateDetails.slice(3).forEach((data, offset) => {
            const dataIndex = offset + 3;
            const cardNumber = String(dataIndex + 1).padStart(2, "0");
            const isPlaceholder = Boolean(data.isPlaceholder);
            const card = createCertificateElement("article", isPlaceholder ? "certificate-card certificate-card--placeholder" : "certificate-card");
            card.dataset.certificateCard = String(dataIndex);
            card.setAttribute("aria-label", isPlaceholder ? `Slot sertifikat ${cardNumber}, belum dilengkapi` : `Sertifikat ${data.title}`);

            const art = createCertificateElement("div", "certificate-art");
            art.setAttribute("aria-hidden", "true");
            const artTop = createCertificateElement("div", "certificate-art-top");
            artTop.append(
                createCertificateElement("span", "", "PORTFOLIO / CREDENTIAL"),
                createCertificateElement("span", "", cardNumber)
            );

            const emblem = createCertificateElement("div", "certificate-art-emblem");
            emblem.appendChild(createCertificateIcon(data.icon));

            const artLines = createCertificateElement("div", "certificate-art-lines");
            artLines.append(
                document.createElement("span"),
                document.createElement("span"),
                document.createElement("span")
            );

            const caption = createCertificateElement("span", "certificate-art-caption", data.artCaption || "CERTIFICATE / CREDENTIAL");
            art.append(artTop, emblem, artLines, caption);

            const bodyElement = createCertificateElement("div", "certificate-card-body");
            const meta = createCertificateElement("div", "certificate-meta");
            meta.appendChild(createCertificateElement("span", "", `${cardNumber} / ${data.category || "CREDENTIAL"}`));

            const statusClass = isPlaceholder ? "certificate-status certificate-status-pending" : "certificate-status";
            const status = createCertificateElement("span", statusClass);
            const statusIcon = isPlaceholder ? "fa-circle-info" : (data.document ? "fa-file-pdf" : "fa-circle-check");
            status.append(createCertificateIcon(statusIcon), document.createTextNode(` ${data.status || (isPlaceholder ? "MENUNGGU FILE" : "TERSEDIA")}`));
            meta.appendChild(status);

            const title = createCertificateElement("h3", "", data.title);
            const description = createCertificateElement("p", "", data.description);

            const issuer = createCertificateElement("div", "certificate-issuer");
            issuer.appendChild(createCertificateIcon("fa-building"));
            const issuerText = createCertificateElement("span", "", data.issuer || "Penerbit belum diisi");
            issuerText.appendChild(createCertificateElement("small", "", data.issuerDetail || (isPlaceholder ? "Menunggu dokumen asli" : "Informasi penerbit")));
            issuer.appendChild(issuerText);

            const button = createCertificateElement("button", "certificate-view-btn");
            button.type = "button";
            button.dataset.certificate = String(dataIndex);
            button.setAttribute("aria-label", `Lihat detail ${data.title}`);
            button.append(
                createCertificateElement("span", "", "Lihat Detail"),
                createCertificateIcon("fa-arrow-up-right-from-square")
            );

            bodyElement.append(meta, title, description, issuer, button);
            card.append(art, bodyElement);
            fragment.appendChild(card);
        });

        certificateContainer.appendChild(fragment);
    }

    renderAdditionalCertificates();

    // Existing first three cards retain their original layout; only their artwork
    // area is populated with the matching certificate image when the asset exists.
    if (certificateContainer) {
        $$(".certificate-card", certificateContainer).forEach((card, index) => {
            const art = $(".certificate-art", card);
            const data = certificateDetails[index];
            if (art && data && (data.image || data.thumbnail || data.document)) {
                observeCertificatePreview(art, data);
            }
        });
    }

    // Event delegation keeps both the original three cards and generated cards clickable.
    certificateContainer?.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;
        const button = event.target.closest("[data-certificate]");
        const artwork = event.target.closest(".certificate-art");
        const card = button?.closest(".certificate-card") || artwork?.closest(".certificate-card");
        if (!card || !certificateContainer.contains(card)) return;

        const trigger = button || card.querySelector("[data-certificate]");
        if (!trigger) return;
        const index = Number(trigger.dataset.certificate);
        const data = Number.isInteger(index) ? certificateDetails[index] : null;
        if (data) openPopup(data);
    });

    certificateContainer?.querySelectorAll(".certificate-art").forEach(art => {
        art.removeAttribute("aria-hidden");
        art.setAttribute("role", "button");
        art.setAttribute("tabindex", "0");
        art.setAttribute("aria-label", "Buka detail sertifikat");
        art.addEventListener("keydown", event => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            const card = art.closest(".certificate-card");
            const trigger = card?.querySelector("[data-certificate]");
            if (trigger) trigger.click();
        });
    });

    /* -------------------- COPY EMAIL -------------------- */
    const emailToCopy = $('a[href^="mailto:"]')?.getAttribute("href")?.slice(7).split("?")[0] || "";
    async function copyEmail() {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(emailToCopy);
            } else {
                const input = document.createElement("textarea");
                input.value = emailToCopy;
                input.setAttribute("readonly", "");
                input.style.position = "fixed";
                input.style.opacity = "0";
                body.appendChild(input);
                input.select();
                const success = document.execCommand("copy");
                input.remove();
                if (!success) throw new Error("Clipboard tidak tersedia");
            }
            showToast("Alamat email berhasil disalin.");
        } catch (_error) {
            showToast(`Email: ${emailToCopy}`);
        }
    }
    copyEmailButton?.addEventListener("click", copyEmail);

    /* -------------------- LOW-COST REVEAL + SKILL BARS -------------------- */
    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealItems = $$(".section-title, .about-container, .timeline-item, .skill-card, .project-card, .certificate-card, .experience-box, .contact-box");
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

        revealItems.forEach(item => {
            item.classList.add("reveal-ready");
            revealObserver.observe(item);
        });

        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-filled");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.35 });
        $$(".fill").forEach(bar => skillObserver.observe(bar));
    } else {
        $$(".fill").forEach(bar => bar.classList.add("is-filled"));
    }

    /* -------------------- MISSING IMAGE FALLBACKS -------------------- */
    function insertImageFallback(image) {
        if (!image || image.id === "popupImage" || image.closest(".certificate-image-viewer") || image.dataset.fallbackAdded === "true") return;
        const parent = image.parentElement;
        if (!parent) return;
        image.dataset.fallbackAdded = "true";
        image.hidden = true;

        const fallback = document.createElement("div");
        fallback.className = "media-fallback";
        const context = parent.classList.contains("hero-photo") ? "hero"
            : parent.classList.contains("about-image") ? "about"
            : parent.classList.contains("project-card") ? "project"
            : parent.classList.contains("contact-photo") ? "contact" : "generic";
        fallback.classList.add(`media-fallback--${context}`);
        fallback.setAttribute("role", "img");
        fallback.setAttribute("aria-label", `${image.alt || "Gambar"} belum tersedia`);

        const mark = document.createElement("span");
        mark.className = "media-fallback-mark";
        mark.textContent = context === "project" ? "{ }" : context === "hero" || context === "about" ? "</>" : "IMG";
        const title = document.createElement("p");
        title.className = "media-fallback-title";
        title.textContent = context === "project"
            ? ($("h3", parent)?.textContent || image.alt || "Pratinjau proyek")
            : (image.alt || "Gambar portofolio");
        const caption = document.createElement("p");
        caption.className = "media-fallback-caption";
        caption.textContent = "MEDIA BELUM DITAMBAHKAN";
        fallback.append(mark, title, caption);
        image.insertAdjacentElement("beforebegin", fallback);
    }

    $$("img").forEach(image => {
        image.addEventListener("error", () => insertImageFallback(image), { once: true });
        if (image.complete && image.getAttribute("src") && image.naturalWidth === 0) insertImageFallback(image);
    });

    /* -------------------- FOOTER YEAR -------------------- */
    if (currentYear) currentYear.textContent = String(new Date().getFullYear());

    // Initialise positions and controls without a repeated animation loop.
    requestScrollUI();
    console.info("Portfolio initialised: navigation, projects, certificates and dialogs ready.");
})();
