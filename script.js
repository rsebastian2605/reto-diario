document.getElementById("app").innerHTML=`

<button class="op1" onclick="respuesta(true)"></button>
<button class="op2" onclick="respuesta(false)"></button>
<button class="op3" onclick="respuesta(false)"></button>
<button class="op4" onclick="respuesta(false)"></button>

<button class="next" onclick="siguiente()"></button>

`;

function respuesta(correcta){

if(correcta){
alert("Respuesta correcta");
}else{
alert("Respuesta incorrecta");
}
}

function siguiente(){
alert("Siguiente pregunta");
}