    window.addEventListener('scroll', () => {
        document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50);
        // Highlight active sidebar link
        const sections = document.querySelectorAll('[id^="sec-"]');
        const links    = document.querySelectorAll('.pr-sidenav a');
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) current = s.id;
        });
        links.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    });
    // ── Mobile Nav ──
(function() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    function closeMobileNav() {
        if (!hamburger || !mobileNav) return;
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
    }
    window.closeMobileNav = closeMobileNav;
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('open');
            mobileNav.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        mobileNav.addEventListener('click', (e) => {
            if (!e.target.closest('#mobileNavPanel')) closeMobileNav();
        });
        const closeBtn = document.getElementById('mobileNavClose');
        if (closeBtn) closeBtn.addEventListener('click', closeMobileNav);
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMobileNav(); });
    }
})();

