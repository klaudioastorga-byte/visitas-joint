// Rubros del trabajo: ficha guiada por rubro (se carga después del script principal)
(function(){
const OLD={"Climatización":"Climatización y ventilación","Corrientes débiles":"Corrientes débiles (datos, CCTV, citofonía)","Paneles solares":"Paneles solares fotovoltaicos","Fosas":"Fosas sépticas y tratamiento"};
const SN=["Sí","No"],SNN=["Sí","No","No sé"];
// campo: [etiqueta, tipo, opciones]  tipo: n=número, t=texto, o=una opción, m=varias opciones
const R=[
["Fundaciones y radier",[["Superficie (m²)","n"],["Espesor del radier (cm)","n"],["Tipo de terreno","o",["Plano","Con pendiente","Relleno","Napa alta"]],["Mejoramiento de suelo / compactación","o",SNN],["Armadura o malla requerida","t"],["Acceso para camión mixer","o",SN]]],
["Estructura y envolvente",[["Superficie a construir (m²)","n"],["N° de pisos","n"],["Sistema constructivo","o",["Albañilería","Hormigón","Madera","Metalcon","Mixto"]],["Tipo de cubierta","o",["Zinc","Teja asfáltica","Panel térmico","Losa","Otra"]],["Aislación térmica","o",SN],["Cubierta existente a retirar","o",SN]]],
["Revestimientos y terminaciones",[["Superficie (m²)","n"],["Tipo de terminación","m",["Pintura","Cerámica / porcelanato","Cielo","Piso flotante","Estuco","Revestimiento exterior"]],["Estado de la base","o",["Bueno","Requiere reparación","Obra gruesa"]],["Materiales provistos por","o",["Cliente","JOINT"]]]],
["Instalaciones sanitarias",[["N° de artefactos","n"],["Tipo de trabajo","o",["Nueva","Reparación","Ampliación"]],["Red de agua existente","o",["Cobre","PPR","PVC / CPR","No sé"]],["Alcantarillado","o",["Red pública","Fosa","No hay"]],["Calefón / termo","o",["Gas","Eléctrico","Solar","No hay"]],["Ubicación de matrices o cámaras","t"]]],
["Instalaciones eléctricas",[["Potencia contratada (kW)","n"],["Tablero existente","o",SN],["Circuitos nuevos","n"],["Puntos (enchufes y luces)","n"],["Tipo de trabajo","o",["Nueva","Ampliación","Reparación"]],["Requiere declaración SEC (TE1)","o",SNN]]],
["Estructuras metálicas",[["Tipo de estructura","o",["Cobertizo / techumbre","Escalera","Soporte","Reja","Estructura mayor"]],["Dimensiones (largo x ancho x alto, m)","t"],["Perfiles / acero","t"],["Terminación","o",["Anticorrosivo y esmalte","Galvanizado","Sin pintura"]],["Soldadura","o",["En obra","Prefabricado"]],["Fundación / anclaje","o",["Existente","Hacer"]]]],
["Climatización y ventilación",[["Superficie a climatizar (m²)","n"],["N° de equipos","n"],["Sistema","o",["Split","Multisplit","Ducto","Radiadores","Piso radiante","Ventilación mecánica"]],["Energía","o",["Eléctrica","Gas","Pellet","Leña"]],["Distancia unidad interior - exterior (m)","n"],["Alimentación eléctrica disponible","o",["Sí","Falta"]],["Equipos existentes","t"]]],
["Corrientes débiles (datos, CCTV, citofonía)",[["Puntos de datos","n"],["Cámaras CCTV","n"],["Tipo de cable","o",["Cat6","Cat5e","Fibra","No sé"]],["Citofonía / videoportero","o",SN],["Rack o gabinete","o",["Existente","Nuevo"]],["Canalización","o",["Existente","Nueva"]],["Distancia al punto central (m)","n"]]],
["Domótica",[["Sistemas a controlar","m",["Iluminación","Climatización","Cortinas","Alarma","Riego","Audio"]],["Plataforma","o",["Sin definir","Zigbee","Z-Wave","Wi-Fi","KNX","Existente"]],["Asistente de voz","o",["Alexa","Google","Apple","Ninguno"]],["Internet estable en el lugar","o",SN]]],
["Portones eléctricos",[["Tipo de portón","o",["Corredero","Batiente","Seccional","Levadizo"]],["Ancho (m)","n"],["Alto (m)","n"],["Peso aproximado (kg)","n"],["Material de la hoja","o",["Metal","Madera","Aluminio"]],["Hoja","o",["Existente","Nueva"]],["Alimentación 220V cercana","o",SN],["Accesorios","m",["Control remoto","Fotocelda","Lámpara","Citófono","Control por celular"]]]],
["Automatizaciones",[["Qué automatizar","m",["Portón","Riego","Iluminación","Bombas","Cortinas","Otro"]],["Tipo de mando","o",["Control remoto","App","Sensores","Temporizador"]],["Alimentación","o",["220V","Solar","Batería"]],["Detalle","t"]]],
["Paneles solares fotovoltaicos",[["Consumo mensual (kWh)","n"],["Cuenta de luz promedio ($)","n"],["Tipo de sistema","o",["Conectado a red (Net Billing)","Aislado (Off-grid)","Híbrido"]],["Superficie de instalación","o",["Techo zinc","Techo teja","Losa","Suelo"]],["Superficie disponible (m²)","n"],["Orientación","o",["Norte","Otra"]],["Sombras","o",SN],["Medidor bidireccional","o",SNN],["Distancia al tablero (m)","n"]]],
["Fosas sépticas y tratamiento",[["N° de personas","n"],["Tipo de sistema","o",["Fosa séptica","Planta de tratamiento","Cámara desgrasadora","Pozo absorbente"]],["Capacidad (L)","n"],["Tipo de suelo","o",["Arenoso","Arcilloso","Rocoso","No sé"]],["Nivel de napa","o",["Alto","Medio","Bajo","No sé"]],["Distancia a vivienda o pozo de agua (m)","n"],["Acceso para camión de limpieza","o",SN],["Drenes / infiltración","o",["Sí","No","A evaluar"]]]],
["Cobertizos",[["Dimensiones (largo x ancho, m)","t"],["Altura (m)","n"],["Estructura","o",["Madera","Metal","Metalcon"]],["Cubierta","o",["Zinc","Policarbonato","Teja asfáltica","Panel"]],["Piso","o",["Radier","Tierra","Existente"]],["Cierre","o",["Abierto","Parcial","Cerrado total"]]]],
["Cierres perimetrales",[["Largo total (ml)","n"],["Altura (m)","n"],["Tipo de cierre","o",["Reja metálica","Muro de albañilería","Malla Acma","Madera","Cierre eléctrico"]],["Terreno","o",["Plano","Con pendiente"]],["Incluye portón","o",SN],["Cierre existente a retirar","o",SN],["Pilares / fundaciones","o",["Hay","Hacer"]]]],
["Piscina",[["Dimensiones (largo x ancho x profundidad, m)","t"],["Tipo","o",["Hormigón","Fibra","Liner","Prefabricada"]],["Climatizada","o",SN],["Filtro y bomba","o",["Existente","Nuevos"]],["Acceso de maquinaria","o",SN],["Napa freática","o",SNN],["Terraza o deck","o",SN]]],
["Quincho",[["Superficie (m²)","n"],["Estructura","o",["Albañilería","Madera","Metal"]],["Cubierta","o",["Zinc","Teja","Policarbonato"]],["Equipamiento","m",["Parrilla","Chimenea","Horno","Lavaplatos"]],["Instalaciones","m",["Eléctrica","Agua","Alcantarillado","Gas"]],["Piso o radier","o",["Existe","Hacer"]]]],
["Entrega",[["Tipo de entrega","o",["Vivienda nueva","Obra terminada","Post-venta"]],["Recintos revisados","t"],["N° de observaciones","n"],["Recepción municipal","o",["Sí","No","En trámite"]],["Planos y EETT recibidos","o",SN],["Pendientes principales","t"],["Conformidad del cliente","o",["Conforme","Con reservas","No conforme"]]]]
];

const st=document.createElement("style");
st.textContent=".rb summary{cursor:pointer;font-size:15px;font-weight:700;color:var(--navy);display:flex;align-items:center;gap:8px;list-style:none}.rb summary::-webkit-details-marker{display:none}.rb summary::before{content:'▾';color:var(--or)}.rb:not([open]) summary::before{content:'▸'}.rb .chips{margin-bottom:2px}";
document.head.appendChild(st);

const dd=n=>{cur.rubros=cur.rubros||{};return cur.rubros[n]=cur.rubros[n]||{}};
const lleno=x=>Array.isArray(x)?x.length>0:String(x==null?"":x).trim()!=="";
const prog=r=>{const d=(cur.rubros||{})[r[0]]||{};return r[1].filter(f=>lleno(d[f[0]])).length+"/"+r[1].length};
function campo(r,f){const lb=f[0],tp=f[1],op=f[2],d=dd(r[0]),a=`data-r="${esc(r[0])}" data-f="${esc(lb)}"`;
 let h=`<label>${esc(lb)}</label>`;
 if(tp==="n")h+=`<input inputmode="decimal" ${a} value="${esc(d[lb]||"")}">`;
 else if(tp==="t")h+=`<input ${a} value="${esc(d[lb]||"")}">`;
 else h+=`<div class="chips">${op.map(o=>`<button type="button" class="chip ${(tp==="m"?(d[lb]||[]).includes(o):d[lb]===o)?"on":""}" ${a} data-o="${esc(o)}" data-m="${tp==="m"?1:0}">${esc(o)}</button>`).join("")}</div>`;
 return h}
function pg(n){const r=R.find(x=>x[0]===n),s=[...document.querySelectorAll("[data-pg]")].find(x=>x.dataset.pg===n);if(r&&s)s.textContent=prog(r)}
function pintar(){const box=$("#rub");if(!box)return;
 const sel=R.filter(r=>cur.categorias.includes(r[0]));
 box.innerHTML=sel.map((r,i)=>`<details class="card rb" open data-rb="${esc(r[0])}"><summary>${esc(r[0])} <span class="tag" data-pg="${esc(r[0])}">${prog(r)}</span></summary>${r[1].map(f=>campo(r,f)).join("")}<label>Notas</label><textarea id="nt${i}" data-n="${esc(r[0])}">${esc(dd(r[0]).Notas||"")}</textarea><button type="button" class="mic" data-mic="nt${i}" id="mc${i}">🎤 Dictar</button></details>`).join("");
 wireMics()}

vDatos=function(){
 cur.categorias=(cur.categorias||[]).map(c=>OLD[c]||c);
 $("#app").innerHTML=`<div class="card"><h2>Cliente y visita</h2>
 <label>Nombre del cliente</label><input id="cl" value="${esc(cur.cliente)}" autocomplete="off">
 <label>Dirección</label><input id="di" value="${esc(cur.direccion)}">
 <label>Contacto (teléfono / correo)</label><input id="co" value="${esc(cur.contacto)}">
 <div class="row"><div><label>Fecha</label><input type="date" id="fe" value="${cur.fecha}"></div>
 <div><label>Tipo (carpeta Drive)</label><select id="ti"><option ${cur.tipo==="Privado"?"selected":""}>Privado</option><option ${cur.tipo==="Público"?"selected":""}>Público</option></select></div></div>
 <label>Rubros del trabajo (toca para marcar)</label><div class="chips" id="chp">${R.map(r=>`<button type="button" class="chip ${cur.categorias.includes(r[0])?"on":""}" data-cat="${esc(r[0])}">${esc(r[0])}</button>`).join("")}</div>
 <div class="sum">Al marcar un rubro se abre abajo su ficha para completar.</div>
 <label>Tipo de trabajo solicitado</label><textarea id="tr" placeholder="Ej: ampliación 40 m², cambio de cubierta…">${esc(cur.trabajo)}</textarea>${micBtn("m1","tr")}
 <label>Observaciones generales</label><textarea id="ob">${esc(cur.observ)}</textarea>${micBtn("m2","ob")}</div>
 <div id="rub"></div>
 <button class="btn rd" id="del">Eliminar esta visita</button>`;
 bind("#cl","cliente");bind("#di","direccion");bind("#co","contacto");bind("#fe","fecha");bind("#ti","tipo");bind("#tr","trabajo");bind("#ob","observ");
 $("#del").onclick=async()=>{if(confirm("¿Eliminar la visita completa (fotos incluidas)?")){await DB.del(cur.id);home()}};
 const box=$("#rub");
 box.addEventListener("input",e=>{const t=e.target;
  if(t.dataset.f){dd(t.dataset.r)[t.dataset.f]=t.value;guardar();pg(t.dataset.r)}
  else if(t.dataset.n){dd(t.dataset.n).Notas=t.value;guardar()}},true);
 box.onclick=e=>{const b=e.target.closest("button.chip");if(!b)return;
  const d=dd(b.dataset.r),f=b.dataset.f,o=b.dataset.o;
  if(b.dataset.m==="1"){const a=Array.isArray(d[f])?d[f]:[],i=a.indexOf(o);if(i<0)a.push(o);else a.splice(i,1);d[f]=a;b.classList.toggle("on",i<0)}
  else{const on=d[f]===o;d[f]=on?"":o;b.parentNode.querySelectorAll(".chip").forEach(x=>x.classList.remove("on"));if(!on)b.classList.add("on")}
  guardar();pg(b.dataset.r)};
 $("#chp").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;
  const c=b.dataset.cat,i=cur.categorias.indexOf(c);
  if(i<0)cur.categorias.push(c);else cur.categorias.splice(i,1);
  b.classList.toggle("on",i<0);guardar();pintar();
  if(i<0){const el=[...document.querySelectorAll("#rub details")].find(x=>x.dataset.rb===c);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}};
 pintar();wireMics();
};

const _res=resumen;
resumen=function(v=cur){let t=_res(v);const ds=v.rubros||{};
 (v.categorias||[]).map(c=>OLD[c]||c).forEach(c=>{const d=ds[c]||{};
  const ls=Object.entries(d).filter(([k,x])=>lleno(x));
  if(ls.length){t+=`\n${c.toUpperCase()}\n`;ls.forEach(([k,x])=>t+=`- ${k}: ${Array.isArray(x)?x.join(", "):x}\n`)}});
 return t};const _ve=vExport;vExport=function(){_ve();const c=document.createElement("div");c.className="card";c.innerHTML='<h2>Para Claude</h2><div class="sum" style="margin:0 0 10px">Copia los datos de la visita y pégalos en tu proyecto de Claude. Las fotos están en la carpeta de la visita en Drive.</div><button class="btn or" id="cc">Copiar para Claude</button>';$("#app").appendChild(c);$("#cc").onclick=async()=>{const t="Prepara el informe de visita y la cotización de esta visita técnica con mis plantillas.

"+resumen()+"
Carpeta en Drive: Visitas a terreno / "+cur.tipo+" / "+(cur.carpeta||"(aún sin enviar)")+"
";try{await navigator.clipboard.writeText(t);toast("Copiado. Pégalo en tu proyecto de Claude")}catch(e){try{await navigator.share({text:t})}catch(x){toast("No se pudo copiar")}}}};const _ve=vExport;vExport=function(){_ve();const c=document.createElement("div");c.className="card";c.innerHTML='<h2>Para Claude</h2><div class="sum" style="margin:0 0 10px">Copia los datos de la visita y pégalos en tu proyecto de Claude. Las fotos están en la carpeta de la visita en Drive.</div><button class="btn or" id="cc">Copiar para Claude</button>';$("#app").appendChild(c);$("#cc").onclick=async()=>{const t="Prepara el informe de visita y la cotización de esta visita técnica con mis plantillas.

"+resumen()+"
Carpeta en Drive: Visitas a terreno / "+cur.tipo+" / "+(cur.carpeta||"(aún sin enviar)")+"
";try{await navigator.clipboard.writeText(t);toast("Copiado. Pégalo en tu proyecto de Claude")}catch(e){try{await navigator.share({text:t})}catch(x){toast("No se pudo copiar")}}}};
})();
