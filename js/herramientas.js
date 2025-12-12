const form = document.getElementById("formDescuento");
const precio = document.getElementById("precio");
const destino = document.getElementById("destino");
const cantidad = document.getElementById("cantidad");
const resultado = document.getElementById("resultado");

// Cuando elige destino, aparece el precio automáticamente
destino.addEventListener("change", function () {
  let precioSeleccionado = this.options[this.selectedIndex].dataset.precio;
  precio.value = precioSeleccionado || "";
});

// Submit del formulario
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let precioValor = Number(precio.value);
  let cantidadValor = Number(cantidad.value);

  if (precioValor <= 0 || cantidadValor < 1) {
    resultado.classList.remove("d-none");
    resultado.classList.replace("alert-success", "alert-danger");
    resultado.innerHTML = "Ingrese valores válidos.";
    return;
  }

  // Descuento automático: +5% por paquete extra
  let descuentoAuto = (cantidadValor - 1) * 5;

  // Máximo 40%
  if (descuentoAuto > 40) descuentoAuto = 40;

  // Cálculos
  let subtotal = precioValor * cantidadValor;
  let montoDescontado = subtotal * (descuentoAuto / 100);
  let total = subtotal - montoDescontado;

  resultado.classList.remove("d-none");
  resultado.classList.replace("alert-danger", "alert-success");

  resultado.innerHTML = `
    <strong>Destino:</strong> ${destino.value}<br>
    <strong>Precio por paquete:</strong> S/. ${precioValor}<br>
    <strong>Cantidad:</strong> ${cantidadValor}<br>
    <strong>Descuento automático:</strong> ${descuentoAuto}%<br>
    <strong>Subtotal:</strong> S/. ${subtotal.toFixed(2)}<br>
    <strong>Monto descontado:</strong> S/. ${montoDescontado.toFixed(2)}<br>
    <strong>Total a pagar:</strong> S/. ${total.toFixed(2)}
  `;
});


