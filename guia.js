// Guía de diagnóstico en terreno (orientativa). Texto propio de JOINT.
(function(){
// [nombre, categoría, prioridad sugerida, señales, causas probables, qué verificar, reparación típica]
const G=[
["Fisura fina en mapa (superficial)","Fisuras","Baja","Red de líneas finas sin dirección, solo en la capa superficial","Secado rápido, curado insuficiente, exceso de agua o finos","Si atraviesa el espesor; si hay humedad o sales; si crece","Limpiar, sellar con revestimiento flexible o repetir la capa superficial; no inyectar sin saber si está activa"],
["Fisura vertical en muro o junta pilar-muro","Fisuras","Media","Línea vertical en el paño o en el encuentro con el pilar; reaparece tras pintar","Retracción del mortero, falta de amarre o de junta de control, movimiento térmico","Si hay desnivel entre caras; si está activa (testigo de yeso o fisurómetro)","Abrir en V, sellar con material elástico o malla localizada; monitorear antes de cerrar"],
["Fisura diagonal en esquina de puerta o ventana","Fisuras","Alta","Línea inclinada (30–60°) que nace en la esquina del vano","Falta de dintel o contradintel, movimiento diferencial, asentamiento","Dinteles, trabado de puertas, otras fisuras similares","Evaluación de ingeniero estructural antes de reparar el revestimiento"],
["Fisura en encuentro muro-losa","Fisuras","Media","Línea horizontal en la unión de muro de hormigón con losa","Retracción o movimiento diferencial en la junta","Largo, ancho y si hay humedad asociada","Sellar con material elástico y monitorear"],
["Fisura por flexión en viga o losa","Fisuras","Alta","Fisuras perpendiculares al eje en la zona traccionada; posible flecha","Sobrecarga, armadura o sección insuficiente, cambio de uso","Ancho, espaciamiento, flecha, cargas actuales, reformas","Restringir sobrecargas y solicitar evaluación de ingeniero estructural; no reparar antes"],
["Coqueras (nidos de piedra)","Hormigón","Media","Vacíos y áridos expuestos en la superficie del hormigón","Vibrado insuficiente, colocación deficiente, moldaje poco hermético","Profundidad, extensión, armadura a la vista","Picar hasta hormigón sano, limpiar y reparar con mortero de reparación; si es profunda, evaluación estructural"],
["Armadura expuesta y óxido con desprendimiento","Hormigón","Alta","Fierro a la vista, manchas de óxido, hormigón que se descascara","Poco recubrimiento, ingreso de agua, carbonatación","Pérdida de sección del fierro, extensión, causa del ingreso de agua","Picar, limpiar el fierro, tratar con anticorrosivo y reponer con mortero de reparación; corregir la fuente de humedad"],
["Eflorescencias (sales blancas)","Humedad","Baja","Depósitos blancos pulverulentos en muros","Agua que migra por el muro y arrastra sales","Origen del agua; si repite tras limpiar","Eliminar la fuente de agua, cepillar en seco y proteger; limpiar antes de pintar"],
["Humedad por capilaridad (ascendente)","Humedad","Media","Mancha desde el nivel del suelo hacia arriba, pintura que se desprende, sales","Falta de barrera hidrófuga, terreno o jardinera contra el muro","Altura de la mancha, drenaje del terreno, jardineras","Corregir drenaje y niveles, barrera hidrófuga o impermeabilización, reponer revestimiento una vez seco"],
["Filtración por techumbre o membrana","Humedad","Alta","Manchas en cielo o muros, goteo en lluvia, membrana quebrada o con parches","Envejecimiento de la membrana, parches mal hechos, mala pendiente","Recorrido del agua con cámara termográfica; estado de membrana, remates y pendientes","Reponer membrana en sectores dañados, corregir pendientes y remates; reparar terminaciones solo después"],
["Condensación y hongos","Humedad","Media","Manchas negras en esquinas y cielos, vidrios empañados","Poca ventilación, puentes térmicos, mucha humedad ambiental","Ventilación, extractores, aislación en la zona","Mejorar ventilación, tratar con fungicida, limpiar y pintar con pintura antihongos"],
["Filtración en terraza, balcón o bajada de aguas lluvias","Humedad","Alta","Humedad bajo terraza, bajadas con goteo, ducto en contrapendiente","Impermeabilización dañada, falta de pendiente, bajada obstruida","Pendiente hacia el desagüe, estado de sellos y bajadas","Reimpermeabilizar, corregir pendiente y desagües, limpiar bajadas"],
["Fuga en baño o cocina (red sanitaria)","Humedad","Alta","Humedad en muro o cielo contiguo a baño o cocina, olor a humedad","Fuga en cañería, sello de artefacto o ducha deteriorado","Prueba de presión, sellos, sifones y artefactos","Reparar el tramo o sello con gásfiter, secar y luego reparar terminaciones"],
["Hojalatería y canaletas deterioradas","Techumbre","Media","Canaleta oxidada o suelta, rebalses, remates levantados","Falta de mantención, oxidación, mala fijación","Pendiente de canaletas, uniones, obstrucciones","Reponer hojalatería, limpiar canaletas y sellar uniones"],
["Fijaciones de cubierta sueltas o sin sello","Techumbre","Media","Tornillos flojos o sin golilla, planchas movidas","Dilatación, golillas envejecidas, mala instalación","Cantidad de fijaciones afectadas, estado de golillas","Reapretar o reemplazar con golilla y sellante"],
["Pintura o estuco con ampollas o desprendimiento","Terminaciones","Baja","Pintura que se levanta, estuco hueco al golpear","Humedad detrás del revestimiento, mala preparación","Zona hueca, humedad, origen del agua","Eliminar la fuente de humedad, retirar lo suelto, reparar y pintar"],
["Cerámica o porcelanato con sopladuras o fragüe dañado","Terminaciones","Media","Sonido hueco, piezas sueltas, fragüe suelto","Adhesivo insuficiente, humedad, movimiento del soporte","Extensión de piezas huecas, humedad bajo el piso","Retirar y reponer piezas, renovar fragüe y sellos"],
["Piso desnivelado o piso flotante hinchado","Terminaciones","Media","Ondulaciones, bordes levantados, juntas abiertas","Humedad bajo el piso, falta de junta perimetral, nivel de base","Humedad con higrómetro, nivel de la base","Eliminar la humedad, nivelar la base y reponer el piso dañado"],
["Puertas o ventanas descuadradas o con sellos dañados","Terminaciones","Media","Puerta que roza, ventana que filtra aire o agua","Deformación del marco, sellos envejecidos, movimiento del muro","Aplome, bisagras, sellos y gotero","Ajustar o reponer quincallería, renovar sellos; revisar si hay fisuras asociadas"],
["Tablero eléctrico sin rotular o con protecciones mal dimensionadas","Eléctrico","Alta","Sin diagrama unilineal, diferencial menor que la suma de automáticos, faltan falsos polos","Instalación y mantención deficientes","Rotulación, calibre de protecciones, prueba del diferencial","Normalización por instalador eléctrico autorizado SEC"],
["Agua en canalización, ducto o luminaria","Eléctrico","Alta","Goteo por ducto eléctrico, luminaria que corta el circuito o hace ruido","Filtración desde la cubierta que llega a la instalación","Recorrido del agua; no usar los circuitos afectados","Eliminar la filtración en el origen, secar y revisar con instalador SEC"],
["Luminaria descolgada o con conexiones expuestas","Eléctrico","Alta","Embutido suelto, cables a la vista","Fijación deficiente, intervención sin cuidado","Estado de la conexión y del circuito","Fijar y aislar con instalador SEC; no manipular energizado"],
["Fuga o goteo en grifería o sifón","Sanitario","Media","Goteo bajo lavamanos o lavaplatos, humedad en el mueble","Sello o unión suelta, sifón dañado","Uniones, llaves de paso, humedad en el mueble","Reapretar o reponer sellos y sifón; secar el mueble"],
["Ducto de extractor con agua o mal conectado","Climatización","Media","Agua en el ducto, extractor con ruido o sin tiro","Remate de ducto en cubierta sin sello, ducto sin pendiente","Remate en cubierta, pendiente y conexión eléctrica","Sellar el remate, corregir pendiente y revisar extractor y conexión"],
["Corrosión en estructura metálica","Metálicas","Media","Óxido, pérdida de pintura, hojuelas de óxido","Sin protección anticorrosiva, humedad o salpicaduras","Pérdida de espesor, soldaduras y bases de pilares","Desbaste, convertidor de óxido, anticorrosivo y esmalte; sellar la base"],
["Cierre o muro perimetral desaplomado o fisurado","Estructura","Alta","Inclinación visible, fisuras escalonadas, separación de pilares","Fundación insuficiente, empuje de terreno, falta de drenaje","Aplome con nivel, fundaciones y drenaje","Evaluación estructural; apuntalar si hay riesgo de caída"]
];
const CATS=["Todas"].concat([...new Set(G.map(g=>g[1]))]);
let cat="Todas",q="";
function lista(){
 const ql=q.toLowerCase();
 return G.map((g,i)=>[g,i]).filter(([g])=>(cat==="Todas"||g[1]===cat)&&(!ql||g.join(" ").toLowerCase().includes(ql)))
 .map(([g,i])=>`<details class="card" style="margin:8px 0"><summary style="font-weight:700;cursor:pointer">${esc(g[0])} <span style="font-weight:400;color:#667">· ${esc(g[2])}</span></summary>
 <div class="sum" style="margin:8px 0 0"><b>Señales:</b> ${esc(g[3])}<br><b>Causas probables:</b> ${esc(g[4])}<br><b>Qué verificar:</b> ${esc(g[5])}<br><b>Reparación típica:</b> ${esc(g[6])}</div>
 <div class="row" style="margin-top:8px"><button class="btn or sm" data-p="${i}">⚠️ Usar como problema</button><button class="btn gr sm" data-r="${i}">🔧 Usar como trabajo</button></div></details>`).join("")||'<div class="empty">Sin resultados.</div>'}
function abrir(){
 const o=document.createElement("div");o.id="gd";o.style.cssText="position:fixed;inset:0;background:#f3f5f8;z-index:40;overflow:auto;padding:12px";
 o.innerHTML=`<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><h2 style="margin:0;flex:1">Guía de diagnóstico</h2><button class="btn rd sm" id="gx">Cerrar</button></div>
 <div class="sum" style="margin:0 0 8px">Orientación para identificar el tipo de falla y su reparación típica. No reemplaza la evaluación de un profesional habilitado.</div>
 <input id="gq" placeholder="Buscar: fisura, humedad, tablero…" style="width:100%;margin-bottom:8px"><div id="gc" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px"></div><div id="gl"></div>`;
 document.body.appendChild(o);
 const pc=()=>{$("#gc").innerHTML=CATS.map(c=>`<button class="btn ${c===cat?"or":"gr"} sm" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  document.querySelectorAll("#gc [data-c]").forEach(b=>b.onclick=()=>{cat=b.dataset.c;pc();pl()})};
 const usar=(i,t)=>{const g=G[i];const h=$("#hd");if(!h){o.remove();return}
  $("#ht").value=t;h.value=t==="problema"?`${g[0]}. Señales: ${g[3]}. Causa probable: ${g[4]}.`:`${g[6]} (${g[0]}).`;
  $("#hp").value=g[2];o.remove();h.focus();toast("Cargado: agrega la ubicación y toca Agregar")};
 const pl=()=>{$("#gl").innerHTML=lista();
  document.querySelectorAll("#gl [data-p]").forEach(b=>b.onclick=()=>usar(+b.dataset.p,"problema"));
  document.querySelectorAll("#gl [data-r]").forEach(b=>b.onclick=()=>usar(+b.dataset.r,"tarea"))};
 $("#gx").onclick=()=>o.remove();$("#gq").oninput=e=>{q=e.target.value;pl()};pc();pl()}
const _vh=vHall;
vHall=function(){_vh();const c=document.createElement("div");c.className="card";
 c.innerHTML='<button class="btn gr" id="gdb">📖 Guía de diagnóstico (tipo de falla y reparación)</button>';
 $("#app").insertBefore(c,$("#app").firstChild);$("#gdb").onclick=abrir};
})();
