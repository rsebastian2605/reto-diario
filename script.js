document.getElementById("app").innerHTML = `
<button class="hit op1" onclick="respuesta(true)"></button>
<button class="hit op2" onclick="respuesta(false)"></button>
<button class="hit op3" onclick="respuesta(false)"></button>
<button class="hit op4" onclick="respuesta(false)"></button>

<button class="hit next" onclick="siguiente()"></button>
`;

function respuesta(ok){
if(ok){
alert("Respuesta correcta");
}else{
alert("Respuesta incorrecta");
}
}

function siguiente(){
alert("Siguiente pregunta");
}