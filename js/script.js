const boton = document.getElementById("modoBtn");

if (boton) {

    boton.addEventListener("click", function () {

        document.body.classList.toggle("modo-oscuro");

        if (document.body.classList.contains("modo-oscuro")) {
            boton.textContent = "☀️ Modo claro";
        } else {
            boton.textContent = "🌙 Modo oscuro";
        }

    });

}
// =====================
// BUSCADOR
// =====================

function buscarProducto(){

let filtro=document.getElementById("buscador").value.toUpperCase();

let productos=document.getElementsByClassName("producto");

for(let i=0;i<productos.length;i++){

let nombre=productos[i].innerText;

if(nombre.toUpperCase().indexOf(filtro)>-1){

productos[i].style.display="";

}else{

productos[i].style.display="none";

}

}

}

// =====================
// CARRITO
// =====================

let total = 0;

function agregarCarrito(){

    total++;

    document.getElementById("contador").textContent = total;

    const toast = new bootstrap.Toast(document.getElementById("toastCarrito"));

    toast.show();

}
// =====================
// FAVORITOS
// =====================

function favorito(boton){

    if (boton.innerHTML.includes("🤍")) {
        boton.innerHTML = "❤️";
    } else {
        boton.innerHTML = "🤍";
    }

}
// =====================
// CALIFICACIÓN
// =====================

function calificar(estrella, valor){

    let estrellas = estrella.parentElement.querySelectorAll("span");

    estrellas.forEach((item, index) => {

        if(index < valor){
            item.innerHTML = "★";
        }else{
            item.innerHTML = "☆";
        }

    });

}
// =====================
// FORMULARIO CONTACTO
// =====================

const formulario = document.getElementById("formContacto");

if (formulario) {

    formulario.addEventListener("submit", function(e){

        e.preventDefault();

        document.getElementById("mensajeExito").classList.remove("d-none");

        formulario.reset();

    });

}
// =====================
// BOTÓN VOLVER ARRIBA
// =====================

const btnArriba = document.getElementById("btnArriba");

if(btnArriba){

    window.addEventListener("scroll", function(){

        if(window.scrollY > 10){
            btnArriba.style.display = "block";
        }else{
            btnArriba.style.display = "none";
        }

    });

    btnArriba.addEventListener("click", function(){

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}