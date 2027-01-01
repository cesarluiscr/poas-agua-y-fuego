        // ── Mapa interactivo (Leaflet + OpenStreetMap) ──
        (function () {
            var el = document.getElementById('poas-map');
            if (!el || typeof L === 'undefined') return;

            var map = L.map('poas-map', { scrollWheelZoom: false }).setView([10.135, -84.225], 12);
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenStreetMap'
            }).addTo(map);

            function icon(emoji) {
                return L.divIcon({
                    html: '<div style="font-size:26px;line-height:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))">' + emoji + '</div>',
                    className: '', iconSize: [30, 30], iconAnchor: [15, 28], popupAnchor: [0, -26]
                });
            }

            var puntos = [
                { e: '🌋', lat: 10.1980, lng: -84.2330, n: 'Parque Nacional Volcán Poás', d: 'Cráter activo y Laguna Botos.', l: 'https://www.sinac.go.cr/', lt: 'Reservar entradas (SINAC)' },
                { e: '🏞️', lat: 10.1553, lng: -84.2069, n: 'Parque Recreativo Laguna de Fraijanes', d: 'Laguna, senderos y áreas de picnic.' },
                { e: '🎋', lat: 10.0775, lng: -84.2335, n: 'Finca Koki – Aventura Natural', d: 'Ecoturismo: kayak, tirolesa, tubing, senderos y más. Bajo Kopper, San Pedro de Poás (ubicación aproximada).', l: 'https://www.fincakoki.com', lt: 'fincakoki.com' },
                { e: '🍽️', lat: 10.14595548, lng: -84.19472337, n: 'Restaurante Típico Fraijanes', d: 'Comida típica costarricense. Tel. 2482-2853.' },
                { e: '🍽️', lat: 10.15537580, lng: -84.22553658, n: 'Restaurante Lo que tú quieras', d: 'Vista al Valle Central. Móvil 6123-1507.' },
                { e: '🏔️', lat: 10.15711832, lng: -84.19317842, n: 'MonteLuna', d: 'Cabañas A-frame con vista al volcán, en Poásito.' },
                { e: '💻', lat: 10.09587101, lng: -84.24263835, n: 'Tech Center CR', d: 'Soporte técnico y desarrollo web.', l: 'techcenter.html', lt: 'Ver más' },
                { e: '🌿', lat: 10.0770, lng: -84.2450, n: 'Macrobiótica Presagio', d: 'Productos naturales en San Pedro de Poás.' }
            ];

            function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

            puntos.forEach(function (p) {
                var html = '<div class="map-pop"><b>' + esc(p.n) + '</b><br><small>' + esc(p.d) + '</small>';
                if (p.l) {
                    var safe = /^https:\/\//.test(p.l) || /^[a-zA-Z0-9_\-./]+\.html$/.test(p.l);
                    if (safe) html += '<br><a href="' + esc(p.l) + '"' + (/^https:/.test(p.l) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(p.lt || 'Abrir') + ' →</a>';
                }
                html += '</div>';
                L.marker([p.lat, p.lng], { icon: icon(p.e), title: p.n }).addTo(map).bindPopup(html);
            });

            map.on('focus', function () { map.scrollWheelZoom.enable(); });
            map.on('blur', function () { map.scrollWheelZoom.disable(); });
        })();
    
