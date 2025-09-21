// Año actual en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Última modificación
document.getElementById("lastModified").textContent = document.lastModified;

// Wind Chill Calculation
function calculateWindChill(temp, wind) {
  return (
    13.12 +
    0.6215 * temp -
    11.37 * Math.pow(wind, 0.16) +
    0.3965 * temp * Math.pow(wind, 0.16)
  ).toFixed(1);
}

// Valores estáticos (puedes cambiarlos)
const temp = parseFloat(document.getElementById("temp").textContent);
const wind = parseFloat(document.getElementById("wind").textContent);

if (temp <= 10 && wind > 4.8) {
  document.getElementById("windchill").textContent = `${calculateWindChill(
    temp,
    wind
  )} °C`;
} else {
  document.getElementById("windchill").textContent = "N/A";
}


