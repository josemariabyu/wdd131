const temples = [
  {
    name: "Salt Lake Temple",
    location: "Salt Lake City, Utah, USA",
    dedicated: "1893-04-06",
    area: 253000,
    image: "images/temple-SaltLakeCity.jpg"
  },
  {
    name: "Nauvoo Temple",
    location: "Nauvoo, Illinois, USA",
    dedicated: "2002-06-27",
    area: 54000,
    image: "images/nauvoo-illinois-temple.jpg"
  },
  {
    name: "Córdoba Argentina Temple",
    location: "Córdoba, Argentina",
    dedicated: "2015-05-17",
    area: 34369,
    image: "images/temple-cordoba.jpg"
  },
  {
    name: "Mesa Arizona Temple",
    location: "Mesa, Arizona, USA",
    dedicated: "1927-10-23",
    area: 113916,
    image: "images/mesa-arizona-temple.jpg"
  },
  {
    name: "Rome Italy Temple",
    location: "Rome, Italy",
    dedicated: "2019-03-10",
    area: 41010,
    image: "images/rome-italy-temple.jpg"
  },
  {
    name: "Provo Utah Temple",
    location: "Provo, Utah, USA",
    dedicated: "1972-02-09",
    area: 128325,
    image: "images/provo-utah-rock-canyon-temple.jpg"
  },
  {
    name: "Laie Hawaii Temple",
    location: "Laie, Hawaii, USA",
    dedicated: "1919-11-27",
    area: 42100,
    image: "images/laie-hawaii-temple.jpg"
  },
  {
    name: "San Diego California Temple",
    location: "San Diego, California, USA",
    dedicated: "1993-04-25",
    area: 72000,
    image: "images/san-diego-california-temple.jpg"
  },
  {
    name: "Paris France Temple",
    location: "Paris, France",
    dedicated: "2017-05-21",
    area: 44400,
    image: "images/paris-france-temple.jpg"
  }
];

// Función que construye cada tarjeta
function templeCard(temple) {
  return `
    <div class="card">
      <h2>${temple.name}</h2>
      <img src="${temple.image}" alt="${temple.name}" loading="lazy">
      <p><strong>Location:</strong> ${temple.location}</p>
      <p><strong>Dedicated:</strong> ${temple.dedicated}</p>
      <p><strong>Area:</strong> ${temple.area.toLocaleString()} sq ft</p>
    </div>
  `;
}

// Renderizador
function displayTemples(list) {
  const container = document.querySelector("#temples");
  container.innerHTML = list.map(templeCard).join("");
}

// Filtros
document.querySelector("#home").addEventListener("click", () => displayTemples(temples));
document.querySelector("#old").addEventListener("click", () =>
  displayTemples(temples.filter(t => new Date(t.dedicated).getFullYear() < 1900))
);
document.querySelector("#new").addEventListener("click", () =>
  displayTemples(temples.filter(t => new Date(t.dedicated).getFullYear() > 2000))
);
document.querySelector("#large").addEventListener("click", () =>
  displayTemples(temples.filter(t => t.area > 90000))
);
document.querySelector("#small").addEventListener("click", () =>
  displayTemples(temples.filter(t => t.area < 10000))
);

// Footer dinámico
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;

// Inicializar
displayTemples(temples);

// ===== Menú Hamburguesa =====
const menuBtn = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu ul");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
});
