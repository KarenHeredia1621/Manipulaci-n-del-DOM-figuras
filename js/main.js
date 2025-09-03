const figura = document.getElementById('figure')


function circle(){
    figura.style.borderRadius = "50%"
    figura.style.background = "pink"
}








document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('btnCircle').addEventListener('click', circle);


})