const form = document.getElementById("formContacto");//almacena del formulario
const alerta = document.getElementById("alerta");

form.addEventListener("submit", function(event){   //permite validar datos
  event.preventDefault();

  let nombre = document.getElementById("nombre").value.trim();//optiene los valores 
  let email = document.getElementById("email").value.trim();
  let mensaje = document.getElementById("mensaje").value.trim();

  // VALIDACIÓN
  if(nombre === "" || email === "" || mensaje === ""){
    alerta.className = "alert alert-danger mt-4";
    alerta.textContent = "Por favor, complete todos los campos obligatorios.";
    alerta.classList.remove("d-none");//hace visible
    return;
  }

  // ÉXITO
  alerta.className = "alert alert-success mt-4";
  alerta.textContent = "✅ Mensaje enviado correctamente. ¡Nos comunicaremos contigo pronto!";
  alerta.classList.remove("d-none");

  
});