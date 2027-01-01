        // Coordenadas clave
        const poasVolcan  = [10.1995, -84.2270];  // Volcán Poás cima
        const lagunaBotos = [10.2020, -84.2310];  // Laguna Botos
        const sanPedro    = [10.0968, -84.2289];  // San Pedro de Poás
        const fraijanes   = [10.1600, -84.2350];  // Fraijanes
        const poasito     = [10.1800, -84.2200];  // Poasito
        const varablanca  = [10.2100, -84.1800];  // Varablanca

        // Crear mapa centrado en el cantón
        const map = L.map('mapa', {
            center: [10.15, -84.23],
            zoom: 12,
            zoomControl: true,
            scrollWheelZoom: false
        });

        // Tiles OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18
        }).addTo(map);

        // Función para crear iconos personalizados
        function crearIcono(emoji, color) {
            return L.divIcon({
                className: '',
                html: `<div style="background:${color};border:3px solid #fff;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 2px 8px rgba(0,0,0,0.4)">${emoji}</div>`,
                iconSize: [36, 36],
                iconAnchor: [18, 18]
            });
        }

        // Marcadores
        L.marker(poasVolcan, { icon: crearIcono('🌋', '#dc2626') })
            .addTo(map)
            .bindPopup('<strong>Volcán Poás</strong><br>2,708 m.s.n.m.<br>Parque Nacional · SINAC');

        L.marker(lagunaBotos, { icon: crearIcono('💧', '#2563eb') })
            .addTo(map)
            .bindPopup('<strong>Laguna Botos</strong><br>Cráter extinto<br>Ecosistema único');

        L.marker(sanPedro, { icon: crearIcono('🏛️', '#C8952A') })
            .addTo(map)
            .bindPopup('<strong>San Pedro de Poás</strong><br>Cabecera cantonal<br>Biblioteca Pública · Parque Central');

        L.marker(fraijanes, { icon: crearIcono('🍓', '#16a34a') })
            .addTo(map)
            .bindPopup('<strong>Fraijanes</strong><br>Ruta Gastronómica<br>Laguna de Fraijanes');

        L.marker(poasito, { icon: crearIcono('🏘️', '#7c3aed') })
            .addTo(map)
            .bindPopup('<strong>Poasito</strong><br>Comunidad de altura<br>Acceso principal al volcán');

        L.marker(varablanca, { icon: crearIcono('🌿', '#0891b2') })
            .addTo(map)
            .bindPopup('<strong>Varablanca</strong><br>Ruta desde Sarapiquí<br>Vistas panorámicas');
    
