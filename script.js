
const SUPABASE_URL = 'https://xdhuzlqsefdcimlzraxg.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_xR7qc-wKXvSJJxagwsSfUw_82zDtFDK';

const { createClient } = supabase;
const db = createClient(https://xdhuzlqsefdcimlzraxg.supabase.co/rest/v1/, sb_publishable_xR7qc-wKXvSJJxagwsSfUw_82zDtFDK);

// البحث والتصنيف
const search = document.getElementById('search');
const genre = document.getElementById('genre');
const cardsContainer = document.getElementById('cards');
const empty = document.getElementById('empty');

let allSeries = [];

function filter() {
  const q = search.value.trim().toLowerCase();
  const g = genre.value;
  let count = 0;

  document.querySelectorAll('.series-card').forEach(card => {
    const title = (card.dataset.title || '').toLowerCase();
    const ok = title.includes(q) &&
      (g === 'all' || card.dataset.genre === g);

    card.style.display = ok ? '' : 'none';
    if (ok) count++;
  });

  empty.hidden = count !== 0;
}

search.addEventListener('input', filter);
genre.addEventListener('change', filter);

// نافذة التفاصيل
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');

function close() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}

document.getElementById('close').addEventListener('click', close);

modal.addEventListener('click', e => {
  if (e.target === modal) close();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') close();
});

document.querySelector('.search-toggle').addEventListener('click', () => {
  document.getElementById('series').scrollIntoView({ behavior: 'smooth' });
  search.focus();
});

// جلب المسلسلات من Supabase
async function loadSeries() {
  try {
    const { data, error } = await db
      .from('series')
      .select('*')
    .eq('published', true)
.order('created_at', { ascending: false });

    if (error) throw error;

    allSeries = data || [];

    if (allSeries.length === 0) return;

    cardsContainer.innerHTML = '';

    allSeries.forEach(series => {
      const card = document.createElement('article');
      card.className = 'series-card';
      card.dataset.title = series.title || '';
      card.dataset.genre = series.genre || 'دراما';

      const poster = document.createElement('div');
poster.className = 'poster p1';

const posterImage = document.createElement('img');
posterImage.src = series.poster_url || 'https://xdhuzlqsefdcimlzraxg.supabase.co/storage/v1/object/public/series-posters/al-madina-al-baida.jpg.jpeg';
posterImage.alt = series.title || '';
posterImage.style.width = '100%';
posterImage.style.height = '100%';
posterImage.style.objectFit = 'cover';

poster.appendChild(posterImage);
if (serieshttps://xdhuzlqsefdcimlzraxg.supabase.co/storage/v1/object/public/series-posters/al-madina-al-baida.jpg.jpeg) {
 poster.className = 'poster p1';

poster.style.setProperty(
  'background-image',
  'url("https://xdhuzlqsefdcimlzraxg.supabase.co/storage/v1/object/public/series-posters/al-madina-al-baida.jpg.jpeg")',
  'important'
);
poster.style.backgroundSize = 'cover';
poster.style.backgroundPosition = 'center';
      const posterTitle = document.createElement('span');
      posterTitle.className = 'poster-title';
      posterTitle.textContent = series.title || '';

      poster.appendChild(posterTitle);

      const info = document.createElement('div');
      info.className = 'card-info';

      const details = document.createElement('div');
      const heading = document.createElement('h3');
      heading.textContent = series.title || '';

      const description = document.createElement('p');
      description.textContent = series.genre || 'دراما';

      details.append(heading, description);

      const button = document.createElement('button');
      button.className = 'more';
      button.textContent = 'التفاصيل ↗';

      button.addEventListener('click', () => {
        modalTitle.textContent = series.title || '';
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
      });

      info.append(details, button);
      card.append(poster, info);
      cardsContainer.appendChild(card);
    });

    filter();

  } catch (error) {
    console.error('Supabase error:', error.message);
  }
}

loadSeries();
