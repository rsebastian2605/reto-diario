inicio();

function inicio(){
document.getElementById("app").innerHTML=`
<h1>Reto Diario</h1>

<div class="sub">2026<br><strong style="font-size:44px;">Marzo</strong></div>

<div class="calendar">
✔ 1/31 <br><br>
Reto de asignaturas
</div>

<br>

<button class="green" onclick="materias()">Completado, vuelve mañana</button>

<div class="nav">
<span>Inicio</span>
<span>Materias</span>
<span>Tareas</span>
<span class="active">Retos</span>
<span>Perfil</span>
</div>
`;
}

function materias(){
document.getElementById("app").innerHTML=`
<h2>Reto asignatura</h2>

<button class="green">Completado</button>
<button class="green">Completado</button>
<button onclick="ingles()">Inglés</button>

<div class="nav">
<span>Inicio</span>
<span>Materias</span>
<span>Tareas</span>
<span class="active">Retos</span>
<span>Perfil</span>
</div>
`;
}

function ingles(){
document.getElementById("app").innerHTML=`
<h1>Reto Diario</h1>

<div class="sub">Inglés</div>

<div class="card">
¿Cuál es la forma correcta del verbo en la oración?<br><br>
“She ___ to school every day.”
</div>

<button onclick="respuesta(true)">goes</button>
<button onclick="respuesta(false)">go</button>
<button onclick="respuesta(false)">going</button>
<button onclick="respuesta(false)">gone</button>
`;
}

function respuesta(ok){

if(ok){
final();
}else{
alert("Respuesta incorrecta");
}
}

function final(){
document.getElementById("app").innerHTML=`
<h2>Reto asignatura</h2>

<button class="green">Completado</button>
<button class="green">Completado</button>
<button class="green">Completado</button>

<div class="message">
Felicidades, completaste el reto diario por asignaturas, sigue así
</div>

<button onclick="inicio()">Salir</button>

<div class="nav">
<span>Inicio</span>
<span>Materias</span>
<span>Tareas</span>
<span class="active">Retos</span>
<span>Perfil</span>
</div>
`;
}