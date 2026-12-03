/* SEMÁFORO CECyTE–EMSaD TLAXCALA · instrumentos para revisión y pilotaje
   Los reactivos son una propuesta no validada. Esta interfaz no guarda ni transmite respuestas. */
(function(){
"use strict";
const instruments={
 estudiante:{
  title:"Instrumento para estudiantes · 24 reactivos",
  intro:"Periodo de referencia: últimos 30 días. Lee cada afirmación y marca la opción que mejor describa tu experiencia. Puedes elegir “Prefiero no responder”. No escribas tu nombre ni datos que permitan identificarte.",
  scale:["Nunca","Casi nunca","A veces","Casi siempre","Siempre","No sé","Prefiero no responder"],
  groups:[
   ["Bienestar socioemocional",[
    "Durante los últimos 30 días, he podido reconocer cómo me siento.",
    "Cuando tengo una preocupación, conozco alguna estrategia saludable para manejarla.",
    "En mi entorno escolar encuentro espacios donde puedo expresar mis opiniones con respeto."
   ]],
   ["Autocuidado y salud",[
    "Durante los últimos 30 días, he tenido oportunidades para cuidar mi descanso.",
    "En mi escuela recibo información clara para tomar decisiones que favorezcan mi salud.",
    "Conozco hábitos cotidianos que ayudan a proteger mi bienestar físico y emocional."
   ]],
   ["Prevención y toma de decisiones",[
    "Reconozco situaciones de presión que podrían llevarme a tomar decisiones que no deseo.",
    "Conozco maneras seguras de rechazar una invitación o presión que pueda perjudicarme.",
    "Antes de tomar una decisión importante, considero sus posibles consecuencias."
   ]],
   ["Convivencia, violencia y seguridad",[
    "En mi centro educativo se promueve el trato respetuoso entre estudiantes.",
    "Si observo una situación de acoso, violencia o discriminación, sé dónde pedir orientación.",
    "Percibo que puedo comunicar una preocupación escolar sin temor a represalias."
   ]],
   ["Apoyo familiar y social",[
    "Identifico al menos una persona adulta de confianza a quien podría acudir si necesito apoyo.",
    "En mi entorno hay personas que escuchan mis preocupaciones sin juzgarme.",
    "Conozco los servicios o personas de mi comunidad escolar que pueden orientarme."
   ]],
   ["Bienestar y trayectoria escolar",[
    "Cuando tengo dificultades académicas, sé a quién acudir en mi centro.",
    "En mi escuela se realizan acciones que favorecen mi sentido de pertenencia.",
    "Las responsabilidades escolares me permiten organizar tiempo para estudiar y descansar."
   ]],
   ["Salud y orientación integral",[
    "Recibo información apropiada para mi edad sobre el cuidado de mi salud y mi bienestar.",
    "Conozco dónde obtener orientación confidencial y confiable sobre salud integral.",
    "En mi centro se promueve el respeto a los derechos, límites y decisiones personales."
   ]],
   ["Proyecto de vida",[
    "Tengo metas personales, académicas o laborales que considero importantes.",
    "Identifico pasos concretos que puedo realizar para avanzar hacia mis metas.",
    "En mi centro encuentro orientación para explorar opciones de estudio, trabajo o desarrollo personal."
   ]]
  ]
 },
 docente:{
  title:"Instrumento para docentes · 15 reactivos",
  intro:"Periodo de referencia: ciclo escolar en curso. Responde desde tu experiencia profesional en el centro, sin identificar estudiantes.",
  scale:["Totalmente en desacuerdo","En desacuerdo","Ni de acuerdo ni en desacuerdo","De acuerdo","Totalmente de acuerdo","No aplica / No sé"],
  groups:[
   ["Detección y acompañamiento",[
    "Identifico señales generales de que un estudiante podría requerir acompañamiento adicional.",
    "Conozco estrategias escolares para escuchar a un estudiante sin emitir juicios.",
    "Distingo cuándo una situación excede mi función y requiere canalización."
   ]],
   ["Convivencia y prevención",[
    "En el centro se desarrollan acciones sistemáticas para promover convivencia respetuosa.",
    "El personal conoce cómo actuar ante reportes de acoso, violencia o discriminación.",
    "Las acciones preventivas incluyen participación estudiantil y, cuando corresponde, familiar."
   ]],
   ["Protocolos y canalización",[
    "Conozco las rutas institucionales vigentes para reportar y canalizar situaciones de riesgo.",
    "Los procedimientos para solicitar apoyo son claros y accesibles para el personal.",
    "Cuando se canaliza una situación, existe seguimiento institucional dentro de las atribuciones correspondientes."
   ]],
   ["Capacitación y redes",[
    "He recibido formación suficiente para brindar primera escucha y orientar sin revictimizar.",
    "Conozco los servicios internos y externos a los que puede recurrir el centro.",
    "Recibo orientación para actuar ante una situación urgente sin asumir funciones clínicas."
   ]],
   ["Condiciones de intervención",[
    "Dispongo de tiempo y condiciones institucionales para participar en acciones preventivas.",
    "Existen espacios seguros y adecuados para escuchar a estudiantes que solicitan orientación.",
    "El centro protege la confidencialidad de la información que el personal conoce por su función."
   ]]
  ]
 },
 directivo:{
  title:"Instrumento para directivos · 15 reactivos",
  intro:"Periodo de referencia: ciclo escolar en curso. Responde sobre las condiciones y procedimientos institucionales del centro. No incluyas nombres ni casos identificables.",
  scale:["No existe","En desarrollo","Parcialmente implementado","Implementado","Implementado y revisado periódicamente","No sé"],
  groups:[
   ["Diagnóstico y planeación",[
    "El centro cuenta con un diagnóstico reciente de necesidades de bienestar, convivencia y prevención.",
    "Los resultados de diagnóstico se utilizan para definir prioridades institucionales.",
    "Las acciones preventivas están integradas en la planeación del centro."
   ]],
   ["Protocolos y protección",[
    "El centro dispone de rutas institucionales vigentes para atender y canalizar situaciones que requieren apoyo.",
    "El personal conoce sus responsabilidades y límites de actuación ante situaciones de riesgo.",
    "Existen criterios para resguardar la confidencialidad y limitar el acceso a información sensible."
   ]],
   ["Personal y capacidades",[
    "Hay responsables designados para coordinar acciones de prevención y acompañamiento.",
    "El personal recibe capacitación periódica acorde con sus funciones.",
    "Se cuenta con mecanismos para evitar que una sola persona asuma de manera aislada la atención de casos complejos."
   ]],
   ["Vinculación y recursos",[
    "El centro tiene identificadas instituciones externas para canalización y orientación.",
    "Las rutas de colaboración con servicios de salud, protección y apoyo comunitario están actualizadas.",
    "Se destinan recursos y tiempos para realizar actividades de prevención y bienestar."
   ]],
   ["Seguimiento y mejora",[
    "Las acciones preventivas tienen responsables, plazos e indicadores de seguimiento.",
    "El centro revisa periódicamente si las acciones implementadas responden a las necesidades identificadas.",
    "Los resultados institucionales se comunican de forma agregada, sin exponer a estudiantes ni personal."
   ]]
  ]
 }
};
const root=()=>document.getElementById("semaforo");
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderForm(kind){
 const host=document.getElementById("sm-form"),form=instruments[kind];
 const total=form.groups.reduce((n,g)=>n+g[1].length,0);
 let n=0;
 const groups=form.groups.map(([dim,items])=>'<section class="sm-instrument-group"><h4>'+esc(dim)+'</h4>'+
  items.map(q=>{const idx=n++;return '<fieldset class="sm-question"><legend><b>'+(idx+1)+'.</b> '+esc(q)+'</legend><div class="sm-options">'+form.scale.map((s,j)=>'<label><input type="radio" name="smq'+idx+'" value="'+j+'"> '+esc(s)+'</label>').join("")+'</div></fieldset>';}).join("")+'</section>').join("");
 host.innerHTML='<div class="sm-notice"><b>Versión propuesta para revisión y pilotaje.</b> Los instrumentos aún no están validados. Esta vista permite revisar comprensión y presentación; las respuestas no se guardan ni se envían.</div>'+
 '<h3>'+esc(form.title)+'</h3><p>'+esc(form.intro)+'</p>'+groups+
 '<div class="sm-notice"><b>Confidencialidad:</b> no escribas nombres ni datos que identifiquen a otras personas. Si necesitas apoyo, utiliza los canales de atención de tu centro; este formulario de revisión no es un canal de emergencia ni de solicitud de ayuda.</div>'+
 '<button class="btn" id="sm-preview" type="button">Revisar respuestas</button> <button class="btn alt" id="sm-clear" type="button">Limpiar</button><p id="sm-feedback" class="small" aria-live="polite"></p>';
 document.getElementById("sm-preview").addEventListener("click",()=>{
  const answered=Array.from({length:total},(_,i)=>host.querySelector('input[name="smq'+i+'"]:checked')).filter(Boolean).length;
  document.getElementById("sm-feedback").textContent="Respuestas marcadas: "+answered+" de "+total+". No se calculan puntajes ni niveles de riesgo; no se guardó ni transmitió información.";
 });
 document.getElementById("sm-clear").addEventListener("click",()=>renderForm(kind));
}
function init(){
 const el=root();if(!el)return;
 const search=document.getElementById('sm-center-search');
 if(search){
  const rows=[...document.querySelectorAll('#sm-center-list tr, #sm-emsad-list tr')];
  const count=document.getElementById('sm-center-count');
  search.addEventListener('input',()=>{
   const q=search.value.trim().toLocaleLowerCase('es');let visible=0;
   rows.forEach(row=>{const match=(row.dataset.search+' '+row.textContent).toLocaleLowerCase('es').includes(q);row.hidden=!match;if(match)visible++;});
   count.textContent=visible+' de '+rows.length+' centros';
  });
 }
 const style=document.createElement('style');
 style.textContent='.sm-directory-tools{display:flex;gap:18px;align-items:end;justify-content:space-between;flex-wrap:wrap;margin:12px 0}.sm-directory-tools label{display:block;flex:1;min-width:230px}.sm-directory-tools input{display:block;max-width:480px;margin-top:6px}.sm-directory-table th{background:#edf4f8;color:#173042;position:sticky;top:0}.sm-directory-table tr[hidden]{display:none}.sm-directory-table td:first-child{font-weight:850;color:var(--blue)}.sm-directory-table a{color:#176b8f;font-weight:700}.sm-instrument-group{margin:22px 0}.sm-instrument-group h4{color:#176b8f;margin:12px 0}.sm-question{border:1px solid var(--line);border-radius:14px;background:#fff;padding:14px 16px;margin:10px 0;min-width:0}.sm-question legend{padding:0 4px;font-weight:600;line-height:1.5}.sm-options{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.sm-options label{display:flex;align-items:flex-start;gap:5px;border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:13px;cursor:pointer;max-width:100%}.sm-options input{width:auto;min-width:15px;margin:3px 0 0}.sm-options label:has(input:checked){border-color:var(--blue);background:#eef7fa}.sm-notice{background:#eef7fa;border:1px solid #cce6ed;border-radius:12px;padding:13px 15px;margin:12px 0}.sm-notice b{color:#174b65}';
 document.head.appendChild(style);
 el.querySelectorAll('[data-sm-kind]').forEach(b=>b.addEventListener('click',()=>{
  el.querySelectorAll('[data-sm-kind]').forEach(x=>x.classList.toggle('active',x===b));
  renderForm(b.dataset.smKind);
 }));
 renderForm('estudiante');
}
document.addEventListener("DOMContentLoaded",init);
})();