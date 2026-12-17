// Замените примеры на реальные места и ссылки на посты в вашем Telegram-канале
const places = [
  {
    name: "Пример: Кофейня у парка",
    category: "coffee",
    categoryLabel: "Кофейня",
    description: "Пряный латте, десерты и тёплый свет вечером после прогулки.",
    area: "Бостандыкский р-н",
    tgPost: "https://t.me/your_channel_name"
  },
  {
    name: "Пример: Ресторан с камином",
    category: "food",
    categoryLabel: "Ресторан",
    description: "Уютный зал для зимнего ужина компанией и сезонные блюда.",
    area: "Медеуский р-н",
    tgPost: "https://t.me/your_channel_name"
  },
  {
    name: "Пример: Вечерний променад",
    category: "walk",
    categoryLabel: "Зимний досуг",
    description: "Огни, горячие напитки навынос и атмосфера новогоднего города.",
    area: "Центр Алматы",
    tgPost: "https://t.me/your_channel_name"
  }
];

const grid = document.getElementById("places-grid");
const buttons = document.querySelectorAll(".filter-btn");

function renderPlaces(category = "all") {
  const filtered = category === "all"
    ? places
    : places.filter((item) => item.category === category);

  grid.innerHTML = filtered.map((place) => `
    <article class="card">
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
