/* ═══════════════════════════════════════════════════════════
   DASHBOARD · CONTROL TOWER — lógica de la página
   1) reveal-on-scroll   2) contadores del hero   3) vista previa del PDF
   ═══════════════════════════════════════════════════════════ */

"use strict";

/* ── Menu móvil ──────────────────────────────────────────────── */

(function mobileNav() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    const close = () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
})();

/* ── 1. Reveal on scroll ─────────────────────────────────────── */

(function revealOnScroll() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !targets.length) {
        targets.forEach((el) => el.classList.add("in"));
        return;
    }
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    io.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    targets.forEach((el) => io.observe(el));
})();

/* ── 2. Contadores del hero ──────────────────────────────────── */

(function animateCounters() {
    const stats = document.querySelectorAll(".stat b[data-count]");
    stats.forEach((el) => {
        const target = parseInt(el.dataset.count, 10) || 0;
        const duration = 900;
        const start = performance.now();
        function step(now) {
            const p = Math.min(1, (now - start) / duration);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    });
})();

/* ── 3. Vista previa de la cotización en PDF (modal + descarga) ── */

(function pdfPreview() {
    const FILE = "cotizacion.pdf";
    const FILE_NAME = "Cotizacion_Dashboard_ROR.pdf";
    const btn = document.getElementById("btnExportPdf");
    const modal = document.getElementById("pdfModal");
    const backdrop = document.getElementById("pdfModalBackdrop");
    const frame = document.getElementById("pdfFrame");
    const btnClose = document.getElementById("btnClosePdf");
    const btnDownload = document.getElementById("btnDownloadPdf");
    if (!btn || !modal || !frame) return;

    function open() {
        frame.src = FILE;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }
    function close() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        frame.src = "about:blank";
    }
    function download() {
        const a = document.createElement("a");
        a.href = FILE;
        a.download = FILE_NAME;
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    btn.addEventListener("click", open);
    if (btnClose) btnClose.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    if (btnDownload) btnDownload.addEventListener("click", download);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) close();
    });
})();
