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

// Mostrar formulario
function mostrarFormulario() {
  const form = document.getElementById("formVehiculo");
  form.style.display = form.style.display === "none" ? "block" : "none";
}

// Agregar vehículo
function agregarVehiculo() {
  const marca = document.getElementById("marca").value;
  const modelo = document.getElementById("modelo").value;
  const precio = document.getElementById("precio").value;
  const imagen = document.getElementById("imagen").value;

  // Crear tarjeta del vehículo
  const card = document.createElement("div");
  card.classList.add("vehiculo-card");
  card.dataset.marca = marca;
  card.dataset.modelo = modelo;
  card.dataset.precio = precio;

  card.innerHTML = `
    <img src="${imagen}" alt="${marca} ${modelo}" />
    <h3>${marca} ${modelo}</h3>
    <p>${precio} €</p>
  `;

  // Insertar en el inventario
  document.getElementById("vehiculos").appendChild(card);

  // Actualizar filtros si la marca o modelo no existen
  agregarFiltroSiNoExiste("marcaFiltro", marca);
  agregarFiltroSiNoExiste("modeloFiltro", modelo);

  // Limpiar formulario
  document.getElementById("formVehiculo").reset();
  alert("Vehículo agregado correctamente ✅");
}

// Agrega una opción al filtro si no existe
function agregarFiltroSiNoExiste(selectId, valor) {
  const select = document.getElementById(selectId);
  const opciones = Array.from(select.options).map(opt => opt.value);

  if (!opciones.includes(valor)) {
    const nuevaOpcion = document.createElement("option");
    nuevaOpcion.value = valor;
    nuevaOpcion.textContent = valor;
    select.appendChild(nuevaOpcion);
  }
}

// === FUNCIÓN PARA ELIMINAR UN VEHÍCULO (solo desde el panel de administrador) ===
function eliminarVehiculo() {
  const vehiculos = document.getElementById("vehiculos");
  const tarjetas = vehiculos.getElementsByClassName("vehiculo-card");

  if (tarjetas.length === 0) {
    alert("No hay vehículos para eliminar.");
    return;
  }

  const modeloAEliminar = prompt("Ingrese el modelo del vehículo que desea eliminar (ej: R8, M5, G63):");

  if (!modeloAEliminar) {
    alert("Operación cancelada.");
    return;
  }

  let eliminado = false;

  // Recorre todas las tarjetas para buscar coincidencias
  for (let i = tarjetas.length - 1; i >= 0; i--) {
    const modelo = tarjetas[i].dataset.modelo?.toLowerCase();
    if (modelo === modeloAEliminar.toLowerCase()) {
      tarjetas[i].remove();
      eliminado = true;
    }
  }

  if (eliminado) {
    alert(`Vehículo "${modeloAEliminar}" eliminado correctamente 🗑️`);
  } else {
    alert(`No se encontró ningún vehículo con el modelo "${modeloAEliminar}".`);
  }
}
