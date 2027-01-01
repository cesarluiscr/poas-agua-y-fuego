    (function(){
        const hamburger = document.getElementById('hamburger');
        const mobileNav = document.getElementById('mobileNav');
        const mobileNavClose = document.getElementById('mobileNavClose');
        window.closeMobileNav = function(){
            if (!hamburger || !mobileNav) return;
            hamburger.classList.remove('open');
            mobileNav.classList.remove('open');
        };
        if (hamburger && mobileNav) {
            hamburger.addEventListener('click', () => {
                const isOpen = hamburger.classList.toggle('open');
                mobileNav.classList.toggle('open', isOpen);
            });
            if (mobileNavClose) mobileNavClose.addEventListener('click', window.closeMobileNav);
            mobileNav.addEventListener('click', e => {
                if (!e.target.closest('#mobileNavPanel')) window.closeMobileNav();
            });
        }
    })();
    
