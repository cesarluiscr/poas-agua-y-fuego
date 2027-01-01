        // ── Nav ──────────────────────────────────────────────────────
        window.addEventListener('scroll', () =>
            document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 50));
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

        // ── Config ───────────────────────────────────────────────────
        const ADMIN_PIN_H = '706a70c1f003240fa9abcf1a0d47610647d7d438719b2f5cd6d56505dc9ffdc5';
        const STORAGE_KEY = 'poas_eventos';

        async function sha256(t) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
        }

        // ── Eventos fijos (siempre se muestran) ──────────────────────
        const DEFAULT_EVENTOS = [
            {
                id: 'default-ina-ingles-2026',
                titulo: 'Curso de Inglés Básico con Herramientas Tecnológicas',
                categoria: 'educacion',
                fecha: '2026-04-22',
                hora: '2:30 pm – 5:15 pm',
                lugar: 'Municipalidad de Poás (sesión informativa 26 mar)',
                descripcion: '25 cupos disponibles. Lunes, miércoles y viernes. Inicio de lecciones: 22 de abril 2026. Plataforma TEAMS con profesor en vivo. Inscripciones en línea: www.inainscripcioncursos.ac.cr — Código: 790455. Sesión informativa el 26 de marzo 2026 a las 9:00 am en la Municipalidad de Poás. Presentar original y copia del título mínimo noveno año, portar bolígrafo.',
                imagen: 'img/ina_curso_ingles.jpeg',
                _default: true
            },
            {
                id: 'avisos-cambio-vias-san-pedro-norte',
                titulo: 'Cambio de vías en el sector norte de San Pedro',
                categoria: 'comunidad',
                fecha: '2026-04-18',
                hora: '',
                lugar: 'Sector norte de San Pedro',
                descripcion: 'Atención vecinos: se anuncian cambios de vías en el sector norte de San Pedro. Consultá los detalles y la ruta recomendada en este <a href="https://www.facebook.com/reel/975684124976507" target="_blank" rel="noopener noreferrer" style="color: #0E5E6F; text-decoration: underline; font-weight: 600;">enlace de Facebook</a>.',
                _default: true
            }
        ];

        // ── Estado ───────────────────────────────────────────────────
        const _userEventos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        let eventos = [...DEFAULT_EVENTOS, ..._userEventos.filter(e => !e._default)];
        let filtroActual = 'all';
        let pendingAction = null;           // 'add' | 'delete'
        let pendingDeleteId = null;

        // ── Guardar ──────────────────────────────────────────────────
        function saveEventos() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(eventos.filter(e => !e._default)));
        }

        // ── Renderizar ───────────────────────────────────────────────
        const catLabels = {
            cultural: '🎭 Cultural', deportivo: '⚽ Deportivo',
            comunidad: '🤝 Comunidad', gastronomia: '🍽️ Gastronomía',
            educacion: '📚 Educación', otro: '📌 Otro'
        };

        function formatFecha(fechaStr) {
            const [y, m, d] = fechaStr.split('-');
            const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
            return `${d} ${meses[parseInt(m,10)-1]} ${y}`;
        }

        // Escape para prevenir XSS al inyectar en innerHTML
        function esc(s) {
            return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        }
        function safeImg(u) {
            u = String(u || '').trim();
            return (/^(https?:\/\/|\/|\.\/|\.\.\/)[^"'<>\s]*$/i.test(u)) ? u : '';
        }

        function renderEventos() {
            const grid = document.getElementById('eventosGrid');
            const lista = filtroActual === 'all'
                ? eventos
                : eventos.filter(e => e.categoria === filtroActual);

            // Ordenar por fecha más próxima
            lista.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

            if (lista.length === 0) {
                grid.innerHTML = `
                    <div class="no-eventos">
                        <span class="no-ev-icon">📅</span>
                        <p>No hay eventos en esta categoría.<br>¡Sé el primero en agregar uno!</p>
                    </div>`;
                return;
            }

            grid.innerHTML = lista.map(ev => {
                const img = safeImg(ev.imagen);
                const cat = esc(ev.categoria);
                return `
                <div class="evento-card" data-id="${esc(ev.id)}">
                    ${img ? `<img class="evento-card-img" src="${img}" alt="${esc(ev.titulo)}" loading="lazy">` : ''}
                    <div class="evento-card-header">
                        <div>
                            <span class="evento-categoria-badge cat-${cat}">${esc(catLabels[ev.categoria] || ev.categoria)}</span>
                        </div>
                        <h3>${esc(ev.titulo)}</h3>
                    </div>
                    <div class="evento-card-body">
                        <div class="evento-meta">
                            <span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                                ${esc(formatFecha(ev.fecha))}
                            </span>
                            ${ev.hora ? `<span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                                ${esc(ev.hora)}
                            </span>` : ''}
                            <span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                ${esc(ev.lugar)}
                            </span>
                        </div>
                        ${ev.descripcion ? `<p class="evento-desc">${esc(ev.descripcion)}</p>` : ''}
                    </div>
                    <div class="evento-card-footer">
                        <button class="btn-ev-delete" data-ev-del="${esc(ev.id)}">🗑 Eliminar</button>
                    </div>
                </div>`;
            }).join('');
        }

        // ── Filtros ──────────────────────────────────────────────────
        document.querySelectorAll('.ev-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.ev-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filtroActual = btn.dataset.filter;
                renderEventos();
            });
        });

        // ── PIN Modal ────────────────────────────────────────────────
        const pinOverlay = document.getElementById('pinOverlay');
        const pinInput   = document.getElementById('pinInput');
        const pinError   = document.getElementById('pinError');

        function abrirPin(action, deleteId = null) {
            pendingAction   = action;
            pendingDeleteId = deleteId;
            pinInput.value  = '';
            pinError.style.display = 'none';
            pinOverlay.classList.add('open');
            setTimeout(() => pinInput.focus(), 100);
        }

        document.getElementById('btnPinCancel').addEventListener('click', () => {
            pinOverlay.classList.remove('open');
            pendingAction = null;
        });

        document.getElementById('btnPinOk').addEventListener('click', verificarPin);
        pinInput.addEventListener('keydown', e => { if (e.key === 'Enter') verificarPin(); });

        async function verificarPin() {
            if (await sha256(pinInput.value) === ADMIN_PIN_H) {
                pinOverlay.classList.remove('open');
                if (pendingAction === 'add') {
                    document.getElementById('eventoModal').classList.add('open');
                    document.getElementById('evTitulo').focus();
                } else if (pendingAction === 'delete') {
                    eliminarEvento(pendingDeleteId);
                }
            } else {
                pinError.style.display = 'block';
                pinInput.value = '';
                pinInput.focus();
            }
        }

        // ── Agregar Evento ───────────────────────────────────────────
        document.getElementById('btnAddEvento').addEventListener('click', () => abrirPin('add'));

        document.getElementById('btnEventoCancel').addEventListener('click', () => {
            document.getElementById('eventoModal').classList.remove('open');
        });

        document.getElementById('eventoForm').addEventListener('submit', e => {
            e.preventDefault();
            const nuevo = {
                id:          Date.now().toString(),
                titulo:      document.getElementById('evTitulo').value.trim(),
                fecha:       document.getElementById('evFecha').value,
                hora:        document.getElementById('evHora').value,
                lugar:       document.getElementById('evLugar').value.trim(),
                categoria:   document.getElementById('evCategoria').value,
                descripcion: document.getElementById('evDesc').value.trim()
            };
            eventos.push(nuevo);
            saveEventos();
            renderEventos();
            // Registrar el evento en la hoja de cálculo (backend) para revisión
            fetch('https://script.google.com/macros/s/AKfycbyW2o0WW2cHvsuCyTqFQ4JxWUt_8Y2BkY666DvZPMRSo50Ox4shR9sz1P7dbDxPMP2z/exec', {
                method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' },
                body: JSON.stringify(Object.assign({ tipo: 'evento' }, nuevo))
            }).catch(function () {});
            document.getElementById('eventoModal').classList.remove('open');
            document.getElementById('eventoForm').reset();
        });

        // ── Eliminar ─────────────────────────────────────────────────
        function confirmarEliminar(id) { abrirPin('delete', id); }

        // El id llega por data-id: nunca se interpola dentro de un atributo de evento.
        document.addEventListener('click', function (e) {
            const b = e.target.closest('[data-ev-del]');
            if (b) confirmarEliminar(b.getAttribute('data-ev-del'));
        });

        function eliminarEvento(id) {
            eventos = eventos.filter(e => e.id !== id);
            saveEventos();
            renderEventos();
        }

        // ── Cerrar modales al hacer clic afuera ──────────────────────
        [pinOverlay, document.getElementById('eventoModal')].forEach(overlay => {
            overlay.addEventListener('click', e => {
                if (e.target === overlay) overlay.classList.remove('open');
            });
        });

        // ── Init ─────────────────────────────────────────────────────
        renderEventos();

        // Lightbox para imágenes de eventos
        document.body.insertAdjacentHTML('beforeend', `
            <div id="ev-lightbox">
                <button id="ev-lightbox-close" aria-label="Cerrar">✕</button>
                <img id="ev-lightbox-img" src="" alt="">
            </div>
        `);
        document.addEventListener('click', e => {
            const img = e.target.closest('.evento-card-img');
            if (img) {
                document.getElementById('ev-lightbox-img').src = img.src;
                document.getElementById('ev-lightbox').classList.add('active');
            }
        });
        document.getElementById('ev-lightbox').addEventListener('click', e => {
            if (e.target.id === 'ev-lightbox' || e.target.id === 'ev-lightbox-close')
                document.getElementById('ev-lightbox').classList.remove('active');
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') document.getElementById('ev-lightbox').classList.remove('active');
        });
    
