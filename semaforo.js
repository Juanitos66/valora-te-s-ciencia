/* SEMÁFORO CECyTE–EMSaD TLAXCALA · prototipo de interfaz
   No almacena ni transmite respuestas. La captura institucional se habilitará
   después de aprobar instrumentos, directorio, aviso de privacidad y backend seguro. */
(function(){
"use strict";
const instruments={
 estudiante:[
 ["Bienestar socioemocional","En las últimas semanas he contado con alguien de confianza para hablar cuando tengo una preocupación."],
 ["Bienestar socioemocional","He podido reconocer lo que siento y expresar mis emociones de manera respetuosa."],
 ["Autocuidado y salud","Tengo información suficiente para tomar decisiones que cuiden mi salud."],
 ["Prevención y seguridad","Sé cómo actuar si alguien me presiona para consumir alcohol u otras sustancias."],
 ["Convivencia y violencia","En mi centro educativo me siento tratado(a) con respeto y seguridad."],
 ["Apoyo familiar y social","Cuento con personas adultas que me escuchan y apoyan."],
 ["Trayectoria escolar","Cuando tengo dificultades académicas, sé a quién acudir en mi escuela."],
 ["Proyecto de vida","Tengo metas personales o académicas que me motivan."]
 ],
 docente:[
 ["Detección y acompañamiento","Identifico señales que indican que un estudiante podría necesitar acompañamiento."],
 ["Convivencia escolar","En mi centro existen acciones para prevenir acoso, violencia y discriminación."],
 ["Protocolos","Conozco las rutas institucionales para canalizar situaciones que requieren atención."],
 ["Formación","He recibido capacitación suficiente para orientar y canalizar de forma responsable."],
 ["Redes de apoyo","Conozco los servicios internos y externos disponibles para apoyar al alumnado."],
 ["Participación","Puedo participar en acciones preventivas coordinadas con familias y comunidad."]
 ],
 directivo:[
 ["Gestión institucional","El centro cuenta con un diagnóstico actualizado de necesidades de bienestar y prevención."],
 ["Protocolos","Los protocolos de actuación y canalización son conocidos por el personal."],
 ["Equipo responsable","Existe personal designado y capacitado para coordinar acciones preventivas."],
 ["Vinculación","El centro mantiene vínculos con servicios de salud y protección pertinentes."],
 ["Seguimiento","Las acciones preventivas cuentan con responsables, metas y seguimiento."],
 ["Protección de datos","Existen medidas para resguardar información sensible y limitar accesos."]
 ]
};
const scale=["Nunca","Casi nunca","A veces","Casi siempre","Siempre","Prefiero no responder"];
const root=()=>document.getElementById("semaforo");
function renderForm(kind){
 const host=document.getElementById("sm-form");
 const qs=instruments[kind];
 host.innerHTML='<div class="sm-notice"><b>Instrumento en revisión.</b> Esta vista permite conocer la estructura. Las respuestas no se guardan ni se envían.</div>'+
 qs.map((q,i)=>'<fieldset class="sm-question"><legend><span>'+q[0]+'</span><br>'+q[1]+'</legend><div class="sm-options">'+scale.map((s,j)=>'<label><input type="radio" name="smq'+i+'" value="'+j+'"> '+s+'</label>').join("")+'</div></fieldset>').join("")+
 '<button class="btn" id="sm-preview" type="button">Revisar respuestas</button> <button class="btn alt" id="sm-clear" type="button">Limpiar</button><p id="sm-feedback" class="small" aria-live="polite"></p>';
 document.getElementById("sm-preview").addEventListener("click",()=>{
  const answered=qs.filter((_,i)=>host.querySelector('input[name="smq'+i+'"]:checked')).length;
  document.getElementById("sm-feedback").textContent="Respuestas marcadas: "+answered+" de "+qs.length+". No se generó un nivel de riesgo ni se guardó información.";
 });
 document.getElementById("sm-clear").addEventListener("click",()=>{renderForm(kind)});
}
function init(){
 const el=root();if(!el)return;const style=document.createElement("style");style.textContent=`
.sm-hero{background:linear-gradient(130deg,#14213d,#24528a 62%,#087f8c);color:#fff;border-radius:25px;padding:clamp(24px,4vw,42px);margin-bottom:20px}.sm-hero h2{font-size:clamp(29px,4vw,45px);margin:12px 0}.sm-hero p{max-width:850px}.sm-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:22px}.sm-stats div{background:#ffffff18;border:1px solid #ffffff35;border-radius:15px;padding:14px}.sm-stats strong{display:block;font-size:30px}.sm-stats span{font-size:12px}.sm-indicators{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}.sm-indicators>div{border:1px solid var(--line);border-radius:14px;padding:15px;display:grid;grid-template-columns:18px 1fr;gap:5px 9px;align-items:center}.sm-indicators strong{grid-column:2;font-size:20px;color:var(--navy)}.sm-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:#9aa7b2}.sm-dot.green{background:#27965b}.sm-dot.yellow{background:#e2a323}.sm-dot.red{background:#c44747}.sm-dot.neutral{background:#9aa7b2}.sm-legend{display:flex;gap:18px;flex-wrap:wrap;margin:16px 0;font-size:13px}.sm-legend span{display:flex;align-items:center;gap:7px}.sm-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.sm-question{border:1px solid var(--line);border-radius:15px;padding:16px;margin:12px 0}.sm-question legend{font-weight:700;padding:0 6px}.sm-question legend span{font-size:11px;text-transform:uppercase;letter-spacing:.6px;color:#087f8c}.sm-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-top:10px}.sm-options label{border:1px solid var(--line);border-radius:10px;padding:9px;font-size:13px}.sm-options input{width:auto}.sm-notice{background:#fff7e6;border:1px solid #f2d49a;border-radius:12px;padding:13px;margin:14px 0}@media(max-width:600px){.sm-stats{grid-template-columns:1fr}.sm-tabs button{flex:1}.sm-options{grid-template-columns:1fr}}`;
document.head.appendChild(style);
 el.querySelectorAll("[data-sm-kind]").forEach(b=>b.addEventListener("click",()=>{
  el.querySelectorAll("[data-sm-kind]").forEach(x=>x.classList.toggle("active",x===b));
  renderForm(b.dataset.smKind);
 }));
 renderForm("estudiante");
}
document.addEventListener("DOMContentLoaded",init);
})();