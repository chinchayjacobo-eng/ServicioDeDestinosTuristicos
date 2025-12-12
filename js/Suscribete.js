const formS = document.getElementById("formSuscripcion");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const destinoFav = document.getElementById("destinoFav");
const alerta = document.getElementById("alerta");

formS.addEventListener("submit", function(e) {

    e.preventDefault();

    let n = nombre.value.trim();
    let c = correo.value.trim();
    let d = destinoFav.value;

    if(n === "" || c === "" || d === ""){
        alerta.classList.remove("d-none");
        alerta.classList.replace("alert-success", "alert-danger");
        alerta.innerHTML = "Complete todos los campos.";
        return;
    }

    if(!c.includes("@") || !c.includes(".")){
        alerta.classList.remove("d-none");
        alerta.classList.replace("alert-success", "alert-danger");
        alerta.innerHTML = "Ingrese un correo válido.";
        return;
    }

    alerta.classList.remove("d-none");
    alerta.classList.replace("alert-danger", "alert-success");

    alerta.innerHTML = `
      <strong>¡Gracias por suscribirte!</strong><br>
      Nombre: ${n}<br>
      Correo: ${c}<br>
      Destino favorito: ${d}
    `;

    formS.reset();
});