/* ===== CONFIG ===== */
const WA='5587988470124';
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const SITE=location.origin.startsWith('http')?location.origin:'https://SEU-DOMINIO.vercel.app';
const IMG='static/';
const P=PRODUCTS; /* vem de produtos.js */

const T={
 landing:{name:'Landing page',plural:'Landing pages',price:'R$ 310',time:'5 a 7 dias úteis',rev:'2 rodadas',
  h:'Uma página, um objetivo: <span class="cy">gerar contatos.</span>',
  d:'Apresenta o seu serviço e leva o visitante direto a um formulário ou ao WhatsApp.',
  pts:['Foco total em uma ação','Formulário que chega no seu e-mail','Visual alinhado à sua marca'],cta:'Quero uma landing page'},
 cardapio:{name:'Cardápio online',plural:'Cardápios online',price:'R$ 350',time:'5 a 7 dias úteis',rev:'2 rodadas',
  h:'Seu cardápio online com <span class="cy">pedido pelo WhatsApp.</span>',
  d:'Categorias, fotos e preços organizados, com o cliente enviando o pedido direto para você.',
  pts:['Categorias, fotos e preços','Pedido enviado pelo WhatsApp','Fácil de atualizar'],cta:'Quero um cardápio online'},
 institucional:{name:'Site institucional',plural:'Sites institucionais',price:'R$ 410',time:'1 a 2 semanas',rev:'2 rodadas',
  h:'Sua empresa com <span class="cy">presença profissional.</span>',
  d:'Até 5 páginas para apresentar quem você é, o que oferece e como falar com você.',
  pts:['Até 5 páginas','Botão de WhatsApp e formulário','Pronto para aparecer no Google'],cta:'Quero um site institucional'},
 agendamento:{name:'Site de agendamento',plural:'Sites de agendamento',price:'R$ 520',time:'1 a 2 semanas',rev:'3 rodadas',
  h:'Agendamento online com <span class="cy">painel para você gerenciar.</span>',
  d:'Página de serviços, agendamento que leva o cliente ao WhatsApp e painel para controlar os horários.',
  pts:['Página de serviços','Agendamento pelo WhatsApp','Painel do profissional'],cta:'Quero um site de agendamento'},
 sistema:{name:'Sistemas',plural:'Sistemas',price:'R$ 1.200',time:'Definido no orçamento',rev:'3 por etapa',
  h:'Um sistema feito para <span class="cy">a sua rotina.</span>',
  d:'Organize e automatize processos da empresa com uma solução criada sob medida.',
  pts:['Desenhado a partir do seu processo','Entrega por etapas','Evolui junto com o negócio'],cta:'Quero um sistema web'}
};
const SECTORS=['Todos','Alimentação','Barbearia','Beleza','Saúde','Serviços','Comércio','Educação'];

/* ===== UTIL ===== */
const $=s=>document.querySelector(s);
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

P.forEach(p=>{p.share=`${SITE}/modelo/${p.slug}`});
function prodHref(p){return p.kind==='media'?`sistema.html?m=${p.slug}`:(p.url||wa(`Olá! Tenho interesse no modelo "${p.n}".`))}
function prodLabel(p){return p.kind==='media'?'Ver fotos e vídeos →':(p.url?'Ver site ↗':'Quero um modelo assim →')}
function hydrate(root){(root||document).querySelectorAll('img[data-img]').forEach(i=>{i.onerror=()=>i.remove();i.src=IMG+i.dataset.img;i.removeAttribute('data-img')})}

/* links de WhatsApp */
const hello='Olá! Vim pelo site da Impulse Studio e gostaria de um orçamento.';
['heroWa','fwa','wf'].forEach(id=>$('#'+id).href=wa(hello));
$('#hwa').href='#contato';
$('#yr').textContent=new Date().getFullYear();

/* ===== BANDAS POR TIPO ===== */
$('#bands').innerHTML=Object.keys(T).map((k,i)=>{const t=T[k];return `
<section class="band" id="t-${k}"><div class="bgphoto"><img data-img="bg-${k}.jpg" alt="" loading="lazy"></div><div class="wrap two${i%2?' alt':''}">
 <div class="rv"><span class="kick">0${i+1} · ${t.name}</span><h2>${t.h}</h2><p class="lead">${t.d}</p>
  <ul class="ck">${t.pts.map(p=>`<li>${p}</li>`).join('')}</ul>
  <div class="photo wide" data-label="Foto: ${t.name}" style="margin-top:24px"><img data-img="tipo-${k}.jpg" alt="Exemplo de ${t.name.toLowerCase()}" loading="lazy"></div></div>
 <aside class="card price rv"><small>A partir de</small><strong>${t.price}</strong><span class="bd">PREÇO DE LANÇAMENTO</span>
  <dl><dt>Prazo</dt><dd>${t.time}</dd><dt>Revisões</dt><dd>${t.rev}</dd></dl>
  <a class="btn pri" href="${wa('Olá! Quero um orçamento de: '+t.name+'.')}" target="_blank" rel="noopener">${t.cta}</a>
  <a class="mini" href="#produtos" data-type="${k}">Ver modelos de ${t.plural.toLowerCase()}</a></aside>
</div></section>`}).join('');
hydrate($('#bands'));

