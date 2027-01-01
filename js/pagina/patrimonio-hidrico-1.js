    /* delegacion */
    /* Los data-* reemplazan a los onclick: sin atributos de evento la CSP puede cerrarse. */
    document.addEventListener("click", function (e) {
        var el = e.target.closest("[data-maplb]");
        if (el) { openMapLb(el); return; }
        if (e.target.closest("[data-maplbclose]")) closeMapLb();
    }, true);

    function openMapLb(img) {
        document.getElementById('mapLbImg').src = img.src;
        document.getElementById('mapLbImg').alt = img.alt;
        document.getElementById('mapLb').classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeMapLb() {
        document.getElementById('mapLb').classList.remove('active');
        document.body.style.overflow = '';
    }
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeMapLb();
    });

