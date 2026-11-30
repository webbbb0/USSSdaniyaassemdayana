/* =====================================================================
   КАРТОЧКИ АРГУМЕНТОВ ДЛЯ ДЕБАТОВ (ПУТИ К ФОТО ИЗ IMMGENHER\)
   ===================================================================== */
const DEBATE_CARDS = [
  {
    number: "01",
    category: "language",
    categoryName: "Язык и школы",
    period: "1950–1980-е гг.",
    title: "Сокращение казахскоязычных школ",
    image: "IMMGENHER\\вуман.jpg",
    fact: "Во второй половине XX века в Казахской ССР, особенно в городах и промышленных центрах, росла доля школ с русским языком обучения, тогда как число школ с обучением на казахском языке сокращалось, а часы родного языка и литературы были ограниченными."
  },
  {
    number: "02",
    category: "ideology",
    categoryName: "Идеология",
    period: "II пол. XX в.",
    title: "Жёсткий идеологический контроль",
    image: "IMMGENHER\\ватафак.jpg",
    fact: "Учебные программы по истории, обществоведению, литературе и философии строились вокруг единых партийных установок; обсуждение спорных исторических событий и альтернативных взглядов в школе и вузе ограничивалось."
  },
  {
    number: "03",
    category: "inequality",
    categoryName: "Условия и аул",
    period: "1960–1980-е гг.",
    title: "Разрыв между городом и аулом",
    image: "IMMGENHER\\вуууууууууууууууууумае.jpg",
    fact: "В сельских районах и аулах Казахстана школы чаще сталкивались с нехваткой квалифицированных кадров, учебных пособий, лабораторий и оборудованных кабинетов по сравнению с крупными городскими центрами."
  },
  {
    number: "04",
    category: "ideology",
    categoryName: "Идеология",
    period: "Вузы и аспирантура",
    title: "Обязательные идеологические дисциплины",
    image: "IMMGENHER\\ватафак.jpg",
    fact: "Во всех высших учебных заведениях страны студенты независимо от будущей профессии сдавали экзамены по истории КПСС, марксистско-ленинской философии и научному коммунизму."
  },
  {
    number: "05",
    category: "inequality",
    categoryName: "Условия и аул",
    period: "1950–1980-е гг.",
    title: "Перегруженность школ и смены",
    image: "IMMGENHER\\вуман.jpg",
    fact: "Из-за быстрого роста населения и урбанизации в ряде регионов Казахстана школьные здания не успевали за потребностями, что приводило к занятиям в две и даже три смены и переполненным классам."
  },
  {
    number: "06",
    category: "language",
    categoryName: "Язык и школы",
    period: "1950–1980-е гг.",
    title: "Узкая трактовка региональной истории",
    image: "IMMGENHER\\вуууууууууууууууууумае.jpg",
    fact: "История Казахстана в советских курсах чаще подавалась как часть общесоюзного процесса с акцентом на присоединение и «освоение», при этом многие эпизоды национальной истории и судьбы деятелей освещались неполно."
  }
];

