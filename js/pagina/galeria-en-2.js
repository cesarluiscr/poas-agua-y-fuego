        // ── Mobile Nav ──
window.closeMobileNav = function() {
    const h = document.getElementById('hamburger');
    const m = document.getElementById('mobileNav');
    if (h) h.classList.remove('open');
    if (m) m.classList.remove('open');
    document.body.style.overflow = '';
};
    
