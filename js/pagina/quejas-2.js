        function sanitizarCampo(s, max) {
            return s.replace(/<[^>]*>/g, '').replace(/[*_~`[\]]/g, '').trim().slice(0, max);
        }
        document.getElementById('quejasForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre    = sanitizarCampo(document.getElementById('q-nombre').value.trim(), 100);
            const contacto  = sanitizarCampo(document.getElementById('q-contacto').value.trim(), 100);
            const tipo      = document.getElementById('q-tipo').value;
            const ubicacion = sanitizarCampo(document.getElementById('q-ubicacion').value.trim(), 200);
            const desc      = sanitizarCampo(document.getElementById('q-descripcion').value.trim(), 1000);

            if (!desc) { alert('Por favor describa la situación a reportar.'); return; }

            const tipoLabel = sanitizarCampo(document.getElementById('q-tipo').options[document.getElementById('q-tipo').selectedIndex].text, 80);

            let msg = '📢 QUEJA — Cantón de Poás\n\n';
            if (nombre)    msg += `Nombre: ${nombre}\n`;
            if (contacto)  msg += `Contacto: ${contacto}\n`;
            if (tipo)      msg += `Tipo: ${tipoLabel}\n`;
            if (ubicacion) msg += `Ubicación: ${ubicacion}\n`;
            msg += `\nDescripción:\n${desc}`;

            // Registrar la queja en la hoja de cálculo (backend), sin bloquear el envío por WhatsApp
            if (typeof APPS_SCRIPT_URL !== 'undefined' && !APPS_SCRIPT_URL.includes('TU_URL_AQUI')) {
                fetch(APPS_SCRIPT_URL, {
                    method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' },
                    body: JSON.stringify({
                        tipo: 'queja',
                        categoria: tipoLabel,
                        descripcion: desc + (ubicacion ? '\nUbicación: ' + ubicacion : ''),
                        nombre: nombre,
                        contacto: contacto
                    })
                }).catch(function () {});
            }

            const encoded = encodeURIComponent(msg);
            window.open(`https://wa.me/50687058612?text=${encoded}`, '_blank');
        });
    
