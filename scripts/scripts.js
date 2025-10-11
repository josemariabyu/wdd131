// Datos de destinos y comidas
const destinos = [
  { id: 1, nombre: "Valle de Punilla", desc: "Villa Carlos Paz, Cosquín y La Falda.", img: "images/punilla.webp", popular: true },
  { id: 2, nombre: "Traslasierra", desc: "Montañas, ríos y pueblos tranquilos.", img: "images/traslasierra.webp", popular: true },
  { id: 3, nombre: "Calamuchita", desc: "Embalses y cervezas artesanales.", img: "images/calamuchita.webp", popular: false }
];

const comidas = [
  { id: 1, nombre: "Empanadas Cordobesas", desc: "Clásicas y jugosas.", img: "images/empanadas.webp" },
  { id: 2, nombre: "Cabrito al horno", desc: "Delicia serrana.", img: "images/cabrito.webp" },
  { id: 3, nombre: "Alfajores", desc: "Dulce tradición.", img: "images/alfajores.webp" }
];

// Render dinámico con template literals
function renderCards(data, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = data.map(item => `
    <article class="card" data-id="${item.id}">
      <img src="${item.img}" alt="${item.nombre}" loading="lazy">
      <h3>${item.nombre}</h3>
      <p>${item.desc}</p>
      <button class="saveBtn">Guardar</button>
    </article>
  `).join('');
}

// Guardar favoritos en localStorage
function saveItem(id, list) {
  const found = list.find(item => item.id === id);
  if (!found) return;
  const key = 'favoritos';
  const saved = JSON.parse(localStorage.getItem(key)) || [];
  if (!saved.some(e => e.id === found.id)) {
    saved.push(found);
    localStorage.setItem(key, JSON.stringify(saved));
    alert(`${found.nombre} guardado en favoritos.`);
  } else {
    alert(`${found.nombre} ya está guardado.`);
  }
}

// Toggle menú
function toggleMenu() {
  const btn = document.getElementById('btnMenu');
  const nav = document.getElementById('mainNav');
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!expanded));
  nav.setAttribute('aria-hidden', expanded ? 'true' : 'false');
  nav.style.display = expanded ? 'none' : 'block';
}

// Formulario newsletter
function handleNewsletter(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('formMessage');

  if (!name || !email) return msg.textContent = 'Por favor completá todos los campos.';
  const validEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  if (!validEmail) return msg.textContent = 'Email inválido.';

  const subs = JSON.parse(localStorage.getItem('subs')) || [];
  subs.push({ name, email, date: new Date().toISOString() });
  localStorage.setItem('subs', JSON.stringify(subs));

  msg.textContent = `Gracias ${name}, tu suscripción fue registrada.`;
  e.target.reset();
}

// Lazy loading adicional con IntersectionObserver
function setupLazyLoading() {
  const imgs = document.querySelectorAll('img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) io.unobserve(entry.target);
      });
    });
    imgs.forEach(img => io.observe(img));
  }
}

// Eventos globales
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cards')) renderCards(destinos, 'cards');
  if (document.getElementById('attractions')) renderCards(destinos, 'attractions');
  if (document.getElementById('foodList')) renderCards(comidas, 'foodList');

  document.body.addEventListener('click', e => {
    if (e.target.matches('.saveBtn')) {
      const card = e.target.closest('.card');
      const id = parseInt(card.dataset.id);
      saveItem(id, destinos.concat(comidas));
    }
  });

  const form = document.getElementById('newsletterForm');
  if (form) form.addEventListener('submit', handleNewsletter);

  const btn = document.getElementById('btnMenu');
  if (btn) btn.addEventListener('click', toggleMenu);

  setupLazyLoading();
});
