// 1. Creo mis variables y asigno los valores

const url1 = "https://upload.wikimedia.org/wikipedia/commons/6/60/Batman_in_Justice_League_TV_series.png?utm_source=www.wikidata.org&utm_campaign=index&utm_content=thumbnail_unscaled"

const urlOriginal = "https://i.pinimg.com/originals/db/6a/d3/db6ad35fa10d6669ccaeef4981131697.png"

const boton = document.querySelector("button")
const imagen = document.querySelector("img")
const contenedorImagen = document.querySelector("figure")
const reproducirBtn = document.querySelector(".reproducir")

// 2. Creo las funciones a utilzar
function mostrarBatman() {
    Swal.fire("SweetAlert2 está aquí").then(
        function(respuesta){
            console.log("respuesta:", respuesta);
            if (respuesta.isConfirmed === true) {
                contenedorImagen.innerHTML = `<img src="${url1}">`
                /* imagen.src = url1 */
            }
        }
    )
}

function mostrarSpiderman(){
    Swal.fire("La imagen debe volver a su estado original").then(
        function (respuesta) {
            if (respuesta.isConfirmed) {
                contenedorImagen.innerHTML = `<img src="${urlOriginal}">`
                /* imagen.src = urlOriginal */
            }
        }
    )
}

// Asigo los eventos a los elementos HTML ya encontrados, de acuerdo al tipo de Evento seteado y la función que será ejecutada de acuerdo a lo asignado
boton.addEventListener("click", mostrarBatman)
contenedorImagen.addEventListener("click", mostrarSpiderman)
reproducirBtn.addEventListener("click", function () {
    const nuevoSonido = new Audio("./../recursos/spiderman-meme-song.mp3")
    nuevoSonido.play()
})