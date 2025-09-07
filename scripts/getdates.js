// Año dinámico en el footer
document.getElementById("currentyear").textContent = new Date().getFullYear();

// Última modificación del documento
document.getElementById("lastModified").textContent = `Last Modification: ${document.lastModified}`;