function toWebPath(rawPath) {
  return String(rawPath || '').replace(/\\/g, '/');
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function handleImageError(imgElement, titleText) {
  if (!imgElement) return;
  imgElement.onerror = null;
  const safeTitle = escapeXml(titleText || 'Материал дебатов');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#E6F4FB"/>
      <rect x="28" y="28" width="744" height="544" rx="12" fill="none" stroke="#1E6E96" stroke-width="2" stroke-dasharray="8 8"/>
      <text x="400" y="282" fill="#10202B" font-family="Georgia, serif" font-size="28" text-anchor="middle">${safeTitle}</text>
      <text x="400" y="324" fill="#455B6B" font-family="Arial, sans-serif" font-size="16" text-anchor="middle">Проверьте папку IMMGENHER рядом с index.html</text>
    </svg>`;
  imgElement.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

const heroImg = document.getElementById('heroImg');
if (heroImg) {
  heroImg.addEventListener('error', () => handleImageError(heroImg, 'Учебный класс'), { once: true });
  heroImg.src = toWebPath(heroImg.getAttribute('src'));
}

let currentFilter = 'all';
let searchQuery = '';
let currentModalIndex = 0;
let filteredList = [...DEBATE_CARDS];

const galleryGrid = document.getElementById('galleryGrid');
const allCountEl = document.getElementById('allCount');

function renderCards() {
  const q = searchQuery.trim().toLowerCase();
  filteredList = DEBATE_CARDS.filter(item => {
    const matchCategory = currentFilter === 'all' || item.category === currentFilter;
    const matchSearch = !q ||
      item.title.toLowerCase().includes(q) ||
      item.fact.toLowerCase().includes(q) ||
      item.categoryName.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (allCountEl) {
    allCountEl.textContent = DEBATE_CARDS.length;
  }
  if (!galleryGrid) return;

  galleryGrid.innerHTML = '';

  if (!filteredList.length) {
    galleryGrid.innerHTML = '<p style="color:var(--text-muted)">По вашему запросу карточек не найдено.</p>';
    return;
  }

  filteredList.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${Math.min(idx * 0.06, 0.35)}s`;
    card.innerHTML = `
      <div class="card-thumb">
        <img alt="" loading="lazy">
        <span class="card-badge">АРГУМЕНТ №${escapeXml(item.number)}</span>
      </div>
      <div class="card-body">
        <div class="card-meta">
          <span>${escapeXml(item.categoryName)}</span>
          <span>${escapeXml(item.period)}</span>
        </div>
        <h3 class="card-title">${escapeXml(item.title)}</h3>
        <p class="card-excerpt">${escapeXml(item.fact)}</p>
        <div class="card-footer">
          <span>Исторический факт</span>
          <b class="card-action">Открыть ↗</b>
        </div>
      </div>
    `;

    const img = card.querySelector('img');
    img.alt = item.title;
    img.addEventListener('error', () => handleImageError(img, item.title), { once: true });
    img.src = toWebPath(item.image);

    card.addEventListener('click', () => openModal(idx));
    galleryGrid.appendChild(card);
  });
}

document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderCards();
  });
});

document.getElementById('searchInput')?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCards();
});

// МОДАЛЬНОЕ ОКНО
const modal = document.getElementById('exhibitModal');
const modalImg = document.getElementById('modalImg');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalFact = document.getElementById('modalFact');

function openModal(index) {
  currentModalIndex = index;
  const item = filteredList[currentModalIndex];
  if (!item || !modal) return;

  modalImg.onerror = () => handleImageError(modalImg, item.title);
  modalImg.src = toWebPath(item.image);
  modalImg.alt = item.title;

  modalMeta.textContent = `${item.categoryName} · АРГУМЕНТ №${item.number} · ${item.period}`;
  modalTitle.textContent = item.title;
  modalFact.textContent = item.fact;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalBackdrop')?.addEventListener('click', closeModal);

document.getElementById('prevExhibit')?.addEventListener('click', () => {
  if (!filteredList.length) return;
  openModal((currentModalIndex - 1 + filteredList.length) % filteredList.length);
});

document.getElementById('nextExhibit')?.addEventListener('click', () => {
  if (!filteredList.length) return;
  openModal((currentModalIndex + 1) % filteredList.length);
});

document.addEventListener('keydown', (e) => {
  if (!modal || !modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') document.getElementById('prevExhibit')?.click();
  if (e.key === 'ArrowRight') document.getElementById('nextExhibit')?.click();
});

document.getElementById('copyFact')?.addEventListener('click', () => {
  const item = filteredList[currentModalIndex];
  if (!item || !navigator.clipboard) return;
  const payload = `${item.title} (${item.period})\nФакт: ${item.fact}`;
  navigator.clipboard.writeText(payload).then(() => {
    showToast('Факт скопирован');
  }).catch(() => {
    showToast('Не удалось скопировать текст');
  });
});

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = percent + '%';
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));

renderCards();