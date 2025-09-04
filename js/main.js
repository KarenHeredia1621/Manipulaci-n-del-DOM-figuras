const figura = document.getElementById('figure')
const imagen = document.getElementById('mainImage')
const arregloImagenes = [
    'img/imagen.jpg',
    'img/imagen2.jpg',
    'img/imagen3.jpg'
]

let index = 0


function circle(){
    figura.style.borderRadius = "50%"
    figura.style.background = "pink"
}

function estrella(){
    figura.style.borderRadius = "0";
    figura.style.background= "#DAB2FF"
    figura.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
}     

function gif(){
    figura.style.backgroundImage = "url('img/dog.gif')"
    figura.style.backgroundSize = "cover"
}

function animation(){
    figura.classList.add('animado');
}

function moveUp(){
    figura.classList.toggle("top");
    figura.style.background = "#FFF7B8"
}

function moveDown(){
    figura.classList.toggle("down");
    figura.style.background = "#D8F999"
}

function moveLeft(){
    figura.classList.toggle('left');
    figura.style.background = "#B9F8CF"
}

function moveRight(){
    figura.classList.toggle('right');
    figura.style.background = "#A2F4FD"
}

function changeTitle(){
    const mainTitle = document.getElementById('mainTitle')
    const newTitle = prompt("Escribe el nuevo título")

    if (newTitle) {
        mainTitle.textContent = newTitle;
    }
}

function changeParagraph(){
    const mainParagraph = document.getElementById('mainParagraph')
    const newParagraph = prompt("Escribe un nuevo Párrafo")

    if (newParagraph) {
        mainParagraph.textContent = newParagraph;
    }
}

function addParagraph(){
    const text = document.getElementById('extraParagraphs')
    const add = prompt("Escribe el texto para el nuevo párrafo")

    if (add) {
        text.textContent = add;
    }
}

function eliminar() {
  const elimina = document.getElementById("extraParagraphs");
  if (elimina.lastChild) {
    elimina.removeChild(elimina.lastChild);
  } else {
    alert("No hay párrafos para eliminar.");
  }
}

function color(){
    const colors = document.getElementById("figure");
    const color = prompt("Agrega el nuevo Color en HEX: ");

  if (color) { 
    colors.textContent = color; 
    colors.style.backgroundColor= color;
  }
}

function chooseFigure(){
    let opcion = prompt("Elige una figura: circulo, estrella o cuadrado");

    switch(opcion){
        case "circulo":
            figura.style.borderRadius = "50%"
            figura.style.clipPath = "none"

            break;

        case "estrella":
            figura.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
            figura.style.borderRadius = "0"

            break;

        case "cuadrado":
            figura.style.borderRadius = "0"
            figura.style.clipPath = "none"
            break;

        default:
            alert("Opción no válida. Escribe circulo, estrella o cuadrado.");
    }
}

function imageNext(){
    index++
    if (index >= arregloImagenes.length) {
        index = 0
    }

    imagen.setAttribute('src', arregloImagenes[index])
}

function imagePrev(){
    index--
    if (index < 0 ) {
        index = arregloImagenes.length -1
    }

    imagen.setAttribute('src', arregloImagenes[index])
}

function toggleImagen(){
    const estado = imagen.style.display;

    switch(estado){
        case "none":
            imagen.style.display = "block"; 
            break;
        default:
            imagen.style.display = "none"; 
            break;
    }
}

function changeAlt(){
    const text = prompt('Ingresa un texto: ')
    imagen.setAttribute('alt', text)
}

function nHref(){
    const newHref = prompt('Ingresa una nueva URL: ')
    const link = document.getElementById('mainLink')
    link.setAttribute('href', newHref)
}

function openLink(){
    const link = document.querySelector("a");
    link.setAttribute('target', '_blanck')
    link.setAttribute('href', 'https://github.com/KarenHeredia1621')
}

function disableLink(){
    document.getElementById('mainLink').removeAttribute("href");
}


document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('btnCircle').addEventListener('click', circle)
    document.getElementById('btnStar').addEventListener('click', estrella)
    document.getElementById('btnGif').addEventListener('click', gif)
    document.getElementById('btnAnim').addEventListener('click', animation)
    document.getElementById('btnMoveUp').addEventListener('click', moveUp)
    document.getElementById('btnMoveDown').addEventListener('click', moveDown)
    document.getElementById('btnMoveLeft').addEventListener('click', moveLeft)
    document.getElementById('btnMoveRight').addEventListener('click', moveRight)
    document.getElementById('btnChangeTitle').addEventListener('click', changeTitle)
    document.getElementById('btnChangeParagraph').addEventListener('click', changeParagraph)
    document.getElementById('btnAddParagraph').addEventListener('click', addParagraph)
    document.getElementById('btnRemoveParagraph').addEventListener('click', eliminar)
    document.getElementById('btnHexColor').addEventListener('click', color)
    document.getElementById('btnChooseFigure').addEventListener('click', chooseFigure)
    document.getElementById('btnChangeImageNext').addEventListener('click', imageNext)
    document.getElementById('btnChangeImagePrev').addEventListener('click', imagePrev)
    document.getElementById('btnToggleImage').addEventListener('click', toggleImagen)
    document.getElementById('btnChangeAlt').addEventListener('click', changeAlt)
    document.getElementById('btnChangeLink').addEventListener('click', nHref)
    document.getElementById('btnOpenLink').addEventListener('click', openLink)
    document.getElementById('btnDisableLink').addEventListener('click', disableLink)

    
})