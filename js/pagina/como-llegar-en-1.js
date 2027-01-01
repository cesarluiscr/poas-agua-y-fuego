        const poasVolcan  = [10.1995, -84.2270];
        const lagunaBotos = [10.2020, -84.2310];
        const sanPedro    = [10.0968, -84.2289];
        const fraijanes   = [10.1600, -84.2350];
        const poasito     = [10.1800, -84.2200];
        const varablanca  = [10.2100, -84.1800];

        const map = L.map('mapa', {
            center: [10.15, -84.23],
            zoom: 12,
            zoomControl: true,
            scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18
        }).addTo(map);

        function crearIcono(emoji, color) {
            return L.divIcon({
                className: '',
                html: `<div style="background:${color};border:3px solid #fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 2px 8px rgba(0,0,0,0.4)">${emoji}</div>`,
                iconSize: [36, 36],
                iconAnchor: [18, 18]
            });
        }

        L.marker(poasVolcan, { icon: crearIcono('🌋', '#dc2626') })
            .addTo(map)
            .bindPopup('<strong>Poás Volcano</strong><br>2,708 m.a.s.l.<br>National Park · SINAC');

        L.marker(lagunaBotos, { icon: crearIcono('💧', '#2563eb') })
            .addTo(map)
            .bindPopup('<strong>Laguna Botos</strong><br>Extinct crater lake<br>Unique ecosystem');

        L.marker(sanPedro, { icon: crearIcono('🏛️', '#C8952A') })
            .addTo(map)
            .bindPopup('<strong>San Pedro de Poás</strong><br>Canton seat<br>Public library · Central Park');

        L.marker(fraijanes, { icon: crearIcono('🍓', '#16a34a') })
            .addTo(map)
            .bindPopup('<strong>Fraijanes</strong><br>Gastronomic route<br>Laguna de Fraijanes');

        L.marker(poasito, { icon: crearIcono('🏘️', '#7c3aed') })
            .addTo(map)
            .bindPopup('<strong>Poasito</strong><br>Highland community<br>Main volcano access');

        L.marker(varablanca, { icon: crearIcono('🌿', '#0891b2') })
            .addTo(map)
            .bindPopup('<strong>Varablanca</strong><br>Route from Sarapiquí<br>Panoramic views');
    
