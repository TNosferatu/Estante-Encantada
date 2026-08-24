// ============================================
// Estante Encantada — lógica do app
// ============================================

const STORAGE_KEY = "estante-encantada-reviews";

const AGE_LABELS = {
  crianca: "Crianças",
  adolescente: "Adolescentes",
  adulto: "Adultos",
};

const SEED_DATA = [
  {
    id: crypto.randomUUID(),
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    ageGroup: "adolescente",
    rating: 5,
    comment: "Linguagem simples, mas as reflexões sobre perda e sentido da vida rendem mais para quem já é adolescente.",
    date: "2024-03-02",
  },
  {
    id: crypto.randomUUID(),
    title: "A Bolsa Amarela",
    author: "Lygia Bojunga",
    ageGroup: "crianca",
    rating: 4,
    comment: "Ótimo para a infância: fala de sonhos e desejos de um jeito acolhedor e com humor.",
    date: "2024-05-14",
  },
  {
    id: crypto.randomUUID(),
    title: "O Diário de Anne Frank",
    author: "Anne Frank",
    ageGroup: "adulto",
    rating: 5,
    comment: "Tema histórico pesado; recomendo para adultos ou com acompanhamento próximo de um adulto.",
    date: "2024-06-20",
  },
];

// ---- state ----
let reviews = loadReviews();
let currentFilter = "todos";
let currentSearch = "";
let selectedRating = 0;

// ---- dom refs ----
const form = document.getElementById("reviewForm");
const grid = document.getElementById("reviewsGrid");
const emptyState = document.getElementById("emptyState");
const formError = document.getElementById("formError");
const starButtons = document.querySelectorAll(".star");
const ratingInput = document.getElementById("rating");
const filterGroup = document.getElementById("filterGroup");
const searchInput = document.getElementById("search");
const statTotal = document.getElementById("statTotal");
const statAvg = document.getElementById("statAvg");

// ---- storage helpers ----
function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn("Não foi possível ler o localStorage:", err);
  }
  return SEED_DATA;
}

function saveReviews() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch (err) {
    console.warn("Não foi possível salvar no localStorage:", err);
  }
}

// ---- star rating input ----
starButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRating = Number(btn.dataset.value);
    ratingInput.value = selectedRating;
    updateStarDisplay();
  });
});

function updateStarDisplay() {
  starButtons.forEach((btn) => {
    const value = Number(btn.dataset.value);
    const filled = value <= selectedRating;
    btn.classList.toggle("is-filled", filled);
    btn.setAttribute("aria-checked", String(filled && value === selectedRating));
  });
}

// ---- form submit ----
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const ageGroup = document.getElementById("ageGroup").value;
  const comment = document.getElementById("comment").value.trim();

  if (!title || !author || !ageGroup || !comment || selectedRating === 0) {
    formError.textContent = "Preencha todos os campos e escolha uma nota antes de carimbar.";
    formError.hidden = false;
    return;
  }

  formError.hidden = true;

  const newReview = {
    id: crypto.randomUUID(),
    title,
    author,
    ageGroup,
    rating: selectedRating,
    comment,
    date: new Date().toISOString().slice(0, 10),
  };

  reviews.unshift(newReview);
  saveReviews();
  render();

  form.reset();
  selectedRating = 0;
  updateStarDisplay();
  document.getElementById("title").focus();
});

// ---- delete ----
function deleteReview(id) {
  reviews = reviews.filter((review) => review.id !== id);
  saveReviews();
  render();
}

// ---- filters & search ----
filterGroup.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.toggle("is-active", b === btn));
  render();
});

searchInput.addEventListener("input", (event) => {
  currentSearch = event.target.value.trim().toLowerCase();
  render();
});

// ---- rendering ----
function getFilteredReviews() {
  return reviews.filter((review) => {
    const matchesFilter = currentFilter === "todos" || review.ageGroup === currentFilter;
    const matchesSearch =
      !currentSearch ||
      review.title.toLowerCase().includes(currentSearch) ||
      review.author.toLowerCase().includes(currentSearch);
    return matchesFilter && matchesSearch;
  });
}

function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += i <= rating ? "★" : '<span class="empty">★</span>';
  }
  return html;
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function render() {
  const filtered = getFilteredReviews();

  grid.innerHTML = filtered
    .map((review) => {
      const ageLabel = AGE_LABELS[review.ageGroup] || review.ageGroup;
      return `
        <article class="review-card">
          <div class="review-card__top">
            <div>
              <h3>${escapeHTML(review.title)}</h3>
              <p class="author">${escapeHTML(review.author)}</p>
            </div>
            <span class="stamp stamp--${review.ageGroup}">${ageLabel}</span>
          </div>
          <div class="stars" aria-label="Nota ${review.rating} de 5">${renderStars(review.rating)}</div>
          <p class="comment">${escapeHTML(review.comment)}</p>
          <div class="review-card__footer">
            <span class="review-date">${formatDate(review.date)}</span>
            <button class="delete-btn" data-id="${review.id}">remover</button>
          </div>
        </article>
      `;
    })
    .join("");

  emptyState.hidden = filtered.length !== 0;

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteReview(btn.dataset.id));
  });

  updateStats();
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

function updateStats() {
  statTotal.textContent = reviews.length;
  if (reviews.length === 0) {
    statAvg.textContent = "–";
    return;
  }
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  statAvg.textContent = avg.toFixed(1);
}

// ---- init ----
render();
