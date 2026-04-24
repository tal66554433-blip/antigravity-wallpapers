const wallpapers = [
  {
    id: 1,
    title: 'בת האש ובן',
    category: 'cartoons',
    url: 'https://drive.google.com/uc?export=download&id=1gWbTVvLYQ5dX_E2YzZlwZNsShchnKgfn',
    description: 'רקע מרהיב של אלמנט האש והמים.'
  },
  {
    id: 2,
    title: "בלו וג'ול (ריו) 2",
    category: 'movies',
    url: 'https://drive.google.com/uc?export=download&id=1myZisjObrHDJsgX9zdqYZMhgJiBhRylH',
    description: 'צמד התוכים הכחולים מתוך הסרט ריו בסצנה צבעונית.'
  },
  {
    id: 3,
    title: 'בן וגוון',
    category: 'cartoons',
    url: 'https://drive.google.com/uc?export=download&id=1fnY9cbKozk1PQnLs456xP97Gxe5FqkKX',
    description: 'בן וגוון מתוך הסדרה בן 10.'
  },
  {
    id: 4,
    title: "בלו וג'ול (ריו) 1",
    category: 'movies',
    url: 'https://drive.google.com/uc?export=download&id=16_1dnBx4rwt-NuX3tDZIWbTgKfn3F0xV',
    description: 'בלו וגול ברגע של רומנטיקה טרופית.'
  },
  {
    id: 5,
    title: 'גוני ומייביס 1',
    category: 'movies',
    url: 'https://drive.google.com/uc?export=download&id=1oSotmPo5p2OqmNbAZiir7fF7-Zr3Eci3',
    description: 'מתוך מלון טרנסילבניה.'
  },
  {
    id: 6,
    title: 'גוני ומייביס 2',
    category: 'movies',
    url: 'https://drive.google.com/uc?export=download&id=1KVeO1wnRx_17nxpZAOPicwLyri2s_P1L',
    description: 'עוד רגע קסום ממלון טרנסילבניה.'
  },
  {
    id: 7,
    title: 'גוון וטרנט',
    category: 'cartoons',
    url: 'https://drive.google.com/uc?export=download&id=17AT5-7bzzrGdcr6fKwYWMwiDS6GualAq',
    description: 'מתוך אי-שרדות.'
  },
  {
    id: 8,
    title: 'גרו והמיניונים',
    category: 'movies',
    url: 'https://drive.google.com/uc?export=download&id=1su8njqy32PICpq1guti6yy5MhFEe367u',
    description: 'הנבל האהוב עלינו והחברים הצהובים שלו.'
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
