(function() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    function closeMobileNav() {
        if (hamburger) hamburger.classList.remove('open');
        if (mobileNav) mobileNav.classList.remove('open');
        document.body.style.overflow = '';
    }
    window.closeMobileNav = closeMobileNav;
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('open');
            mobileNav.classList.toggle('open', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        mobileNav.addEventListener('click', e => { if (!e.target.closest('#mobileNavPanel')) closeMobileNav(); });
        document.getElementById('mobileNavClose').addEventListener('click', closeMobileNav);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileNav(); });
    }
    window.addEventListener('scroll', () => document.getElementById('navbar')?.classList.toggle('scrolled', window.scrollY > 50));
})();

