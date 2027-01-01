        function sanitizeField(s, max) {
            return s.replace(/<[^>]*>/g, '').replace(/[*_~`[\]]/g, '').trim().slice(0, max);
        }
        document.getElementById('quejasForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const nombre    = sanitizeField(document.getElementById('q-nombre').value.trim(), 100);
            const contacto  = sanitizeField(document.getElementById('q-contacto').value.trim(), 100);
            const tipo      = document.getElementById('q-tipo').value;
            const ubicacion = sanitizeField(document.getElementById('q-ubicacion').value.trim(), 200);
            const desc      = sanitizeField(document.getElementById('q-descripcion').value.trim(), 1000);

            if (!desc) { alert('Please describe the situation to report.'); return; }

            const tipoLabel = sanitizeField(document.getElementById('q-tipo').options[document.getElementById('q-tipo').selectedIndex].text, 80);

            let msg = '📢 COMPLAINT — Canton of Poás\n\n';
            if (nombre)    msg += `Name: ${nombre}\n`;
            if (contacto)  msg += `Contact: ${contacto}\n`;
            if (tipo)      msg += `Type: ${tipoLabel}\n`;
            if (ubicacion) msg += `Location: ${ubicacion}\n`;
            msg += `\nDescription:\n${desc}`;

            // Record the complaint in the spreadsheet (backend), without blocking the WhatsApp send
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
    
