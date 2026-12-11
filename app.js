const hora = new Date().getHours();
const saludo = hora < 12 ? "Buenos días" : hora < 18 ? "Buenas tardes" : "Buenas noches";
document.getElementById("saludo").textContent = saludo + " 👋";
document.getElementById("fecha").textContent =
  new Date().toLocaleDateString("es-CO", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
