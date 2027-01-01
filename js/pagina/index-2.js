    (function removePreviewCards() {
        const selectors = [
            '#empleo', '#eventos', '#turismo', '.regulador-preview-section',
            '.empleo-modern', '.eventos-modern', '.directorio-modern'
        ];
        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => el.remove());
        });
    })();

    /* ════════════════════════════════════════════════
       1. Nivel de Alerta Volcánica (actualizar manualmente)
       Valores posibles: 'verde', 'amarillo', 'naranja', 'rojo'
       ════════════════════════════════════════════════ */
    const NIVEL_ALERTA_VOLCAN = 'amarillo';

    (function initAlertaVolcan() {
        const bar  = document.getElementById('volcan-alerta-bar');
        const dot  = document.getElementById('alerta-dot');
        const nivelEl = document.getElementById('alerta-nivel');
        if (!bar) return;

        const cfg = {
            verde:    { label:'Verde',    desc:'Actividad normal. Acceso al Parque Nacional según horario SINAC.', dotColor:'#16a34a' },
            amarillo: { label:'Amarillo', desc:'Actividad elevada. Siga indicaciones de OVSICORI y SINAC.',       dotColor:'#ca8a04' },
            naranja:  { label:'Naranja',  desc:'Actividad significativa. Acceso restringido. Manténgase informado.', dotColor:'#ea580c' },
            rojo:     { label:'Rojo',     desc:'Peligro inmediato. Siga instrucciones de las autoridades.',        dotColor:'#dc2626' }
        };

        const nivel = (NIVEL_ALERTA_VOLCAN || 'verde').toLowerCase();
        const c = cfg[nivel] || cfg.verde;

        bar.className = 'volcan-alerta-bar nivel-' + nivel;
        if (dot) dot.style.background = c.dotColor;
        if (nivelEl) nivelEl.textContent = c.label;
        document.getElementById('alerta-texto').innerHTML =
            '🌋 Volcán Poás — Nivel de Alerta: <strong>' + c.label + '</strong> · ' + c.desc;
    })();

    /* ════════════════════════════════════════════════
       2. Clima en Tiempo Real — Open-Meteo (sin API key)
       ════════════════════════════════════════════════ */
    (function fetchClima() {
        const url = 'https://api.open-meteo.com/v1/forecast' +
            '?latitude=10.1&longitude=-84.23' +
            '&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code' +
            '&timezone=America%2FCosta_Rica';

        const weatherDesc = {
            0:'☀️ Despejado', 1:'🌤️ Mayormente despejado', 2:'⛅ Parcialmente nublado', 3:'☁️ Nublado',
            45:'🌫️ Niebla', 48:'🌫️ Niebla con escarcha', 51:'🌦️ Llovizna ligera', 61:'🌧️ Lluvia ligera',
            63:'🌧️ Lluvia moderada', 65:'🌧️ Lluvia intensa', 80:'🌦️ Aguacero', 81:'🌧️ Aguacero moderado',
            95:'⛈️ Tormenta', 96:'⛈️ Tormenta con granizo'
        };

        fetch(url)
            .then(r => r.json())
            .then(data => {
                const c = data.current;
                const desc = weatherDesc[c.weather_code] || '🌡️ Variable';
                document.getElementById('clima-temp').textContent   = c.temperature_2m + '°C';
                document.getElementById('clima-hum').textContent    = c.relative_humidity_2m + '%';
                document.getElementById('clima-lluvia').textContent = c.precipitation + ' mm';
                document.getElementById('clima-viento').textContent = c.wind_speed_10m + ' km/h';
                document.getElementById('clima-fuente').textContent =
                    desc + ' · Actualizado: ' + new Date().toLocaleTimeString('es-CR', {hour:'2-digit',minute:'2-digit'}) + ' · Fuente: Open-Meteo';
            })
            .catch(() => {
                document.getElementById('clima-fuente').textContent = 'No se pudo cargar la información meteorológica.';
            });
    })();

    /* ════════════════════════════════════════════════
       3. Mapa Leaflet del Cantón de Poás
       ════════════════════════════════════════════════ */
    (function initMapa() {
        if (!document.getElementById('mapa-canton')) return;
        if (typeof L === 'undefined') return;

        const map = L.map('mapa-canton', {
            center: [10.12, -84.23],
            zoom: 12,
            zoomControl: true,
            scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 18
        }).addTo(map);

        const puntos = [
            { coords: [10.1995, -84.2270], icon: '🌋', titulo: 'Volcán Poás', desc: 'Parque Nacional Volcán Poás · 2,708 m.s.n.m.' },
            { coords: [10.0968, -84.2289], icon: '🏛️', titulo: 'San Pedro de Poás', desc: 'Centro del cantón · Municipalidad de Poás' },
            { coords: [10.1580, -84.2350], icon: '🌿', titulo: 'Fraijanes', desc: 'Distrito de Fraijanes · Zona agrícola y turística' },
            { coords: [10.1100, -84.2700], icon: '🏘️', titulo: 'Sabana Redonda', desc: 'Distrito de Sabana Redonda' },
            { coords: [10.1350, -84.2100], icon: '🏘️', titulo: 'Carrillos', desc: 'Distrito de Carrillos' },
            { coords: [10.0750, -84.2550], icon: '🏘️', titulo: 'Güítite', desc: 'Distrito de Güítite' }
        ];

        puntos.forEach(p => {
            const icon = L.divIcon({
                html: '<div style="font-size:1.6rem;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5))">' + p.icon + '</div>',
                className: '',
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            L.marker(p.coords, { icon })
                .addTo(map)
                .bindPopup('<strong>' + p.titulo + '</strong><br><span style="font-size:.85rem;color:#555">' + p.desc + '</span>');
        });

        /* Recalcular tamaño tras el render completo */
        setTimeout(() => map.invalidateSize(), 300);

        /* Re-renderizar si el mapa estaba oculto al iniciar (scroll lazy) */
        const obs = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                map.invalidateSize();
                obs.disconnect();
            }
        }, { threshold: 0.1 });
        obs.observe(document.getElementById('mapa-canton'));
    })();

    (function initChatComunitario() {
        // Chat comunitario eliminado.
    })();
    
