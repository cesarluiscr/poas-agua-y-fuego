    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('nav-scrolled', window.scrollY > 50);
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

