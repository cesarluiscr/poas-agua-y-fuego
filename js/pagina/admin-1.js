/* ===== AUTH =====
 * AVISO DE SEGURIDAD: Este panel usa autenticación client-side sobre un sitio estático.
 * Los hashes están en el código fuente y son visibles. Esta implementación es adecuada
 * solo para gestión de contenido no sensible (anuncios, listas locales).
 * Para datos sensibles, usar autenticación server-side (OAuth, backend propio).
 *
 * Los hashes a continuación son SHA-256 del usuario/contraseña.
 * Para cambiar credenciales: sha256('nueva_contraseña') en la consola del navegador.
 */
const ADMIN_USER_H = '2ec64195006618e33298ccfc2a7161940205873148a9a03f9b7a701e287b631b';
const ADMIN_HASH   = '6844168ed8cacd5b7ec99c675e0fa267fc93a988fed80366903a24f8e6336ae6';
const MAX_INTENTOS = 5, BLOQUEO_MS = 5 * 60 * 1000;

async function sha256(t) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
}
function obtenerIntentos() {
    const d = JSON.parse(localStorage.getItem('admin_lock') || '{"n":0,"t":0}');
    if (Date.now() - d.t > BLOQUEO_MS) { localStorage.removeItem('admin_lock'); return {n:0,t:0}; }
    return d;
}
function registrarIntento(ok) {
    if (ok) { localStorage.removeItem('admin_lock'); return; }
    const d = obtenerIntentos();
    localStorage.setItem('admin_lock', JSON.stringify({n: d.n+1, t: Date.now()}));
}
function mostrarError(msg) {
    const el = document.getElementById('admin-error');
    el.textContent = msg; el.style.display = 'block';
}
async function verificarAdmin() {
    const d = obtenerIntentos();
    if (d.n >= MAX_INTENTOS) { mostrarError('Acceso bloqueado.'); return; }
    const u = document.getElementById('admin-user').value.trim();
    const p = document.getElementById('admin-pass').value;
    if (await sha256(u) === ADMIN_USER_H && await sha256(p) === ADMIN_HASH) {
        registrarIntento(true);
        sessionStorage.setItem('admin_auth', 'ok');
        document.getElementById('admin-error').style.display = 'none';
        mostrarPanelAdmin();
    } else {
        registrarIntento(false);
        const r = MAX_INTENTOS - obtenerIntentos().n;
        mostrarError(r > 0 ? `Incorrecto. Intentos restantes: ${r}` : 'Bloqueado 5 min.');
    }
}
function mostrarPanelAdmin() {
    document.getElementById('admin-login-wrap').style.display = 'none';
    document.getElementById('admin-panel-wrap').style.display = 'block';
    cargarEstadisticas();
    cargarAnuncioActual();
}
function cerrarSesionAdmin() {
    sessionStorage.removeItem('admin_auth');
    document.getElementById('admin-login-wrap').style.display = 'block';
    document.getElementById('admin-panel-wrap').style.display = 'none';
    document.getElementById('admin-user').value = '';
    document.getElementById('admin-pass').value = '';
}
document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && document.getElementById('admin-login-wrap').style.display !== 'none')
        verificarAdmin();
});

/* ===== TABS ===== */
function adminTab(id, btn) {
    document.querySelectorAll('.atab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.atab').forEach(el => el.classList.remove('active'));
    document.getElementById('atab-' + id).style.display = 'block';
    btn.classList.add('active');
    if (id === 'estadisticas') cargarEstadisticas();
}

