/* LAS BODAS. Para añadir una: agrega una línea y sube el número ?v= de web.js en index.html.
   La primera es la que sale grande en la portada. [ID de YouTube, pareja, duración] */
const BODAS=[
 ['iOdIwNEGRU8','Fernanda & Kevin','15:23'],
 ['GlZd1GEfUT4','Carlos & Medalit','09:17'],
 ['nae8a4YYKiw','David & Chabeli','11:31'],
];
/* Lo que se puede pedir en el formulario: [inglés, español] */
const TIPOS=[['Full wedding film','Película completa'],['Highlight','Highlight'],['Color only','Solo color'],['Ongoing editing for a studio','Edición continua para productora'],['Not sure yet','Aún no lo sé']];
/* Tira de imágenes: salen del portafolio principal */
const PORTAFOLIO='https://nikol000001.github.io/NikolEdits/';
const TIRA=[['Documental_Futbol','h'],['Hotel_Taburiente','v'],['Alessandro_Zorro','v'],['Barstow_Pool','v'],['MotionGraphics','h'],['Dra_Alejandra_Reel_1','v'],['Laura_Streetwear_Japones','v'],['Moto_Edit','v'],['Everglades_Teaser','h'],['Podcast_1','v'],['Got_Coffee_1','v'],['Comercial_1','v'],['Fortnite_KVB','h'],['Virola_1942','v'],['Comercial_10','v'],['Bandada_Aislamiento','v']];

const EMAIL='nikjarqui@gmail.com', W3F_KEY='7a11d596-e7a3-4f39-a8c4-a833460774dd', W3F_URL='https://api.web3forms.com/submit';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const EN={title:'Nikol Jaramillo, wedding video editor',nWork:'Weddings',nTalk:'Contact',h1:'Weddings worth watching again.',sub:'I\'m Nikol, a wedding video editor. You send the footage, I send back a film ready to deliver.',cta:'Tell me about the wedding',hWork:'Watch the full weddings',hTools:'What I work with',tPr:'Editing, sound and delivery',tDv:'Color grading',all:'See my other videos',allSub:'Main portfolio',h2:'Tell me about the wedding.',pref:'Write to me the way you prefer',wMail:'Email',wCopy:'Copy my email',fType:'What do you need?',fMail:'Your email',fMsg:'Anything else? (optional)',fPh:'A link to your footage, the length you want, the date you need it...',send:'Send',close:'Close',prev:'Previous',next:'Next',like:'I want one like this',play:'Play',copied:'Copied',sending:'Sending...',ok:'Got it. I\'ll reply to your email.',bad:'It could not be sent. Write to me at '+EMAIL,ex:'I liked: '};
const ES={title:document.title,fPh:'Un enlace a tu material, la duración que quieres, la fecha en que lo necesitas...',copied:'Copiado',sending:'Enviando...',ok:'Listo, me llegó. Te respondo a tu correo.',bad:'No se pudo enviar. Escríbeme a '+EMAIL,ex:'Me gustó: '};
$$('[data-t]').forEach(e=>ES[e.dataset.t]=e.textContent);
let L='en'; try{L=localStorage.getItem('nikol-lang')||((navigator.language||'').startsWith('es')?'es':'en')}catch(e){} L=new URLSearchParams(location.search).get('lang')||L; if(L!=='es')L='en';
const t=k=>(L==='es'?ES:EN)[k], li=()=>L==='es'?1:0;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches, mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
const reel=$('#reel'), grid=$('#grid'), form=$('#form');

