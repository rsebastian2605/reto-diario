pregunta();

function pregunta(){
document.getElementById("app").innerHTML=`
<div class="top">
<div class="icon">←</div>
<div class="title">Reto Diario</div>
</div>

<div class="sub">Inglés</div>

<div class="card">
¿Cuál es la forma correcta del verbo en la oración?<br><br>
“She ___ to school every day.”
</div>

<button class="option" onclick="respuesta(this,true)">goes</button>
<button class="option" onclick="respuesta(this,false)">go</button>
<button class="option" onclick="respuesta(this,false)">going</button>
<button class="option" onclick="respuesta(this,false)">gone</button>

<button class="next">Siguiente</button>
`;
}

function respuesta(btn,valor){

let botones=document.querySelectorAll(".option");

botones.forEach(b=>b.disabled=true);

if(valor){
btn.classList.add("correct");
}else{
btn.style.background="#ff5a5a";
}
}