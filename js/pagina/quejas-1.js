            // Filtro de categorías
            document.querySelectorAll('.qp-filter').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    document.querySelectorAll('.qp-filter').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    const cat = this.dataset.cat;
                    document.querySelectorAll('.qp-card').forEach(function(card) {
                        card.style.display = (cat === 'todas' || card.dataset.cat === cat) ? '' : 'none';
                    });
                });
            });
        
