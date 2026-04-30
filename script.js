pregunta();

function pregunta(){

document.getElementById("app").innerHTML=`

<div class="title">Reto Diario</div>

<div class="sub">Inglés</div>

<div class="card">
¿Cuál es la forma correcta del verbo en la oración?<br><br>
“She ___ to school every day.”
</div>

<button class="option op1" onclick="respuesta(this,true)">goes</button>

<button class="option op2" onclick="respuesta(this,false)">go</button>

<button class="option op3" onclick="respuesta(this,false)">going</button>

<button class="option op4" onclick="respuesta(this,false)">gone</button>

<button class="next">Siguiente</button>

`;
}

function respuesta(btn,ok){

let botones=document.querySelectorAll(".option");
botones.forEach(b=>b.disabled=true);

if(ok){
btn.classList.add("correct");
}else{
btn.classList.add("wrong");
}
}