const raiz = document.querySelector("#root")
const titulo = document.querySelector("title")
/* const raizId = document.getElementById("root")
const tituloTag = document.getElementsByTagName("title") */
// inner --> Anidado (junto)
// outer ---> Fuera (incluye al elemento en si)

// raiz.innerHTML = titulo.innerHTML
// raiz.outerHTML = titulo.outerHTML


//raiz.textContent = titulo.outerHTML // ---> <title>Titulo</title>
// raiz.textContent -------> Convertir en texto!!! ("<title>Titulo</title>")
//raiz.textContent = "&lt;a&gt;"
// si solo quiero el texto... .textContent
// si quiero el contenido de una etiqueta/selector con su HTML se usa el .innerHTMML
// si quiero todo el elemento en si, con el contenido uso el .outerHTML

// Insertar con Adjacent
raiz.insertAdjacentHTML("beforebegin", "👍 <em>Hola</em>")
raiz.insertAdjacentHTML("afterbegin", "👍 <em>Por aquí</em>")
raiz.insertAdjacentHTML("beforeend", "👍 <em>Casi salgo</em>")
raiz.insertAdjacentHTML("afterend", "😓 <em>Chau</em>")


/* 

beforebegin
<div>
afterbegin
        CONTENIDO
beforeend
</div>
afterend

*/