    const PAGE_URL = 'https://cesarluiscr.github.io/poas-agua-y-fuego/historia-imagenes.html';

    /* delegacion */
    /* Los data-* reemplazan a los onclick: sin atributos de evento la CSP puede cerrarse. */
    document.addEventListener("click", function (e) {
        var t = e.target, el;
        if ((el = t.closest("[data-wa]"))) { e.preventDefault(); compartirWA(el.getAttribute("data-wa")); return; }
        if ((el = t.closest("[data-lbcap]"))) { openLightbox(el, el.getAttribute("data-lbcap")); return; }
        if (t.closest("[data-quitarfoto]")) { quitarFoto(); return; }
        if (t.closest("[data-stop]")) return;
        if (t.closest("[data-lbclose]")) { closeLightbox(); }
    }, true);
    document.addEventListener("change", function (e) {
        var el = e.target.closest("[data-previsualizar]");
        if (el) previsualizarFoto(el);
    }, true);
    document.addEventListener("submit", function (e) {
        if (e.target.closest("[data-aporte]")) enviarAporte(e);
    }, true);

    function compartirWA(caption) {
        const texto = '🖼️ *Historia en Imágenes — Cantón de Poás*\n\n' + caption + '\n\n' + PAGE_URL;
        window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer');
    }

    function openLightbox(img, caption) {
        document.getElementById('lightbox-img').src = img.src;
        document.getElementById('lightbox-img').alt = img.alt;
        document.getElementById('lightbox-caption').textContent = caption;
        const texto = '🖼️ *Historia en Imágenes — Cantón de Poás*\n\n' + caption + '\n\n' + PAGE_URL;
        document.getElementById('lightbox-wa').href = 'https://wa.me/?text=' + encodeURIComponent(texto);
        document.getElementById('lightbox').classList.add('active');
    }
    function closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
    }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

    function previsualizarFoto(input) {
        if (!input.files || !input.files[0]) return;
        const reader = new FileReader();
        reader.onload = e => {
            document.getElementById('previewImg').src = e.target.result;
            document.getElementById('previewBox').style.display = 'block';
            document.getElementById('dropZone').style.display = 'none';
        };
        reader.readAsDataURL(input.files[0]);
    }
    function quitarFoto() {
        document.getElementById('fotoInput').value = '';
        document.getElementById('previewBox').style.display = 'none';
        document.getElementById('dropZone').style.display = 'flex';
    }
    function enviarAporte(e) {
        e.preventDefault();
        const nombre = document.getElementById('aporteName').value.trim();
        const anio   = document.getElementById('aporteAnio').value.trim();
        const desc   = document.getElementById('aporteDesc').value.trim();
        const msg = `📸 *Nueva foto histórica para el archivo de Poás*\n\n👤 Enviado por: ${nombre}\n📅 Año aprox.: ${anio || 'No indicado'}\n🖼️ Descripción: ${desc}\n\n_Adjunto la imagen a continuación._`;
        window.open('https://wa.me/50687058612?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    }
    document.getElementById('aporteDesc').addEventListener('input', function() {
        document.getElementById('descCount').textContent = this.value.length;
    });

