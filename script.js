const TG_CHANNEL = "almaty_map";
const TG_URL = `https://t.me/${TG_CHANNEL}`;

const places = [
  {
    name: "Пример: Кофейня у парка",
    category: "coffee",
    categoryLabel: "Кофейня",
    description: "Пряный латте, десерты и тёплый свет вечером после прогулки.",
    area: "Бостандыкский р-н",
    tgPost: TG_URL
  },
  {
    name: "Пример: Ресторан с камином",
    category: "food",
    categoryLabel: "Ресторан",
    description: "Уютный зал для зимнего ужина компанией и сезонные блюда.",
    area: "Медеуский р-н",
    tgPost: TG_URL
  },
  {
    name: "Пример: Вечерний променад",
    category: "walk",
    categoryLabel: "Зимний досуг",
    description: "Огни, горячие напитки навынос и атмосфера новогоднего города.",
    area: "Центр Алматы",
    tgPost: TG_URL
  }
];

const grid = document.getElementById("places-grid");
const buttons = document.querySelectorAll(".filter-btn");

function renderPlaces(category = "all") {
  const filtered = category === "all"
    ? places
    : places.filter((item) => item.category === category);

  grid.innerHTML = filtered.map((place, index) => `
    <article class="card" style="animation-delay: ${index * 0.08}s">
      <div>
        <span class="card-tag">${place.categoryLabel}</span>
        <h3>${place.name}</h3>
        <p>${place.description}</p>
      </div>
      <div class="card-meta">
        <span>${place.area}</span>
        <a class="card-link" href="${place.tgPost}" target="_blank" rel="noopener">Обзор в ТГ →</a>
      </div>
    </article>
  `).join("");
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderPlaces(btn.dataset.category);
  });
});

renderPlaces();

// Погода в Алматы на 7 дней (Open-Meteo, бесплатно и без ключа)
async function loadAlmatyWeather() {
  const container = document.getElementById("weather-grid");
  try {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=43.2567&longitude=76.9286&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FAlmaty&forecast_days=7";
    const res = await fetch(url);
    const data = await res.json();

    const days = data.daily.time;
    const maxTemps = data.daily.temperature_2m_max;
    const minTemps = data.daily.temperature_2m_min;

    container.innerHTML = days.map((dateStr, i) => {
      const date = new Date(dateStr + "T12:00:00");
      const label = i === 0
        ? "Сегодня"
        : date.toLocaleDateString("ru-RU", { weekday: "short", day: "numeric" });
      const max = Math.round(maxTemps[i]);
      const min = Math.round(minTemps[i]);
      const signMax = max > 0 ? `+${max}` : `${max}`;
      const signMin = min > 0 ? `+${min}` : `${min}`;

      return `
        <div class="weather-card">
          <div class="weather-day">${label}</div>
          <div class="weather-temp">${signMax}°C</div>
          <div class="weather-night">ночью ${signMin}°C</div>
        </div>
      `;
    }).join("");
  } catch (err) {
    container.innerHTML = `<p class="weather-loading">Не удалось загрузить прогноз погоды.</p>`;
  }
}

loadAlmatyWeather();

// Анимация падающего снега
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let width, height, flakes;

function initSnow() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1,
    d: Math.random() * 1 + 0.5,
    s: Math.random() * 0.6 - 0.3
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.beginPath();
  flakes.forEach((f) => {
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  });
  ctx.fill();

  flakes.forEach((f) => {
    f.y += f.d;
    f.x += f.s;
    if (f.y > height) {
      f.y = -5;
      f.x = Math.random() * width;
    }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  });

  requestAnimationFrame(drawSnow);
}

window.addEventListener("resize", initSnow);
initSnow();
drawSnow();
