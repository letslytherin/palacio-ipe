/* Meu personagem: todas as opções, o visual salvo e o editor em abas. Opção nova entra sempre no fim da lista, para não mudar o visual de quem já joga. */
PELES.push('#fbe0cd','#e3a983','#c4845a','#9a6440','#5c3722','#432618');
CABELOS.push('#0f0d10','#6e4428','#e6cf9c','#eeeae2','#b5502a','#2f56b8','#c2447e','#2f8a72','#7450b8','#d8a4b4');
ROUPAS.push('#a83232','#e4b7c4','#2f6b3c','#f1ede3','#22242b','#8a8f99','#7a4a2c','#e0672e','#7fb4d8','#c9c06a','#8a2f5c','#5fae9e');
PENTEADOS.push('black','trancas','rabo','chanel','coques','moicano','franja','calvo','careca');
const CLAROS=['#fdf6ea','#ffffff','#bcd3ee','#f3cdd6','#cfe6cf','#f6e3a8','#22242b','#a83232','#1f51b5','#2a7a74','#d9c6e8','#e0672e'],
 BAIXOS=['#352c3a','#22242b','#2f3a5a','#4a3a34','#8a8f99','#c9b48e','#f1ede3','#1f51b5','#7a2f3a','#2f6b3c','#6b558f','#c8644a'],
 SAPS=['#2a1c1c','#ffffff','#7a4a2c','#a83232','#1f51b5','#c9b48e','#f7c81e','#e4b7c4'],
 ENFEITES=['#f7c81e','#a83232','#1f51b5','#2a7a74','#22242b','#fdf6ea','#e4b7c4','#7450b8','#e0672e','#2f6b3c'],
 OLHOS=['#6b3f22','#3a2416','#a8742c','#4d7a3f','#3f78b0','#7d8a94','#7a5a9a'],BATONS=['','#c2354a','#8a2340','#e0707e','#b5583c','#7a3f6a','#d8487e'],
 ARMACOES=['#3a2a2a','#c9971f','#a83232','#1f51b5','#c4cede','#7a4a2c'],METAIS=['#f7c81e','#d5dce6','#e0a58c'];
const VISUAL=[
 ['Corpo',[['pele','Pele','cor',PELES],['corpo','Tipo de corpo','op',['Médio','Fino','Curvas','Forte','Cheio']],['alt','Altura','op',['Média','Bem baixa','Baixa','Alta','Bem alta']],['jeito','Jeito de se mexer','op',['Tranquilo','Animado','Elegante']]]],
 ['Rosto',[['rosto','Formato do rosto','op',['Oval','Redondo','Fino','Quadrado']],['olho','Cor dos olhos','cor',OLHOS],['tamOlho','Olhos','op',['Médios','Pequenos','Grandes']],['cil','Cílios','op',['Naturais','Longos']],['sob','Sobrancelhas','op',['Médias','Finas','Grossas']],['nariz','Nariz','op',['Médio','Pequeno','Largo','Comprido']],['boca','Expressão','op',['Sorriso','Sereno']],['batom','Batom','cor',BATONS],['blush','Bochechas','op',['Naturais','Rosadas']],['marca','Marcas','op',['Nenhuma','Sardas','Pinta']],['barba','Barba','op',['Sem barba','Cheia','Cavanhaque','Bigode']]]],
 ['Cabelo',[['cab','Penteado','op',['Cachos','Longo','Curto','Coque','Raspado','Black','Tranças','Rabo de cavalo','Chanel','Dois coques','Moicano','Franja','Calvo','Careca']],['corCab','Cor do cabelo','cor',CABELOS]]],
 ['Roupa',[['roupa','Parte de cima','op',['Casaco','Camisa','Colete','Suéter','Vestido']],['casaco','Cor da peça','cor',ROUPAS,a=>a.roupa!==1],['camisa','Cor da camisa','cor',CLAROS,a=>a.roupa!==4],['estampa','Estampa','op',['Lisa','Listras','Bolinhas'],a=>[1,3,4].includes(a.roupa)],['manga','Manga','op',['Comprida','Curta'],a=>[1,2,4].includes(a.roupa)],['baixo','Parte de baixo','op',['Calça reta','Pantalona','Saia','Saia longa'],a=>a.roupa!==4],['compr','Comprimento','op',['No joelho','Longo'],a=>a.roupa===4],['corBaixo','Cor de baixo','cor',BAIXOS,a=>a.roupa!==4],['sapato','Calçado','op',['Sapato','Tênis','Bota']],['corSap','Cor do calçado','cor',SAPS]]],
 ['Acessórios',[['oc','Óculos','op',['Sem óculos','Redondos','Quadrados','Gatinho','Escuros']],['corOc','Cor da armação','cor',ARMACOES,a=>a.oc>0],['brinco','Brincos','op',['Sem brinco','Bolinha','Argola','Pingente']],['metal','Metal','cor',METAIS,a=>a.brinco>0||a.pesc===3],['pesc','No pescoço','op',['Lenço','Gravata','Borboleta','Colar','Nada']],['corPesc','Cor do enfeite','cor',ENFEITES,a=>a.pesc<3],['cabeca','Na cabeça','op',['Nada','Boné','Tiara','Flor de ipê','Véu','Turbante']],['corCh','Cor','cor',ENFEITES,a=>a.cabeca>0&&a.cabeca!==3]]]];