/* ===== ESTADÍSTICAS ===== */
function cargarEstadisticas() {
    const keys = [
        {k:'poas_negocios_extras', label:'Negocios extra', emoji:'🏪'},
        {k:'poas_empleos',         label:'Empleos',        emoji:'💼'},
        {k:'poas_eventos',         label:'Eventos',        emoji:'📅'},
        {k:'site_anuncio',         label:'Anuncio activo', emoji:'📢'},
    ];
    const grid = document.getElementById('admin-stats-grid');
    grid.innerHTML = keys.map(({k, label, emoji}) => {
        let val = localStorage.getItem(k), count = '—';
        try { const arr = JSON.parse(val); count = Array.isArray(arr) ? arr.length : (val ? '✔' : '✗'); }
        catch(e) { count = val ? '✔' : '✗'; }
        // Sanitizar count para evitar XSS desde localStorage
        const safeCount = String(count).replace(/[<>"'&]/g, c => ({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
        return `<div class="admin-stat-card"><span class="asc-emoji">${emoji}</span><span class="asc-count">${safeCount}</span><span class="asc-label">${label}</span></div>`;
    }).join('');
    let total = 0;
    for (let k in localStorage) { if (localStorage.hasOwnProperty(k)) total += (localStorage[k].length + k.length) * 2; }
    const kb = (total / 1024).toFixed(1);
    const pct = Math.min(100, (total / (5 * 1024 * 1024)) * 100).toFixed(1);
    document.getElementById('admin-storage-label').textContent = `localStorage: ${kb} KB / 5 MB (${pct}%)`;
    document.getElementById('admin-storage-fill').style.width = pct + '%';
    document.getElementById('admin-storage-fill').style.background = pct > 80 ? '#ff6b6b' : pct > 50 ? '#ffa94d' : '#69db7c';
}

/* ===== BACKUP ===== */
function exportarBackup() {
    const data = {};
    for (let k in localStorage) { if (localStorage.hasOwnProperty(k)) data[k] = localStorage[k]; }
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `poas_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    mostrarMensaje('backup-msg', '✅ Backup exportado.', 'green');
}
function importarBackup(input) {
    const file = input.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        try {
            const data = JSON.parse(e.target.result);
            Object.keys(data).forEach(k => localStorage.setItem(k, data[k]));
            mostrarMensaje('backup-msg', `✅ Importado: ${Object.keys(data).length} entradas.`, 'green');
            cargarEstadisticas();
        } catch(err) { mostrarMensaje('backup-msg', '❌ Archivo inválido.', 'red'); }
    };
    reader.readAsText(file);
}

/* ===== ANUNCIOS ===== */
function cargarAnuncioActual() {
    const txt = localStorage.getItem('site_anuncio');
    if (txt) { document.getElementById('anuncio-texto').value = txt; mostrarPreviewAnuncio(txt); }
}
function publicarAnuncio() {
    const txt = document.getElementById('anuncio-texto').value.trim();
    if (!txt) { document.getElementById('anuncio-msg').textContent = 'Escriba un mensaje.'; document.getElementById('anuncio-msg').style.display = 'block'; return; }
    localStorage.setItem('site_anuncio', txt);
    mostrarPreviewAnuncio(txt);
    document.getElementById('anuncio-msg').textContent = '✅ Anuncio publicado. Se mostrará en index.html al recargar.';
    document.getElementById('anuncio-msg').style.color = '#69db7c';
    document.getElementById('anuncio-msg').style.display = 'block';
}
function eliminarAnuncio() {
    localStorage.removeItem('site_anuncio');
    document.getElementById('anuncio-texto').value = '';
    document.getElementById('anuncio-preview').style.display = 'none';
    document.getElementById('anuncio-msg').textContent = '🗑️ Anuncio eliminado.';
    document.getElementById('anuncio-msg').style.color = '#ffa94d';
    document.getElementById('anuncio-msg').style.display = 'block';
}
function mostrarPreviewAnuncio(txt) {
    const el = document.getElementById('anuncio-preview');
    el.textContent = txt; el.style.display = 'block';
}

/* ===== SISTEMA ===== */
function recargarSitio() { location.reload(true); }
function limpiarCacheNegocios() {
    localStorage.removeItem('poas_negocios'); localStorage.removeItem('poas_negocios_extras'); localStorage.removeItem('NEGOCIOS_VERSION');
    mostrarMensaje('sistema-msg', '✅ Datos de negocios reseteados.', 'green'); cargarEstadisticas();
}
function limpiarCacheEmpleos() {
    localStorage.removeItem('poas_empleos');
    mostrarMensaje('sistema-msg', '✅ Datos de empleos reseteados.', 'green'); cargarEstadisticas();
}
function limpiarCacheEventos() {
    localStorage.removeItem('poas_eventos');
    mostrarMensaje('sistema-msg', '✅ Datos de eventos reseteados.', 'green'); cargarEstadisticas();
}
function limpiarTodoStorage() {
    if (!confirm('¿Limpiar TODO el localStorage? Esta acción no se puede deshacer.')) return;
    localStorage.clear();
    mostrarMensaje('sistema-msg', '⚠️ localStorage limpiado completamente.', 'orange'); cargarEstadisticas();
}
function copiarURL() {
    navigator.clipboard.writeText('https://cesarluiscr.github.io/poas-agua-y-fuego/').then(() => mostrarMensaje('sistema-msg', '✅ URL copiada.', 'green'));
}
function verStorage() {
    const pre = document.getElementById('storage-preview');
    if (pre.style.display !== 'none') { pre.style.display = 'none'; return; }
    const data = {};
    for (let k in localStorage) { if (localStorage.hasOwnProperty(k)) { try { data[k] = JSON.parse(localStorage[k]); } catch(e) { data[k] = localStorage[k]; } } }
    pre.textContent = JSON.stringify(data, null, 2);
    pre.style.display = 'block';
}
function imprimirPagina() { window.print(); }
function mostrarMensaje(id, msg, color) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.style.color = color === 'green' ? '#69db7c' : color === 'red' ? '#ff6b6b' : '#ffa94d';
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 3500);
}

/* ===== EVENT LISTENERS (reemplaza todos los onclick inline) ===== */
document.addEventListener('DOMContentLoaded', function() {
    // Login / logout
    const btnIngresar = document.getElementById('btn-ingresar');
    if (btnIngresar) btnIngresar.addEventListener('click', verificarAdmin);

    const btnSalir = document.getElementById('btn-salir');
    if (btnSalir) btnSalir.addEventListener('click', cerrarSesionAdmin);

    // Tabs — usa data-tab attribute
    document.querySelectorAll('.atab[data-tab]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            adminTab(this.dataset.tab, this);
        });
    });

    // Backup
    const btnExportar = document.getElementById('btn-exportar');
    if (btnExportar) btnExportar.addEventListener('click', exportarBackup);

    const inputImportar = document.getElementById('input-importar');
    if (inputImportar) inputImportar.addEventListener('change', function() { importarBackup(this); });

    // Anuncios
    const btnPublicar = document.getElementById('btn-publicar-anuncio');
    if (btnPublicar) btnPublicar.addEventListener('click', publicarAnuncio);

    const btnEliminar = document.getElementById('btn-eliminar-anuncio');
    if (btnEliminar) btnEliminar.addEventListener('click', eliminarAnuncio);

    // Sistema
    const sysMap = {
        'btn-recargar':       recargarSitio,
        'btn-reset-negocios': limpiarCacheNegocios,
        'btn-reset-empleos':  limpiarCacheEmpleos,
        'btn-reset-eventos':  limpiarCacheEventos,
        'btn-reset-todo':     limpiarTodoStorage,
        'btn-copiar-url':     copiarURL,
        'btn-ver-storage':    verStorage,
        'btn-imprimir':       imprimirPagina
    };
    Object.entries(sysMap).forEach(function([id, fn]) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    });
});

/* ===== AUTO-LOGIN si sesión activa ===== */
document.addEventListener('DOMContentLoaded', () => {
    const d = obtenerIntentos();
    if (d.n >= MAX_INTENTOS) {
        const r = Math.ceil((BLOQUEO_MS - (Date.now() - d.t)) / 60000);
        mostrarError(`Demasiados intentos fallidos. Intente en ${r} min.`);
        document.querySelectorAll('#admin-login-wrap input, #admin-login-wrap button.admin-btn-login').forEach(el => el.disabled = true);
    }
    if (sessionStorage.getItem('admin_auth') === 'ok') mostrarPanelAdmin();
});

