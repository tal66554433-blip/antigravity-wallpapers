const wallpapers = [
  {
    id: 1,
    title: 'יער טרופי',
    category: 'nature',
    url: './public/wallpapers/nature.png',
    description: 'קרני שמש חודרות מבעד לעלווה ביער טרופי עבות.'
  },
  {
    id: 2,
    title: 'זרימה מופשטת',
    category: 'abstract',
    url: './public/wallpapers/abstract.png',
    description: 'שילוב יוקרתי של כחול עמוק וזהב בתנועה נוזלית.'
  },
  {
    id: 3,
    title: 'ערפילית קוסמית',
    category: 'space',
    url: './public/wallpapers/space.png',
    description: 'מבט אל מעמקי החלל, צבעים חיים ואינספור כוכבים.'
  },
  {
    id: 4,
    title: 'גיאומטריה ניאון',
    category: 'amoled',
    url: './public/wallpapers/amoled.png',
    description: 'רקע שחור מושלם עם קווים גיאומטריים זוהרים בטכנולוגיית AMOLED.'
  }
];

const grid = document.getElementById('wallpaper-grid');
const modal = document.getElementById('wallpaper-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDownload = document.getElementById('modal-download');
const closeBtn = document.querySelector('.close-modal');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderWallpapers(category = 'all') {
  grid.innerHTML = '';
  
  const filtered = category === 'all' 
    ? wallpapers 
    : wallpapers.filter(w => w.category === category);

  filtered.forEach(w => {
    const card = document.createElement('div');
    card.className = 'wallpaper-card glass';
    card.innerHTML = `
      <img src="${w.url}" alt="${w.title}" loading="lazy">
      <div class="wallpaper-overlay">
        <div class="wallpaper-info">
          <h3>${w.title}</h3>
          <p>${w.category.toUpperCase()}</p>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openModal(w));
    grid.appendChild(card);
  });
}

function openModal(wallpaper) {
  modalImg.src = wallpaper.url;
  modalTitle.innerText = wallpaper.title;
  modalDownload.href = wallpaper.url;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWallpapers(btn.dataset.category);
  });
});

// Initial Render
renderWallpapers();