const ITENS=VISUAL.flatMap(v=>v[1]),VPADRAO=()=>{const a=Object.fromEntries(ITENS.map(i=>[i[0],0]));a.pele=1;a.brinco=1;return a;};
/* só entram valores que existem nas listas */
function limpaVisual(d){const a=VPADRAO();ITENS.forEach(([k,,,l])=>{const v=d&&d[k];if(Number.isInteger(v)&&v>=0&&v<l.length)a[k]=v;});return a;}
const CORPOS=[{},{ombro:.94,cintura:.9,quadril:.92},{ombro:.96,cintura:.95,quadril:1.12,busto:.03},{ombro:1.14,cintura:1.05,quadril:1},{ombro:1.1,cintura:1.22,quadril:1.15,fundo:1.2,busto:.02}],
 ROSTOS=[{},{rx:1.07,ry:.96},{rx:.93,ry:1.02},{queixo:1.16,ry:.99}],NARIZES=[{},{nx:.8,ny:.82,nz:.85},{nx:1.38,ny:1.02,nz:1},{nx:.95,ny:1.22,nz:1.15}];
function vesteEu(a){const vest=a.roupa===4;return{...CORPOS[a.corpo],...ROSTOS[a.rosto],...NARIZES[a.nariz],pele:PELES[a.pele],alt:[1,.91,.955,1.045,1.09][a.alt],jeito:a.jeito,
 olho:OLHOS[a.olho],tamOlho:[1,.88,1.14][a.tamOlho],cil:a.cil,sob:[1,.6,1.6][a.sob],serio:a.boca,batom:BATONS[a.batom],blush:a.blush,marca:a.marca,barba:a.barba?CABELOS[a.corCab]:0,barbaT:a.barba,
 cab:PENTEADOS[a.cab],corCab:CABELOS[a.corCab],top:a.roupa,casaco:a.roupa===1?CLAROS[a.camisa]:ROUPAS[a.casaco],camisa:vest?ROUPAS[a.casaco]:CLAROS[a.camisa],estampa:[1,3,4].includes(a.roupa)?a.estampa:0,manga:[1,2,4].includes(a.roupa)?a.manga:0,
 calca:vest?ROUPAS[a.casaco]:BAIXOS[a.corBaixo],saia:vest?a.compr+1:a.baixo>1?a.baixo-1:0,larga:!vest&&a.baixo===1,sapato:SAPS[a.corSap],calcado:a.sapato,
 oculos:a.oc?ARMACOES[a.corOc]:0,ocT:a.oc,brinco:a.brinco,metal:METAIS[a.metal],pesc:a.pesc,lenco:ENFEITES[a.corPesc],chapeu:a.cabeca,corCh:ENFEITES[a.corCh],cracha:1};}
function sorteia(){const a=VPADRAO(),r=n=>Math.floor(Math.random()*n),raro=(k,p)=>{if(Math.random()>p)a[k]=0;};ITENS.forEach(([k,,,l])=>a[k]=r(l.length));
 raro('batom',.4);raro('barba',.22);raro('marca',.35);raro('oc',.4);raro('cabeca',.25);raro('estampa',.45);raro('blush',.4);if(a.cab>11&&Math.random()<.6)a.cab=r(12);if(a.barba){a.batom=0;}return a;}
