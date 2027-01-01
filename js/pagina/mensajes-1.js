(function () {
    var API = 'https://script.google.com/macros/s/AKfycbyW2o0WW2cHvsuCyTqFQ4JxWUt_8Y2BkY666DvZPMRSo50Ox4shR9sz1P7dbDxPMP2z/exec';
    var SHEETS = ['Contacto', 'Quejas', 'Suscriptores', 'Eventos', 'Otros'];
    var SK = 'poas_buzon_token';
    var current = 'Quejas';

    var gate = document.getElementById('gate');
    var panel = document.getElementById('panel');
    var hdrActions = document.getElementById('hdr-actions');

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function token() { return sessionStorage.getItem(SK) || ''; }

    function showPanel() {
        gate.style.display = 'none';
        panel.style.display = 'block';
        hdrActions.style.display = 'flex';
        buildTabs();
        load(current);
    }
    function showGate(msg) {
        sessionStorage.removeItem(SK);
        gate.style.display = 'block';
        panel.style.display = 'none';
        hdrActions.style.display = 'none';
        document.getElementById('gateErr').textContent = msg || '';
    }

    function buildTabs() {
        var t = document.getElementById('tabs');
        t.innerHTML = '';
        SHEETS.forEach(function (name) {
            var b = document.createElement('button');
            b.className = 'tab' + (name === current ? ' active' : '');
            b.textContent = name;
            b.onclick = function () { current = name; buildTabs(); load(name); };
            t.appendChild(b);
        });
    }

    function load(sheet) {
        var content = document.getElementById('content');
        var meta = document.getElementById('meta');
        content.innerHTML = '<div class="loading">Cargando…</div>';
        meta.textContent = '';
        fetch(API + '?action=list&sheet=' + encodeURIComponent(sheet) + '&token=' + encodeURIComponent(token()))
            .then(function (r) { return r.json(); })
            .then(function (d) {
                if (!d.ok) { showGate('Token incorrecto.'); return; }
                render(d);
            })
            .catch(function () {
                content.innerHTML = '<div class="empty">No se pudo cargar. Verificá tu conexión o el despliegue del Apps Script.</div>';
            });
    }

    function render(d) {
        var content = document.getElementById('content');
        var meta = document.getElementById('meta');
        if (!d.rows || d.rows.length === 0) {
            meta.textContent = d.sheet + ' · 0 registros';
            content.innerHTML = '<div class="empty">Aún no hay registros en «' + esc(d.sheet) + '».</div>';
            return;
        }
        meta.textContent = d.sheet + ' · ' + d.rows.length + ' registro(s) · más recientes primero';
        var html = '<table><thead><tr>';
        d.headers.forEach(function (h) { html += '<th>' + esc(h) + '</th>'; });
        html += '</tr></thead><tbody>';
        d.rows.forEach(function (row) {
            html += '<tr>';
            for (var i = 0; i < d.headers.length; i++) { html += '<td>' + esc(row[i]) + '</td>'; }
            html += '</tr>';
        });
        html += '</tbody></table>';
        content.innerHTML = html;
    }

    document.getElementById('btnEnter').onclick = function () {
        var v = document.getElementById('token').value.trim();
        if (!v) { document.getElementById('gateErr').textContent = 'Ingresá el token.'; return; }
        sessionStorage.setItem(SK, v);
        showPanel();
    };
    document.getElementById('token').addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('btnEnter').click(); });
    document.getElementById('btnRefresh').onclick = function () { load(current); };
    document.getElementById('btnLogout').onclick = function () { showGate(''); };

    if (token()) showPanel(); else showGate('');
})();

