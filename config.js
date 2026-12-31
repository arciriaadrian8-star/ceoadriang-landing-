// Lo único que se edita en este sitio. Los cambios aplican en todas las páginas.
const CONFIG={
  whatsapp:'573208652165',
  agenda:'https://calendly.com/arciriaadrian8/30min',
  academia:'https://makedrop.online/membresia?utm_source=mentoria&utm_medium=formulario',
  supabaseUrl:'https://igamytklamsrylaykazs.supabase.co',supabaseKey:'sb_publishable_MZ3M7pIOu9eb5ZqTr8XEaQ_IsAMqFN9', // clave pública: solo permite enviar aplicaciones, no leerlas
  metaPixel:'',
  // Código del video de YouTube (oculto sirve). Vacío = el video no aparece.
  videos:{aplicacion:'',clase:'',preparacion:'',nicolas:''},
  // Casos reales con permiso: {nombre:'',antes:'',ajuste:'',despues:'',video:''}
  casos:[
    {nombre:'Emilio, vende en Ecuador',antes:'nunca había vendido por internet.',ajuste:'buscamos producto en el nicho de salud.',despues:'encontró su primer producto ganador en los primeros 2 meses.',video:''},
    {nombre:'Santiago Mogollón, Bogotá',antes:'llegó sin experiencia.',ajuste:'buscamos juntos producto en belleza para mujeres.',despues:'tuvo su primer producto ganador en menos de 2 meses.',video:''}
  ]
};
const UTM={};new URLSearchParams(location.search).forEach((v,k)=>{if(/^(utm_(source|medium|campaign|content)|fbclid|ttclid)$/.test(k))UTM[k]=v.slice(0,200)});
async function guardarLead(lead){ // true si quedó guardado
  if(!CONFIG.supabaseUrl)return false;
  try{const r=await fetch(CONFIG.supabaseUrl+'/rest/v1/mentoria_leads',{method:'POST',headers:{apikey:CONFIG.supabaseKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({...lead,utm:UTM})});return r.ok}catch(e){return false}
}
async function guardarAvance(id,datos){ // guarda o actualiza la aplicación, aunque quede a medias
  try{const r=await fetch(CONFIG.supabaseUrl+'/rest/v1/rpc/guardar_aplicacion',{method:'POST',keepalive:true,headers:{apikey:CONFIG.supabaseKey,'Content-Type':'application/json'},body:JSON.stringify({p_id:id,p:{...datos,utm:UTM}})});return r.ok}catch(e){return false}
}
const telefono=(v,pais)=>{const t=v.replace(/\D/g,'');return pais==='Colombia'&&/^3\d{9}$/.test(t)?'57'+t:t};
document.addEventListener('DOMContentLoaded',()=>{
  const caja=(id,titulo)=>{const d=document.createElement('div'),f=document.createElement('iframe');d.className='video';f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id);f.title=titulo;f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture; fullscreen';f.loading='lazy';d.append(f);return d};
  document.querySelectorAll('[data-con-video]').forEach(e=>{if(!CONFIG.videos[e.dataset.conVideo])e.remove()});
  document.querySelectorAll('[data-video]').forEach(e=>{const id=CONFIG.videos[e.dataset.video];id?e.replaceWith(caja(id,e.dataset.titulo)):e.remove()});
  const c=document.getElementById('casos');
  if(c)CONFIG.casos.forEach(k=>{const d=document.createElement('div'),h=document.createElement('h3');h.textContent=k.nombre;d.append(h);[['Antes: ',k.antes],['Qué ajustamos: ',k.ajuste],['Después: ',k.despues]].forEach(([a,b])=>{const p=document.createElement('p');p.className='soft';p.textContent=a+b;d.append(p)});if(k.video)d.append(caja(k.video,'Caso de '+k.nombre));c.append(d)});
  document.querySelectorAll('a[data-sigue]').forEach(a=>{const q=new URLSearchParams(location.search),u=new URL(a.href);q.forEach((v,k)=>{if(/^(utm_\w+|fbclid|ttclid)$/.test(k))u.searchParams.set(k,v)});a.href=u});
});
