                (function () {
                    var codes = {0:['☀️','Despejado'],1:['🌤️','Mayormente despejado'],2:['⛅','Parcialmente nublado'],3:['☁️','Nublado'],45:['🌫️','Neblina'],48:['🌫️','Neblina'],51:['🌦️','Llovizna'],53:['🌦️','Llovizna'],55:['🌧️','Llovizna'],61:['🌧️','Lluvia'],63:['🌧️','Lluvia'],65:['🌧️','Lluvia fuerte'],66:['🌧️','Lluvia'],67:['🌧️','Lluvia'],71:['🌨️','Nieve'],80:['🌦️','Chubascos'],81:['🌧️','Chubascos'],82:['⛈️','Chubascos fuertes'],95:['⛈️','Tormenta'],96:['⛈️','Tormenta'],99:['⛈️','Tormenta']};
                    fetch('https://api.open-meteo.com/v1/forecast?latitude=10.198&longitude=-84.233&current=temperature_2m,weather_code')
                        .then(function (r) { return r.json(); })
                        .then(function (d) {
                            var c = d && d.current; if (!c) return;
                            var info = codes[c.weather_code] || ['🌡️', '—'];
                            document.getElementById('volcTemp').textContent = Math.round(c.temperature_2m) + '°C';
                            document.getElementById('volcEmoji').textContent = info[0];
                            document.getElementById('volcDesc').textContent = info[1];
                        })
                        .catch(function () { document.getElementById('volcDesc').textContent = 'Clima no disponible'; });
                })();
            
