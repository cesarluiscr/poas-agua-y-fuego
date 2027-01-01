    // Última actualización
    (function () {
        var el = document.getElementById('obsUpdated');
        if (el) {
            var now = new Date();
            el.textContent = 'Última actualización: ' + now.toLocaleString('es-CR', { dateStyle: 'medium', timeStyle: 'short' });
        }
    })();

    // Clima en vivo (open-meteo) — Volcán Poás
    (function () {
        var codes = {0:'Despejado',1:'Mayormente despejado',2:'Parcialmente nublado',3:'Nublado',45:'Neblina',48:'Neblina',51:'Llovizna',53:'Llovizna',55:'Llovizna',61:'Lluvia',63:'Lluvia',65:'Lluvia fuerte',66:'Lluvia',67:'Lluvia',71:'Nieve',80:'Chubascos',81:'Chubascos',82:'Chubascos fuertes',95:'Tormenta',96:'Tormenta',99:'Tormenta'};
        fetch('https://api.open-meteo.com/v1/forecast?latitude=10.198&longitude=-84.233&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m')
            .then(function (r) { return r.json(); })
            .then(function (d) {
                var c = d && d.current; if (!c) return;
                var t = document.getElementById('valTemp'); if (t) t.innerHTML = Math.round(c.temperature_2m) + '<small>°C</small>';
                var st = document.getElementById('subTemp'); if (st) st.textContent = (codes[c.weather_code] || '—') + ' · Volcán Poás';
                var rn = document.getElementById('valRain'); if (rn) rn.innerHTML = (c.precipitation != null ? c.precipitation.toFixed(1) : '0.0') + '<small> mm</small>';
                var h = document.getElementById('valHum'); if (h) h.innerHTML = Math.round(c.relative_humidity_2m) + '<small>%</small>';
                var w = document.getElementById('subWind'); if (w) w.textContent = 'Viento: ' + Math.round(c.wind_speed_10m) + ' km/h';
            })
            .catch(function () {
                var st = document.getElementById('subTemp'); if (st) st.textContent = 'Clima no disponible';
            });
    })();

    // Mobile nav
    (function () {
        var hamburger = document.getElementById('hamburger');
        var mobileNav = document.getElementById('mobileNav');
        function closeMobileNav() {
            if (!hamburger || !mobileNav) return;
            hamburger.classList.remove('open'); mobileNav.classList.remove('open'); document.body.style.overflow = '';
        }
        window.closeMobileNav = closeMobileNav;
        if (hamburger && mobileNav) {
            hamburger.addEventListener('click', function () {
                var isOpen = hamburger.classList.toggle('open');
                mobileNav.classList.toggle('open', isOpen);
                document.body.style.overflow = isOpen ? 'hidden' : '';
            });
            mobileNav.addEventListener('click', function (e) { if (!e.target.closest('#mobileNavPanel')) closeMobileNav(); });
            var cb = document.getElementById('mobileNavClose'); if (cb) cb.addEventListener('click', closeMobileNav);
            document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMobileNav(); });
        }
        window.addEventListener('scroll', function () { document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50); });
    })();

