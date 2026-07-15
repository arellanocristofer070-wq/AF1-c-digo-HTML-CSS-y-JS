var nombre = "Cristofer";
var edad = 21;
var mensaje = "Hola soy "+nombre+" Bienvenido a mi web, tengo "+edad;

mensajeBienvenida = document.getElementById("mensajeBienvenida");
mensajeBienvenida.textContent = mensaje;

var temas = ["HTML", "CSS", "JavaScript","FORMULARIO","NODAL"];
var listaTemas = document.getElementById("listaTemas");

for(var i = 0; i < temas.length; i++) {
   var elemento = document.createElement("li");
   elemento.textContent = temas[i];
   listaTemas.appendChild(elemento);
}

var checkboxMostrar = document.getElementById("checkboxMostrar")
var mensajeOculto = document.getElementById("mensajeOculto")

function mostrarOcultoMensaje(){
  if (checkboxMostrar.checked){
    mensajeOculto.style.display = "block";
  }else{
    mensajeOculto.style.display = "none";
  }
}
checkboxMostrar.addEventListener("change", mostrarOcultoMensaje);




var FechaTexto= document.getElementById("FechaActual")

function mostrarFechaActual(){
    var fecha= new Date();
    FechaTexto.textContent= "Hoy es: " + fecha.toLocaleDateString();
}
mostrarFechaActual();

var relojTexto = document.getElementById("relojActual")

function mostrarHoraActual(){
  var hora = new Date();
  relojTexto.textContent = "Hora: " + hora.toLocaleTimeString();
}

mostrarHoraActual();
setInterval(mostrarHoraActual, 1000);