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
        const ADMIN_PIN  = '1234';          // ← Cambiá este PIN
        const STORAGE_KEY = 'poas_eventos';

        // ── Estado ───────────────────────────────────────────────────
        let eventos      = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        let filtroActual = 'all';
        let pendingAction = null;           // 'add' | 'delete'
        let pendingDeleteId = null;

        // ── Guardar ──────────────────────────────────────────────────
        function saveEventos() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(eventos));
        }

        // ── Renderizar ───────────────────────────────────────────────
        const catLabels = {
            cultural: '🎭 Cultural', deportivo: '⚽ Sports',
            comunidad: '🤝 Community', gastronomia: '🍽️ Gastronomy',
            educacion: '📚 Education', otro: '📌 Other'
        };

        function formatFecha(fechaStr) {
            const [y, m, d] = fechaStr.split('-');
            const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
            return `${d} ${meses[parseInt(m,10)-1]} ${y}`;
        }

        // Escape to prevent XSS when injecting into innerHTML
        function esc(s) {
            return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
                        <p>No events in this category.<br>Be the first to add one!</p>
                    </div>`;
                return;
            }

            grid.innerHTML = lista.map(ev => `
                <div class="evento-card" data-id="${esc(ev.id)}">
                    <div class="evento-card-header">
                        <div>
                            <span class="evento-categoria-badge cat-${esc(ev.categoria)}">${esc(catLabels[ev.categoria] || ev.categoria)}</span>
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
                        <button class="btn-ev-delete" data-ev-del="${esc(ev.id)}">🗑 Delete</button>
                    </div>
                </div>
            `).join('');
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

        function verificarPin() {
            if (pinInput.value === ADMIN_PIN) {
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
            // Record the event in the spreadsheet (backend) for review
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
    
