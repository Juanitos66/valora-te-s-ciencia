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
 const el=root();if(!el)return;
 const search=document.getElementById('sm-center-search');
 if(search){
  const rows=[...document.querySelectorAll('#sm-center-list tr, #sm-emsad-list tr')];
  const count=document.getElementById('sm-center-count');
  search.addEventListener('input',()=>{
   const q=search.value.trim().toLocaleLowerCase('es');
   let visible=0;
   rows.forEach(row=>{const match=(row.dataset.search+' '+row.textContent).toLocaleLowerCase('es').includes(q);row.hidden=!match;if(match)visible++;});
   count.textContent=visible+' de '+rows.length+' centros';
  });
 }
 const style=document.createElement('style');
 style.textContent='.sm-directory-tools{display:flex;gap:18px;align-items:end;justify-content:space-between;flex-wrap:wrap;margin:12px 0}.sm-directory-tools label{display:block;flex:1;min-width:230px}.sm-directory-tools input{display:block;max-width:480px;margin-top:6px}.sm-directory-table th{background:#edf4f8;color:#173042;position:sticky;top:0}.sm-directory-table tr[hidden]{display:none}.sm-directory-table td:first-child{font-weight:850;color:var(--blue)}.sm-directory-table a{color:#176b8f;font-weight:700}';
 document.head.appendChild(style);
 el.querySelectorAll('[data-sm-kind]').forEach(b=>b.addEventListener('click',()=>{
  el.querySelectorAll('[data-sm-kind]').forEach(x=>x.classList.toggle('active',x===b));
  renderForm(b.dataset.smKind);
 }));
 renderForm('estudiante');
}
document.addEventListener("DOMContentLoaded",init);
})();