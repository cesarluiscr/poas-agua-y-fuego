/* Volcano Alert Level — update manually: 'verde', 'amarillo', 'naranja', 'rojo' */
const NIVEL_ALERTA_VOLCAN = 'amarillo';

(function initAlertaVolcan() {
    const bar = document.getElementById('volcan-alerta-bar');
    const nivelEl = document.getElementById('alerta-nivel');
    if (!bar) return;
    const cfg = {
        verde:    { label: 'Green',  desc: 'Normal activity. National Park access per SINAC schedule.' },
        amarillo: { label: 'Yellow', desc: 'Elevated activity. Follow OVSICORI and SINAC guidelines.' },
        naranja:  { label: 'Orange', desc: 'Significant activity. Restricted access. Stay informed.' },
        rojo:     { label: 'Red',    desc: 'Immediate danger. Follow authority instructions.' }
    };
    const nivel = (NIVEL_ALERTA_VOLCAN || 'verde').toLowerCase();
    const c = cfg[nivel] || cfg.verde;
    bar.className = 'volcan-alerta-bar nivel-' + nivel;
    if (nivelEl) nivelEl.textContent = c.label;
    document.getElementById('alerta-texto').innerHTML =
        '🌋 Poás Volcano — Alert Level: <strong>' + c.label + '</strong> · ' + c.desc;
})();

(function fetchClima() {
    const url = 'https://api.open-meteo.com/v1/forecast' +
        '?latitude=10.1&longitude=-84.23' +
        '&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code' +
        '&timezone=America%2FCosta_Rica';
    const weatherDesc = {
        0:'☀️ Clear', 1:'🌤️ Mostly clear', 2:'⛅ Partly cloudy', 3:'☁️ Cloudy',
        45:'🌫️ Fog', 51:'🌦️ Light drizzle', 61:'🌧️ Light rain',
        63:'🌧️ Moderate rain', 80:'🌦️ Showers', 95:'⛈️ Thunderstorm'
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
                desc + ' · Updated: ' + new Date().toLocaleTimeString('en-CR', {hour:'2-digit',minute:'2-digit'}) + ' · Source: Open-Meteo';
        })
        .catch(() => {
            document.getElementById('clima-fuente').textContent = 'Weather data unavailable.';
        });
})();

(function initMapa() {
    if (!document.getElementById('mapa-canton')) return;
    if (typeof L === 'undefined') return;
    const map = L.map('mapa-canton', { center: [10.12, -84.23], zoom: 12, scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18
    }).addTo(map);
    const puntos = [
        { coords: [10.1995, -84.2270], icon: '🌋', titulo: 'Poás Volcano',      desc: 'Poás Volcano National Park · 2,708 m.a.s.l.' },
        { coords: [10.0968, -84.2289], icon: '🏛️', titulo: 'San Pedro de Poás', desc: 'Canton center · Poás Municipality' },
        { coords: [10.1580, -84.2350], icon: '🌿', titulo: 'Fraijanes',          desc: 'Fraijanes District · Agricultural &amp; tourist area' },
        { coords: [10.1100, -84.2700], icon: '🏘️', titulo: 'Sabana Redonda',    desc: 'Sabana Redonda District' },
        { coords: [10.1350, -84.2100], icon: '🏘️', titulo: 'Carrillos',         desc: 'Carrillos District' },
        { coords: [10.0750, -84.2550], icon: '🏘️', titulo: 'Güítite',           desc: 'Güítite District' }
    ];
    puntos.forEach(p => {
        const icon = L.divIcon({ html: '<div style="font-size:1.6rem;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5))">' + p.icon + '</div>', className: '', iconSize: [32,32], iconAnchor: [16,16] });
        L.marker(p.coords, { icon }).addTo(map).bindPopup('<strong>' + p.titulo + '</strong><br><span style="font-size:.85rem;color:#555">' + p.desc + '</span>');
    });
    setTimeout(() => map.invalidateSize(), 300);
    const obs = new IntersectionObserver(entries => { if (entries[0].isIntersecting) { map.invalidateSize(); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(document.getElementById('mapa-canton'));
})();
    
