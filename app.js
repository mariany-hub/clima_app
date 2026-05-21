const DAYS_ES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

const elements = {
  input: document.getElementById('city-input'),
  searchBtn: document.getElementById('search-btn'),
  weatherCard: document.getElementById('weather-card'),
  loading: document.getElementById('loading'),
  errorMsg: document.getElementById('error-msg'),
  cityName: document.getElementById('city-name'),
  tempMain: document.getElementById('temp-main'),
  feelsLike: document.getElementById('feels-like'),
  description: document.getElementById('description'),
  humidity: document.getElementById('humidity'),
  wind: document.getElementById('wind'),
  pressure: document.getElementById('pressure'),
  visibility: document.getElementById('visibility'),
  cloudcover: document.getElementById('cloudcover'),
  uv: document.getElementById('uv'),
  forecastList: document.getElementById('forecast-list'),
};

async function fetchWeather(city) {
  showLoading(true);
  hideError();
  elements.weatherCard.classList.add('hidden');

  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('No se pudo obtener el clima');
    const data = await res.json();
    renderWeather(data, city);
  } catch (err) {
    showError('No se encontró la ciudad o hubo un error de red. Intenta con otro nombre.');
  } finally {
    showLoading(false);
  }
}

function renderWeather(data, city) {
  const current = data.current_condition[0];
  const area = data.nearest_area[0];

  const areaName = area.areaName[0].value;
  const country = area.country[0].value;
  elements.cityName.textContent = `${areaName}, ${country}`;

  elements.tempMain.textContent = `${current.temp_C}°C`;
  elements.feelsLike.textContent = `Sensación térmica: ${current.FeelsLikeC}°C`;
  elements.description.textContent = current.weatherDesc[0].value;

  elements.humidity.textContent = `${current.humidity}%`;
  elements.wind.textContent = `${current.windspeedKmph} km/h ${current.winddir16Point}`;
  elements.pressure.textContent = `${current.pressure} hPa`;
  elements.visibility.textContent = `${current.visibility} km`;
  elements.cloudcover.textContent = `${current.cloudcover}%`;
  elements.uv.textContent = current.uvIndex;

  renderForecast(data.weather);
  elements.weatherCard.classList.remove('hidden');
}

function renderForecast(days) {
  elements.forecastList.innerHTML = '';

  days.forEach((day) => {
    const date = new Date(day.date + 'T12:00:00');
    const dayName = DAYS_ES[date.getDay()];
    const desc = day.hourly[4]?.weatherDesc[0]?.value || '';

    const div = document.createElement('div');
    div.className = 'forecast-day';
    div.innerHTML = `
      <span class="day">${dayName}</span>
      <span class="forecast-desc">${desc}</span>
      <span class="temps">
        ${day.maxtempC}°C
        <span class="min-temp">${day.mintempC}°C</span>
      </span>
    `;
    elements.forecastList.appendChild(div);
  });
}

function showLoading(show) {
  elements.loading.classList.toggle('hidden', !show);
}

function showError(msg) {
  elements.errorMsg.textContent = msg;
  elements.errorMsg.classList.remove('hidden');
}

function hideError() {
  elements.errorMsg.classList.add('hidden');
}

elements.searchBtn.addEventListener('click', () => {
  const city = elements.input.value.trim();
  if (city) fetchWeather(city);
});

elements.input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const city = elements.input.value.trim();
    if (city) fetchWeather(city);
  }
});

// Carga inicial
fetchWeather('Caracas');
