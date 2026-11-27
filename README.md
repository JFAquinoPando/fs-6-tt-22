# JavaScript: ejercicios de clase

Este repositorio contiene los ejercicios realizados durante la clase de JavaScript del 26 de noviembre de 2026.

## Contenidos vistos

### Variables y declaraciones

- Declaración de variables con `var`, `let` y `const`.
- Uso de arreglos y recorrido con `map`.
- Ejecución de una función por cada elemento de un arreglo.

### Objetos y arreglos

Ejemplo de un objeto con propiedades y una lista de mascotas:

```js
const persona = {
    nombre: "Fabricio",
    apellido: "Aquino",
    edad: 99,
    mascotas: ["🐶", "🙀", "🐢"]
}
```

### Consola del navegador

Se utilizaron los métodos principales de `console`:

- `console.log()` para mostrar registros.
- `console.error()` para mostrar errores.
- `console.info()` para presentar información.
- `console.warn()` para mostrar advertencias.
- `console.table()` para representar objetos y arreglos en forma de tabla.

### Escritura en el documento

Se practicó la generación de contenido HTML desde JavaScript con:

- `document.open()`
- `document.write()`

También se trabajó con:

- `textContent` para insertar texto.
- `innerHTML` para insertar HTML dentro de un elemento.
- `outerHTML` para reemplazar o obtener el elemento completo.

### Selección e inserción de elementos

Se encontraron elementos del DOM con `document.querySelector()` y se insertó contenido alrededor de un elemento mediante `insertAdjacentHTML()`:

- `beforebegin`: antes del elemento.
- `afterbegin`: al inicio del contenido del elemento.
- `beforeend`: al final del contenido del elemento.
- `afterend`: después del elemento.

### Alertas

Se probaron alertas nativas con `window.alert()` y alertas personalizadas con **SweetAlert2** mediante `Swal.fire()`.

### Eventos y acciones

Se utilizaron eventos con `addEventListener()` para:

- Detectar clics en botones.
- Cambiar una imagen al confirmar una alerta.
- Restaurar la imagen original.
- Reproducir un archivo de audio mediante `Audio`.

## Archivos principales

| Archivo | Contenido |
| --- | --- |
| `index.html` | Ejercicios de consola de JavaScript |
| `declaraciones.html` | Declaraciones y uso de `map` |
| `index-write.html` | Escritura en el documento con JavaScript |
| `contacto.html` | Manipulación de elementos con DOM |
| `alertas.html` | Alertas, eventos e imágenes |
| `js/consola.js` | Registro de datos y uso de la consola |
| `js/declaracion.js` | Variables, arreglos y funciones |
| `js/inner.js` | Propiedades y métodos del DOM |
| `js/write.js` | Uso de `document.write()` |
| `js/alertas.js` | Ejemplo de alertas y objetos |
| `js/aplicar-sweet-alert.js` | Eventos y SweetAlert2 |

## Ejecución

Abre los archivos HTML con Live Server o desde un servidor local como XAMPP. Los resultados de los ejercicios de consola pueden verse desde las herramientas de desarrollo del navegador.