/* rodapé e formulário */
$('#fprod').innerHTML=Object.keys(T).map(k=>`<li><a href="#t-${k}">${T[k].plural}</a></li>`).join('');
$('#fs').innerHTML='<option value="">O que você precisa?</option>'+Object.keys(T).map(k=>`<option value="${T[k].name}">${T[k].name}</option>`).join('');
function upd(){const n=$('#fn').value.trim(),s=$('#fs').value;
 $('#fsend').href=wa(`Olá! ${n?'Meu nome é '+n+'. ':''}${s?'Tenho interesse em: '+s+'.':'Gostaria de um orçamento.'}`)}
$('#fn').oninput=upd;$('#fs').onchange=upd;upd();

/* ===== CATÁLOGO ===== */
let q='',sec='Todos';
$('#chips').innerHTML=SECTORS.map(s=>`<button type="button" class="chip${s==='Todos'?' on':''}" data-s="${s}" aria-pressed="${s==='Todos'}">${s}</button>`).join('');
function render(){
 const nq=norm(q.trim());
 const list=P.filter(p=>(sec==='Todos'||p.s.includes(sec))&&(!nq||norm([p.n,p.d,p.s.join(' '),T[p.t].name].join(' ')).includes(nq)));
 const filtered=sec!=='Todos'||nq;
 $('#cnt').innerHTML=`${list.length} modelo${list.length===1?'':'s'} encontrado${list.length===1?'':'s'}`+(filtered?' · <button type="button" id="clr">Limpar filtros</button>':'');
 if(!list.length){
  $('#cat').innerHTML=`<div class="empty"><h3>Não encontramos esse modelo</h3><p>Sem problema: criamos sob medida para o seu setor.</p><a class="btn pri" href="${wa('Olá! Não achei um modelo para '+(q||sec)+'. Podem criar sob medida?')}" target="_blank" rel="noopener">Pedir um projeto sob medida</a></div>`;
 }else{
  $('#cat').innerHTML=Object.keys(T).map(k=>{
   const items=list.filter(p=>p.t===k);if(!items.length)return '';
   return `<div class="grp" id="cat-${k}"><h3>${T[k].plural} <span>${items.length}</span></h3><div class="grid g3">`+
   items.map((p,i)=>{const href=prodHref(p);
    return `<article class="card pc" style="animation-delay:${i*60}ms"><div class="photo" data-label="Prévia"><img data-img="modelos/${p.slug}.jpg" alt="Prévia de ${esc(p.n)}" loading="lazy"><span class="kd">${p.kind==='site'?'Site':'Sistema'}</span></div><span class="tag">${T[k].name}</span><h4>${esc(p.n)}</h4><p>${esc(p.d)}</p>
    <div class="meta">${p.s.map(s=>`<span>${s}</span>`).join('')}</div>
    <div class="acts2"><a class="go" href="${esc(href)}"${p.kind==='site'?' target="_blank" rel="noopener"':''}>${prodLabel(p)}</a></div></article>`}).join('')+`</div></div>`;
  }).join('');
 }
 hydrate($('#cat'));const c=$('#clr');if(c)c.onclick=()=>{q='';sec='Todos';$('#q').value='';syncChips();render()};
}
function syncChips(){document.querySelectorAll('.chip').forEach(b=>{const on=b.dataset.s===sec;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
$('#q').addEventListener('input',e=>{q=e.target.value;render()});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;sec=b.dataset.s;syncChips();render()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-type]');if(!a)return;q=T[a.dataset.type].name;$('#q').value=q;sec='Todos';syncChips();render()});
render();

/* ===== MENU, PROGRESSO, REVEAL ===== */
$('#mb').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)};
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))$('#nav').classList.remove('open')});
addEventListener('scroll',()=>{const h=document.documentElement;$('#prog').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
hydrate();

/* copiar link de compartilhamento */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-share]');if(!b)return;
 const p=P.find(x=>x.slug===b.dataset.share);if(!p)return;
 try{await navigator.clipboard.writeText(p.share)}catch(_){const t=document.createElement('textarea');t.value=p.share;}});