/* ---------- editor ---------- */
let abaV=0;
function personagem(volta){const f0=typeof volta==='function'?volta:null;let desf=[];const nv=VISUAL.length,abas=[...VISUAL.map(v=>v[0]),'Visuais'];if(!Array.isArray(E.looks))E.looks=[];
 S.foto=1;S.gb=eu.rotation.y;document.body.classList.add('foto');S.rota=null;S.fim=null;aviso('');
 const poeV=n=>{desf.push(JSON.stringify(E.ap));if(desf.length>40)desf.shift();E.ap=limpaVisual(n);trocaPessoa();guarda();};
 const f=abreFolha(`<h2>${florSVG()}Meu personagem</h2><div class="abas" role="tablist" aria-label="Partes do visual">${abas.map((n,i)=>`<button type="button" role="tab" data-aba="${i}">${n}</button>`).join('')}</div><div id="vcorpo" role="tabpanel"></div><div class="vpe"><button type="button" id="vgira" aria-label="Girar">↻ Girar</button><button type="button" id="vsort">Sortear</button><button type="button" id="vdesf">Desfazer</button><button type="button" id="pronto" class="ouro">Pronto</button></div>`,'lado vis');
 const cx=f.querySelector('.cx'),C=$('#vcorpo');
 const pinta=manter=>{const y=cx.scrollTop,at=document.activeElement&&document.activeElement.dataset,foco=manter&&at&&at.k?`[data-k="${at.k}"][data-i="${at.i}"]`:'';const a=E.ap;S.fz=abaV===1||abaV===2||abaV===4?1:0;f.querySelectorAll('[data-aba]').forEach((b,i)=>{b.setAttribute('aria-selected',i===abaV);b.tabIndex=i===abaV?0:-1;});$('#vdesf').disabled=!desf.length;
  if(abaV<nv)C.innerHTML=VISUAL[abaV][1].filter(i=>!i[4]||i[4](a)).map(([k,r,t,l])=>`<h3 id="v-${k}">${r}</h3><div class="${t==='cor'?'bol':'ops'}" role="group" aria-labelledby="v-${k}">${l.map((c,i)=>`<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${a[k]===i}"${t==='cor'?` aria-label="${r}: ${c?'cor '+(i+1):'nenhuma'}" class="${c?'':'sem'}" style="--c:${c||'#fff'}"`:''}>${t==='cor'?'':c}</button>`).join('')}</div>`).join('');
  else C.innerHTML=`<p class="sub">Guarde até quatro visuais e troque quando quiser.</p><div class="looks">${[0,1,2,3].map(i=>{const v=E.looks[i];return`<div class="look">${v?`<img alt="Visual ${i+1}" src="${MUNDO.retrato('v'+JSON.stringify(limpaVisual(v)),null,'#1d4aa8',vesteEu(limpaVisual(v)))}">`:'<span class="vazio">Vazio</span>'}<b>Visual ${i+1}</b>${v?`<button type="button" data-usa="${i}">Vestir</button>`:''}<button type="button" data-guarda="${i}">${v?'Trocar pelo atual':'Guardar o atual'}</button></div>`;}).join('')}</div>`;
  cx.scrollTop=manter?y:0;if(foco){const e=C.querySelector(foco);if(e)e.focus({preventScroll:true});}
  C.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{poeV({...E.ap,[b.dataset.k]:+b.dataset.i});pinta(1);});
  C.querySelectorAll('[data-usa]').forEach(b=>b.onclick=()=>{poeV(E.looks[b.dataset.usa]);pinta(1);});
  C.querySelectorAll('[data-guarda]').forEach(b=>b.onclick=()=>{const i=+b.dataset.guarda;for(let k=0;k<i;k++)if(!E.looks[k])E.looks[k]=null;E.looks[i]={...E.ap};guarda();pinta(1);});};
 f.querySelectorAll('[data-aba]').forEach((b,i,L)=>{b.onclick=()=>{abaV=i;pinta();b.scrollIntoView({block:'nearest',inline:'center'});};b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();const q=L[(i+d+L.length)%L.length];q.click();q.focus();}};});
 $('#vgira').onclick=()=>{S.gv=(S.gv||0)+Math.PI/4;};$('#vsort').onclick=()=>{poeV(sorteia());pinta(1);};$('#vdesf').onclick=()=>{if(!desf.length)return;E.ap=limpaVisual(JSON.parse(desf.pop()));trocaPessoa();guarda();pinta(1);};
 fimFolha=()=>{S.gv=0;S.gr=0;S.fz=0;eu.rotation.y=S.gb;if(f0)f0();};$('#pronto').onclick=()=>fecha();S.gv=S.gr=0;pinta();}
