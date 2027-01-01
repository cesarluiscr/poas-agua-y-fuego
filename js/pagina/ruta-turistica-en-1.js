                (function () {
                    var codes = {0:['☀️','Clear'],1:['🌤️','Mostly clear'],2:['⛅','Partly cloudy'],3:['☁️','Cloudy'],45:['🌫️','Fog'],48:['🌫️','Fog'],51:['🌦️','Drizzle'],53:['🌦️','Drizzle'],55:['🌧️','Drizzle'],61:['🌧️','Rain'],63:['🌧️','Rain'],65:['🌧️','Heavy rain'],66:['🌧️','Rain'],67:['🌧️','Rain'],71:['🌨️','Snow'],80:['🌦️','Showers'],81:['🌧️','Showers'],82:['⛈️','Heavy showers'],95:['⛈️','Thunderstorm'],96:['⛈️','Thunderstorm'],99:['⛈️','Thunderstorm']};
                    fetch('https://api.open-meteo.com/v1/forecast?latitude=10.198&longitude=-84.233&current=temperature_2m,weather_code')
                        .then(function (r) { return r.json(); })
                        .then(function (d) {
                            var c = d && d.current; if (!c) return;
                            var info = codes[c.weather_code] || ['🌡️', '—'];
                            document.getElementById('volcTemp').textContent = Math.round(c.temperature_2m) + '°C';
                            document.getElementById('volcEmoji').textContent = info[0];
                            document.getElementById('volcDesc').textContent = info[1];
                        })
                        .catch(function () { document.getElementById('volcDesc').textContent = 'Weather unavailable'; });
                })();
            
