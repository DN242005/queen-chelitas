// ======================================================
// BEBIDAS DEL SISTEMA
// ======================================================
const bebidas = [
  {
    nombre: "Michelada",
    descripcion: "Cerveza preparada con limón y salsas.",
    precio: 50,
    img: "miche.jpg"
  },
  {
    nombre: "Azulito",
    descripcion: "Vodka + curaçao azul + limón.",
    precio: 60,
    img: "azulito.jpg"
  },
  {
    nombre: "Cantarito",
    descripcion: "Tequila + jugo de cítricos.",
    precio: 70,
    img: "cantarito.jpg"
  },
  {
    nombre: "Barbie Queen",
    descripcion: "Vodka rosa + fresa dulce.",
    precio: 65,
    img: "barbie.jpg"
  }
];

let carrito = [];
let totalArticulosBtn = 0;

const bebidasList = document.getElementById("bebidas-list");
const btnPagar = document.getElementById("btn-pagar");

// ======================================================
// CATÁLOGO
// ======================================================
bebidas.forEach((b, i) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${b.img}">
    <h3>${b.nombre}</h3>
    <p>${b.descripcion}</p>
    <strong>$${b.precio}</strong>
    <button onclick="agregar(${i})">Agregar</button>
  `;
  bebidasList.appendChild(card);
});

// ======================================================
// CARRITO
// ======================================================
function agregar(i) {
  carrito.push(bebidas[i]);
  totalArticulosBtn++;

  btnPagar.style.display = "block";
  btnPagar.textContent = `Pagar (${totalArticulosBtn})`;
}

// ======================================================
// PANTALLA DE PAGO
// ======================================================
btnPagar.addEventListener("click", mostrarPago);

function mostrarPago() {
  document.getElementById("home-screen").classList.add("hidden");
  document.getElementById("pago-screen").classList.remove("hidden");
  renderResumen();
}

// ======================================================
// RENDER RESUMEN (X EN LA ESQUINA)
// ======================================================
function renderResumen() {
  const resumen = document.getElementById("resumen-carrito");
  resumen.innerHTML = "";

  const agrupado = {};
  carrito.forEach(b => {
    if (!agrupado[b.nombre]) {
      agrupado[b.nombre] = { precio: b.precio, cantidad: 0 };
    }
    agrupado[b.nombre].cantidad++;
  });

  let total = 0;

  Object.keys(agrupado).forEach(nombre => {
    const item = agrupado[nombre];
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    resumen.innerHTML += `
      <div class="resumen-item" style="position:relative;">
        <button
          onclick="eliminarBebida('${nombre}')"
          style="
            position:absolute;
            top:8px;
            right:10px;
            border:none;
            background:transparent;
            font-size:18px;
            font-weight:bold;
            color:#666;
            cursor:pointer;
          "
          title="Eliminar"
        >×</button>

        <strong>${nombre}</strong><br>
        Cantidad: ${item.cantidad}<br>
        Importe: $${subtotal}
      </div>
    `;
  });

  document.getElementById("total-pago").textContent = total;
}

// ======================================================
// ELIMINAR BEBIDA
// ======================================================
function eliminarBebida(nombre) {
  const index = carrito.findIndex(b => b.nombre === nombre);
  if (index !== -1) {
    carrito.splice(index, 1);
    totalArticulosBtn--;
  }

  if (carrito.length === 0) {
    btnPagar.style.display = "none";
  } else {
    btnPagar.textContent = `Pagar (${totalArticulosBtn})`;
  }

  renderResumen();
}

// ======================================================
// CAMBIO
// ======================================================
document.getElementById("monto-recibido").addEventListener("input", () => {
  const total = Number(document.getElementById("total-pago").textContent);
  const pago = Number(document.getElementById("monto-recibido").value);
  const cambio = pago > total ? pago - total : 0;
  document.getElementById("cambio-pago").textContent = cambio;
});

// ======================================================
// VOLVER (NO BORRA)
// ======================================================
document.getElementById("btn-regresar").addEventListener("click", () => {
  document.getElementById("pago-screen").classList.add("hidden");
  document.getElementById("home-screen").classList.remove("hidden");
});

// ======================================================
// FINALIZAR COMPRA
// ======================================================
document.getElementById("btn-finalizar-compra").addEventListener("click", () => {
  if (carrito.length === 0) return alert("No hay productos en la compra");

  generarTicket();
  limpiarCompra();

  document.getElementById("pago-screen").classList.add("hidden");
  document.getElementById("home-screen").classList.remove("hidden");
});

// ======================================================
// LIMPIAR COMPRA
// ======================================================
function limpiarCompra() {
  carrito = [];
  totalArticulosBtn = 0;

  btnPagar.style.display = "none";
  document.getElementById("resumen-carrito").innerHTML = "";
  document.getElementById("total-pago").textContent = "0";
  document.getElementById("monto-recibido").value = "";
  document.getElementById("cambio-pago").textContent = "0";
}

// ======================================================
// GENERAR TICKET (LOGO CORRECTO PARA MÓVIL)
// ======================================================
function generarTicket() {
  const total = Number(document.getElementById("total-pago").textContent);
  const pago = Number(document.getElementById("monto-recibido").value);
  const cambio = Number(document.getElementById("cambio-pago").textContent);
  const fecha = new Date().toLocaleString();
  const mesero = "Ken";

  let folioActual = Number(localStorage.getItem("folio_hdc")) || 1;
  const folio = `HDC-${folioActual}`;
  localStorage.setItem("folio_hdc", folioActual + 1);

  const resumen = {};
  carrito.forEach(b => {
    if (!resumen[b.nombre]) resumen[b.nombre] = { precio: b.precio, cantidad: 0 };
    resumen[b.nombre].cantidad++;
  });

  let productosHTML = `
    <div style="font-size:13px; margin-top:10px;">
      <div style="display:flex; justify-content:space-between; font-weight:bold; border-bottom:1px solid #000; padding-bottom:3px;">
        <span>Cant.</span>
        <span>Descripción</span>
        <span>Total</span>
      </div>
  `;

  let totalArticulos = 0;

  Object.keys(resumen).forEach(nombre => {
    const item = resumen[nombre];
    const subtotal = (item.precio * item.cantidad).toFixed(2);
    totalArticulos += item.cantidad;

    productosHTML += `
      <div style="display:flex; justify-content:space-between; padding:3px 0; border-bottom:1px dotted #aaa;">
        <span>${item.cantidad}</span>
        <span>${nombre}</span>
        <span>$${subtotal}</span>
      </div>
    `;
  });

  productosHTML += `</div>`;

  let contenido = `
    <div style="font-family: monospace; width: 280px; padding: 10px;">
      <div style="text-align:center;">
        <img src="https://dn242005.github.io/queen-chelitas/img/logo.png" width="100" style="margin-bottom:10px;">


      </div>

      <div style="text-align:center; font-weight:bold; font-size:15px;">
        QUEEN CHELITAS
      </div>

      <div style="text-align:center; font-size:12px; margin-bottom:10px;">
        Calle 6 Esq. Av. 34, Nuevo Toxpan<br>
        Córdoba, Veracruz<br>
        Tel: 271 245 3994
      </div>

      <div style="font-size:12px; margin-bottom:10px;">
        Cajero: ${mesero}<br>
        Folio: ${folio}<br>
        Fecha: ${fecha}<br>
      </div>

      <hr>

      ${productosHTML}

      <hr>

      <div style="font-size:14px; margin-top:10px;">
        <strong>Total artículos:</strong> ${totalArticulos}<br>
        <strong>Total a pagar:</strong> $${total.toFixed(2)}<br>
        <strong>Pago:</strong> $${pago.toFixed(2)}<br>
        <strong>Cambio:</strong> $${cambio.toFixed(2)}<br>
      </div>

      <br>

      <div style="text-align:center; font-size:14px; margin-top:10px;">
        ¡GRACIAS POR TU PREFERENCIA!
      </div>
    </div>
  `;

  const ventana = window.open("", "", "width=300,height=600");
  ventana.document.write(contenido);
  ventana.document.close();
}
