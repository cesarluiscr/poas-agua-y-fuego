        /* ── DATOS DE FOTOS ── */
        const PHOTOS = [
            { src: 'img/erupcion_poas.jpg',       cap: '🌋 Erupción del Volcán Poás' },
            { src: 'img/crateres_poas.jpg',       cap: '🛩️ Vista aérea — Cráter Principal y Laguna Botos' },
            { src: 'img/crater_noche_poas.jpg',   cap: '🔥 Cráter del Volcán Poás de noche' },
            { src: 'img/crater_poas_gases.jpg',   cap: '💨 Cráter Principal — gases y vapor volcánico' },
            { src: 'img/centro_poas.jpg',         cap: '🏙️ Centro del Cantón de Poás' },
            { src: 'img/letrero_poas.jpg',        cap: '🌳 Letrero de Poás con corteza amarilla' },
            { src: 'img/poas_vegetacion.jpg',     cap: '🌿 Vegetación del bosque nuboso del Volcán Poás' },
            { src: 'img/laguna_fraijanes.jpg',    cap: '💧 Laguna de Fraijanes, Poás' },
            { src: 'img/laguna_botos_2.jpg',             cap: '🏞️ Laguna Botos — Volcán Poás' },
            { src: 'img/laguna_botos_postal.jpg',         cap: '💌 Laguna Botos — vista postal' },
            { src: 'img/poas_crateres_panoramica.jpg',    cap: '🛩️ Panorámica aérea — Cráter Principal y Laguna Botos' },
            { src: 'img/poas_erupcion_campo.jpg',         cap: '🌋 Erupción vista desde el cantón' },
            { src: 'img/poas_erupcion_dei.jpg',           cap: '💨 Columna eruptiva — vista desde Poás' },
            { src: 'img/poas_crater_atardecer.jpg',       cap: '🌅 Cráter activo al atardecer' },
            { src: 'img/poas_botos_crater_activo.jpg',    cap: '🏞️ Laguna Botos y cráter activo' },
            { src: 'img/poas_crater_botos_sunset.jpg',    cap: '🌄 Cráter y Laguna Botos — atardecer' },
            { src: 'img/poas_crater_nubes.jpg',           cap: '☁️ Cráter entre nubes — amanecer' },
            { src: 'img/poas_erupcion_lejana.jpg',        cap: '🌋 Columna eruptiva — vista lejana' },
            { src: 'img/poas_laguna_botos_aerea.jpg',     cap: '🛩️ Laguna Botos — vista aérea' },
        ];

        let currentIdx = 0;

        /* delegacion */
        /* Los data-* reemplazan a los onclick: sin atributos de evento la CSP puede cerrarse. */
        document.addEventListener("click", function (e) {
            var t = e.target;
            var stop = t.closest("[data-stop]");
            var el;
            if ((el = t.closest("[data-gal]"))) { filterGal(el, el.getAttribute("data-gal")); return; }
            if ((el = t.closest("[data-lb]"))) { openLb(Number(el.getAttribute("data-lb"))); return; }
            if ((el = t.closest("[data-lbnav]"))) { lbNav(Number(el.getAttribute("data-lbnav"))); return; }
            if (t.closest("[data-lbclose]")) { closeLb(); return; }
            if (stop) return;
            if ((el = t.closest("[data-lbbg]"))) { lbBgClose(e); }
        }, true);

        function openLb(idx) {
            currentIdx = idx;
            renderLb();
            document.getElementById('gLb').classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function renderLb() {
            const img = document.getElementById('gLbImg');
            img.classList.add('fading');
            setTimeout(() => {
                img.src = PHOTOS[currentIdx].src;
                img.alt = PHOTOS[currentIdx].cap;
                img.classList.remove('fading');
            }, 200);
            document.getElementById('gLbCaption').textContent = PHOTOS[currentIdx].cap;
            document.getElementById('gLbCounter').textContent = (currentIdx + 1) + ' / ' + PHOTOS.length;
        }
        function closeLb() {
            document.getElementById('gLb').classList.remove('active');
            document.getElementById('gLbImg').src = '';
            document.body.style.overflow = '';
        }
        function lbBgClose(e) {
            if (e.target === document.getElementById('gLb')) closeLb();
        }
        function lbNav(dir) {
            currentIdx = (currentIdx + dir + PHOTOS.length) % PHOTOS.length;
            renderLb();
        }
        document.addEventListener('keydown', function(e) {
            const lb = document.getElementById('gLb');
            if (!lb.classList.contains('active')) return;
            if (e.key === 'Escape')      closeLb();
            if (e.key === 'ArrowRight')  lbNav(+1);
            if (e.key === 'ArrowLeft')   lbNav(-1);
        });

        /* ── FILTROS ── */
        function filterGal(btn, cat) {
            document.querySelectorAll('.g-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.g-section[data-cat], hr.g-divider').forEach(el => {
                if (el.tagName === 'HR') { el.style.display = ''; return; }
                el.style.display = (cat === 'all' || el.dataset.cat === cat) ? '' : 'none';
            });
            // ocultar divisores huérfanos
            const dividers = document.querySelectorAll('hr.g-divider');
            dividers.forEach((hr, i) => {
                const prev = hr.previousElementSibling;
                const next = hr.nextElementSibling;
                const prevHidden = prev && prev.style.display === 'none';
                const nextHidden = next && next.style.display === 'none';
                hr.style.display = (prevHidden || nextHidden) ? 'none' : '';
            });
        }
    
