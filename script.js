window.onload = function(){

document.getElementById("app").innerHTML = `
<button class="hit op1" onclick="respuesta(this,true)"></button>
<button class="hit op2" onclick="respuesta(this,false)"></button>
<button class="hit op3" onclick="respuesta(this,false)"></button>
<button class="hit op4" onclick="respuesta(this,false)"></button>

<button class="hit next" onclick="siguiente()"></button>
`;

}

function respuesta(btn,correcta){

let botones = document.querySelectorAll(".hit");

botones.forEach(b=>{
b.disabled = true;
});

if(correcta){

btn.style.background = "#3CE885";
btn.style.borderRadius = "22px";

}else{

btn.style.background = "#ff5b5b";
btn.style.borderRadius = "22px";

}
}

function siguiente(){
alert("Siguiente");
}