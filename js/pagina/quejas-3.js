        /* ── Hamburger mobile nav ── */
        (function() {
            var hamburger = document.getElementById('hamburger');
            var navLinks   = document.getElementById('navLinks');
            var navOverlay = document.getElementById('navOverlay');
            if (!hamburger) return;
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('open');
                navLinks.classList.toggle('mobile-visible');
                if (navOverlay) navOverlay.classList.toggle('visible');
            });
            window.closeMobileNav = function() {
                hamburger.classList.remove('open');
                navLinks.classList.remove('mobile-visible');
                if (navOverlay) navOverlay.classList.remove('visible');
            };
        })();
    