/* Miniatura de YouTube en grande; si ese video no la tiene, la normal */
function thumb(img,id){
  const small=()=>{ img.onload=img.onerror=null; img.src=`https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
  img.onerror=small; img.onload=()=>{ if(img.naturalWidth<=120)small() };
  img.src=`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}
thumb($('img',reel),BODAS[0][0]); $('#reelName').textContent=BODAS[0][1];
grid.innerHTML=BODAS.map(([,n,d],i)=>`<button type="button" class="card" data-i="${i}"><span class="shot"><img alt="" loading="lazy"></span><b>${n.replace('&','&amp;')}</b><span class="soft">${d}</span></button>`).join('');
$$('.card img').forEach((m,i)=>thumb(m,BODAS[i][0]));
$('#strip').innerHTML=TIRA.map(([n,o])=>`<img src="${PORTAFOLIO}Videos/Posters/${n}.jpg" alt="" loading="lazy" style="aspect-ratio:${o==='h'?'16/9':'9/16'}">`).join('');

const words=s=>s.split(' ').map((w,i)=>`<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
function draw(){
  document.documentElement.lang=L; document.title=t('title');
  $$('[data-t]').forEach(e=>e.classList.contains('split')?e.innerHTML=words(t(e.dataset.t)):e.textContent=t(e.dataset.t));
  $$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph)); $$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
  $('.cv').href=`${PORTAFOLIO}CV_NIKOL_${L.toUpperCase()}.pdf`; reel.setAttribute('aria-label',t('play')+': '+BODAS[0][1]);
  const sel=form.elements.type?.value; $('#pick').innerHTML=TIPOS.map((k,i)=>`<label><input type="radio" name="type" value="${i}"${String(i)===sel?' checked':''}><span>${k[li()]}</span></label>`).join('');
}
$$('[data-l]').forEach(b=>b.onclick=()=>{ L=b.dataset.l; try{localStorage.setItem('nikol-lang',L)}catch(e){} document.body.classList.remove('enter'); draw() });
document.body.classList.add('enter'); draw();

/* Con ratón: disco que acompaña sobre los videos */
if(mouse&&!calm){
  const d=document.createElement('div'); d.id='disc'; d.setAttribute('aria-hidden','true'); document.body.append(d); document.body.classList.add('has-disc');
  let x=0,y=0,a=0,b=0; addEventListener('pointermove',e=>{ x=e.clientX;y=e.clientY; const s=e.target.closest?.('.shot,#reel'); if(s&&!d.classList.contains('on')){a=x;b=y} d.classList.toggle('on',!!s); if(s)d.textContent=L==='es'?'Ver':'Play' });
  document.addEventListener('scroll',()=>d.classList.remove('on'),{passive:true}); document.addEventListener('pointerleave',()=>d.classList.remove('on'));
  (function go(){ a+=(x-a)*.22; b+=(y-b)*.22; d.style.transform=`translate(${a}px,${b}px)`; requestAnimationFrame(go) })();
}

/* Reproductor */
const dlg=$('#player'), fr=$('iframe',dlg); let n=0;
function open(i){
  n=(i+BODAS.length)%BODAS.length; const [id,name,dur]=BODAS[n];
  fr.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`; $('#yt').href='https://youtu.be/'+id;
  $('#pName').textContent=name; $('#pInfo').textContent=dur;
  $('#disc')?.classList.remove('on'); if(!dlg.open)dlg.showModal(); document.documentElement.style.overflow='hidden';
}
reel.onclick=$('#play').onclick=()=>open(0);
grid.onclick=e=>{ const c=e.target.closest('.card'); if(c)open(+c.dataset.i) };
$('#prev').onclick=()=>open(n-1); $('#next').onclick=()=>open(n+1); $('#close').onclick=()=>dlg.close();
dlg.addEventListener('keydown',e=>{ if(e.key==='ArrowRight')open(n+1); if(e.key==='ArrowLeft')open(n-1) });
dlg.addEventListener('click',e=>{ if(e.target===dlg||e.target.classList.contains('view'))dlg.close() });
dlg.addEventListener('close',()=>{ fr.removeAttribute('src'); document.documentElement.style.overflow='' });
$('#like').onclick=()=>{ const m=form.message; dlg.close(); document.documentElement.style.overflow=''; if(!m.value.trim()||/^(I liked|Me gustó): [^\n]*$/.test(m.value))m.value=t('ex')+BODAS[n][1]; $('#contacto').scrollIntoView(); form.email.focus({preventScroll:true}) };

/* Contacto */
$('#copy').onclick=async()=>{ try{await navigator.clipboard.writeText(EMAIL)}catch(e){ const i=document.createElement('textarea'); i.value=EMAIL; document.body.append(i); i.select(); document.execCommand('copy'); i.remove() } $('#copied').textContent=t('copied'); setTimeout(()=>$('#copied').textContent='',2500) };
form.onsubmit=async e=>{
  e.preventDefault(); if(form._honey.value)return;
  const b=$('.send',form), st=$('#status'), email=form.email.value.trim(), k=form.elements.type.value;
  b.disabled=true; b.textContent=t('sending'); st.textContent='';
  try{
    const r=await fetch(W3F_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:W3F_KEY,subject:'Nueva boda desde el portafolio: '+email,from_name:'Portafolio de bodas',email,'Qué necesita':k?TIPOS[k][1]:'Sin elegir',message:form.message.value.trim()||'(sin mensaje)','Idioma de la página':L.toUpperCase()})});
    const j=await r.json(); if(!r.ok||String(j.success)!=='true')throw 0; form.reset(); st.textContent=t('ok');
  }catch(_){ st.textContent=t('bad') }
  b.disabled=false; b.textContent=t('send');
};
