// === Filtros ===
const marcaFiltro = document.getElementById("marcaFiltro");
const modeloFiltro = document.getElementById("modeloFiltro");
const precioFiltro = document.getElementById("precioFiltro");
const vehiculos = document.querySelectorAll(".vehiculo-card");


function aplicarFiltros() {
  const marca = marcaFiltro.value;
  const modelo = modeloFiltro.value;
  const precio = precioFiltro.value;

  vehiculos.forEach(card => {
    const cardMarca = card.dataset.marca;
    const cardModelo = card.dataset.modelo;
    const cardPrecio = parseInt(card.dataset.precio);

    let mostrar = true;

    if (marca && cardMarca !== marca) mostrar = false;
    if (modelo && cardModelo !== modelo) mostrar = false;

    if (precio) {
      if (precio === "0-100000" && cardPrecio > 100000) mostrar = false;
      if (precio === "100000-200000" && (cardPrecio < 100000 || cardPrecio > 200000)) mostrar = false;
      if (precio === "200000+" && cardPrecio < 200000) mostrar = false;
    }

    card.style.display = mostrar ? "block" : "none";
  });
}

marcaFiltro.addEventListener("change", aplicarFiltros);
modeloFiltro.addEventListener("change", aplicarFiltros);
precioFiltro.addEventListener("change", aplicarFiltros);

// === Panel de administrador ===
function abrirPanel() {
  document.getElementById("panelAdmin").style.display = "block";
}

function validarClave() {
  const clave = document.getElementById("claveAdmin").value;
  if (clave === "1111") {
    document.getElementById("panelContenido").style.display = "block";
  } else {
    alert("Contraseña incorrecta");
  }
}
