(function () {
    "use strict";

    document.getElementById("year").textContent = new Date().getFullYear();

    const nav = document.querySelector(".nav");
    const sections = Array.from(nav.querySelectorAll("a")).map((link) => ({
        link,
        section: document.getElementById(link.hash.slice(1))
    }));
    const page = document.documentElement;
    let activeLink;

    function updateNavigation() {
        nav.classList.toggle("is-stuck", nav.getBoundingClientRect().top <= 0);

        const headingLine = parseFloat(getComputedStyle(page).scrollPaddingTop) + 4;
        let current = sections[0].link;

        for (const { link, section } of sections) {
            if (section.getBoundingClientRect().top > headingLine) break;
            current = link;
        }
        if (window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
            current = sections.at(-1).link;
        }
        if (current === activeLink) return;

        nav.querySelector(".active")?.classList.remove("active");
        nav.querySelector("[aria-current]")?.removeAttribute("aria-current");
        current.classList.add("active");
        current.setAttribute("aria-current", "location");
        activeLink = current;
    }

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);

    const video = document.querySelector(".banner-video");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function applyMotionPreference() {
        if (reducedMotion.matches) {
            video.autoplay = false;
            video.pause();
        } else {
            video.hidden = false;
            video.autoplay = true;
            video.play().catch(() => {
                // 浏览器限制自动播放时使用静态背景。
                if (video.paused) video.hidden = true;
            });
        }
    }

    reducedMotion.addEventListener("change", applyMotionPreference);
    applyMotionPreference();
})();
