    function renderAnuncioBanner() {
        const bar = document.getElementById('site-anuncio-bar');
        const txt = localStorage.getItem('site_anuncio');
        if (txt) {
            const span = document.createElement('span');
            span.textContent = txt;
            const btn = document.createElement('button');
            btn.textContent = '×';
            btn.setAttribute('aria-label', 'Cerrar anuncio');
            btn.style.cssText = 'background:none;border:none;color:inherit;font-size:1.2rem;cursor:pointer;margin-left:auto';
            btn.onclick = () => bar.style.display = 'none';
            bar.innerHTML = '';
            bar.appendChild(span);
            bar.appendChild(btn);
            bar.style.display = 'flex';
        } else {
            bar.style.display = 'none';
        }
    }
    document.addEventListener('DOMContentLoaded', renderAnuncioBanner);
    
