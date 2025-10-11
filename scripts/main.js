// Menú responsive
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Destinos dinámicos
const destinos = [
  { nombre: 'Valle de Calamuchita', img: 'images/calamuchita.jpg' },
  { nombre: 'Los Gigantes', img: 'images/los-gigantes.jpg' },
  { nombre: 'Villa General Belgrano', img: 'images/villa-gb.jpg' }
];

const contenedor = document.getElementById('destinos-container');
destinos.forEach(destino => {
  const card = `
    <div class="card">
      <img src="${destino.img}" alt="${destino.nombre}" loading="lazy">
      <h3>${destino.nombre}</h3>
    </div>
  `;
  contenedor.innerHTML += card;
});

// Newsletter con localStorage
const form = document.getElementById('newsletter-form');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', e => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;

  localStorage.setItem('usuario', JSON.stringify({ nombre, correo }));

  mensaje.textContent = `¡Gracias por suscribirte, ${nombre}!`;
  form.reset();
});
