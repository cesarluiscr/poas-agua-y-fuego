    // Contador de caracteres
    const textarea = document.getElementById('hs-historia');
    const counter  = document.getElementById('hs-count');
    if (textarea) {
        textarea.addEventListener('input', function() {
            const len = this.value.length;
            counter.textContent = len;
            counter.style.color = len > 1400 ? '#f97316' : 'rgba(255,255,255,0.35)';
            if (len > 1500) this.value = this.value.substring(0, 1500);
        });
    }

    // Envío por WhatsApp
    document.getElementById('historiaForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre    = document.getElementById('hs-nombre').value.trim();
        const edad      = document.getElementById('hs-edad').value.trim();
        const telefono  = document.getElementById('hs-telefono').value.trim();
        const correo    = document.getElementById('hs-correo').value.trim();
        const comunidad = document.getElementById('hs-comunidad').value;
        const titulo    = document.getElementById('hs-titulo').value.trim();
        const historia  = document.getElementById('hs-historia').value.trim();

        if (!document.getElementById('hs-autorizo').checked) {
            alert('Debe autorizar la publicación para continuar.'); return;
        }

        let msg = '📖 *HISTORIA DEL CANTÓN — Poás Agua y Fuego*\n\n';
        msg += `👤 Nombre: ${nombre}\n`;
        if (edad)      msg += `🎂 Edad: ${edad} años\n`;
        msg += `📞 Teléfono: ${telefono}\n`;
        if (correo)    msg += `✉️ Correo: ${correo}\n`;
        if (comunidad) msg += `📍 Comunidad: ${comunidad}\n`;
        msg += `\n📌 Título: ${titulo}\n`;
        msg += `\n📝 Historia:\n${historia}`;

        window.open('https://wa.me/50687058612?text=' + encodeURIComponent(msg), '_blank');
    });

