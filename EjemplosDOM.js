//Seleccionar elemento y elementos
//get

const elemento = document.getElementById('idDelElemento')

const elementos = document.getElementsByClassName('claseDeLosElementos')

//query
const element = document.querySelector('selectorUsadoEnCSS')

const elements = document.querySelectorAll('selectorUsadoEnCSS')

//Manjeo de atributos
//set
let elementoAModificar = document.getElementById('idDelElemento')
elementoAModificar.setAttribute('Atributo que quiero modificar','Modificacion')
//get
const imagen = document.querySelector('img');
const urlImagen = imagen.getAttribute('src');


//Manipulacion de contenido
const nod = getElementById('idDelElemento')
//innerText
nod.innerText= "Texto a asignar"

//innerHTML
nod.innerHTML= "<h2>Etiqueta a crear</h2>"

nod.innerHTML=`
                <div>
                <h2>Hola mundo</h2>
                </div>
                `


//Crear Elementos
let subtitulo = document.createElement("Elemento a crear(h2 por ejemplo)")
subtitulo.innerHTML=`<span>Prueba</span>`

//Agregar chill(Por ejemplo dentro de un ul)
//Ejemplo practico para comprension
let contPadre = document.getElementById('padre')//suponiendo que este es un elemento ul
for(let cont=0;cont<3;cont++){
    let li = document.createElement("li")
    li.innerHTML=`<h2> hola mundo ${cont}`
    contPadre.appendChild(li)
}

//En este ejemplo se imprimira
// Hola mundo 1
// Hola mundo 2
// Hola mundo 3
// Todo esto dentro de un ul teniendo en cuenta que cada agregacion es un li