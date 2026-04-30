window.onload = function(){

document.getElementById("app").innerHTML = `
<button class="hit op1" onclick="respuesta('Correcta')"></button>
<button class="hit op2" onclick="respuesta('Incorrecta')"></button>
<button class="hit op3" onclick="respuesta('Incorrecta')"></button>
<button class="hit op4" onclick="respuesta('Incorrecta')"></button>
<button class="hit next" onclick="siguiente()"></button>
`;

}

function respuesta(texto){
alert(texto);
}

function siguiente(){
alert("Siguiente");
}