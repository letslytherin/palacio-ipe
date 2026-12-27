/* ---------- Hoje: o que fazer agora, na ordem. Fica dentro da história (monta.py põe no lugar da marca HOJE) ----------
   Passos: ['rev'], ['tut',aula], ['a',aula], ['h',história], ['f',fase], ['livre']. Nada fica trancado, e o que já foi jogado conta. */
const HJ=(()=>{const id=p=>p.join(':'),tipo=n=>EXPEDIENTES[n].ven?'ven':EXPEDIENTES[n].mis?'mis':EXPEDIENTES[n].caso?'caso':'exp',MIN={rev:5,tut:7,a:7,f:6,livre:10,exp:20,caso:14,mis:8,ven:10},min=p=>MIN[p[0]==='h'?tipo(p[1]):p[0]];
const passos=i=>[...FASES[i][1].map(x=>[typeof x==='number'?'h':'a',x]),['f',i]],faseDe=n=>FASES.findIndex(f=>f[1].includes(n));
const tentou=a=>(S.auT||{})[a]===dia();
const pronto=([t,x])=>t==='a'?!!(S.aulas||{})[x]:t==='h'?!!(S.feitos[x]||S.diarios[x]):t==='f'?!!(S.fs||{})[x]:false;
const nFeitos=i=>passos(i).filter(pronto).length,cheia=i=>nFeitos(i)===passos(i).length,faseAt=()=>FASES.findIndex((f,i)=>!cheia(i));
/* uma aula tentada hoje, mas ainda não firme, volta só amanhã */
const fila=()=>FASES.flatMap((f,i)=>passos(i)).filter(p=>!pronto(p)&&!(p[0]==='a'&&tentou(p[1])));
const ok=p=>{const h=S.hj,t=p[0];return!!h.ok[id(p)]||(t==='rev'?!!h.rev||!vencidos().length:t==='tut'?tentou(p[1])||!pedeAula().includes(p[1]):t==='livre'?!!h.livre:pronto(p)||(t==='a'&&tentou(p[1])));};
const doDia=()=>obj(S.hj)&&S.hj.d===dia()&&Array.isArray(S.hj.p)&&obj(S.hj.ok);
function monta(T){const h=S.hj=doDia()?S.hj:{d:dia(),ok:{},p:[]},ja=h.p.filter(ok),p=ja.slice(),tem=q=>p.some(x=>id(x)===id(q)||(q[0]==='a'&&x[0]==='tut'&&x[1]===q[1]));h.T=T;let r=T-ja.reduce((a,x)=>a+min(x),0);const poe=q=>{p.push(q);r-=min(q);},nova=()=>p.some(x=>!ok(x)&&/^[ahf]$/.test(x[0]));
 if(vencidos().length&&!tem(['rev']))poe(['rev']);const tu=pedeAula()[0];if(tu&&!p.some(x=>x[0]==='tut'||(x[0]==='a'&&x[1]===tu)))poe(['tut',tu]);
 const F=fila();for(const q of F){if(tem(q))continue;if((nova()||ja.length)&&r<min(q)*.6)break;poe(q);}
 if(!p.length)p.push(['livre']);h.p=p;grava();}
function plano(){if(!doDia()||!S.hj.p.length)monta(S.hj&&[15,30,60].includes(S.hj.T)?S.hj.T:30);let m=0;S.hj.p.forEach(p=>{if(!S.hj.ok[id(p)]&&ok(p)){S.hj.ok[id(p)]=1;m=1;}});if(!Array.isArray(S.fz)){S.fz=FASES.map((f,i)=>i).filter(cheia);m=1;}if(m)grava();return S.hj;}
const feito=p=>!!S.hj.ok[id(p)],prox=()=>plano().p.find(p=>!feito(p));
const fechou=([t,x])=>t==='h'&&tipo(x)==='mis'&&fechada();
/* a aula em que a pessoa mais erra, para quando as fases acabarem */
function pior(){const m={};Object.keys(S.prim).forEach(i=>{const n=QUESTOES[i]&&AU[assDe(i)];if(!n)return;const a=m[n]=m[n]||[0,0];a[0]++;if(S.prim[i]!==QUESTOES[i].g)a[1]++;});const T=pesos();return Object.keys(m).sort((a,b)=>(T[b]||0)-(T[a]||0)||m[b][1]/m[b][0]-m[a][1]/m[a][0])[0]||FASES[0][1][0];}
function texto(p){const[t,x]=p;if(t==='rev')return['Revisar suas pendências','O que você errou e já voltou ao mural. Até cinco questões.'];
 if(t==='livre')return['Reforço: '+pior(),'As dezesseis fases estão feitas. Hoje é o tema que mais pesou.'];
 if(t==='tut')return['Tutoria: '+x,'Este tema está pesando. '+quem(AULAS[x].t).nome+' explica do zero.'];
 if(t==='a')return['Aula curta: '+x,'Com '+quem(AULAS[x].t).nome+'. A ideia, três passos e três questões.'];
 if(t==='f')return['Fechar a fase '+(x+1),'Cinco questões dos temas da fase.'];
 const c=EXPEDIENTES[x];return[(c.ven?'Vendas ':c.mis?'Missão ':c.caso?'Caso ':'Expediente ')+(c.ven||c.mis||c.caso||c.n)+': '+c.nome,fechou(p)?'Fechada até a aula de retorno com Helena.':S.cks[x]?'Você parou no meio. Continua de onde estava.':c.resumo];}
/* cinco questões da fase: roda pelas aulas e dá preferência ao que é novo ou foi errado */
const peso=i=>S.prim[i]===undefined?0:S.prim[i]!==QUESTOES[i].g?1:2;
function escolhe(aulas,n){const L=aulas.map(a=>mistura(banco('todas',daAula(a))).sort((x,y)=>peso(x)-peso(y))),r=[];while(r.length<n&&L.some(l=>l.length))mistura(L.filter(l=>l.length)).forEach(l=>r.length<n&&r.push(l.shift()));return r;}
function faz(p){SOM.ini();const[t,x]=p,serie=(ids,tit,fim,o)=>treina(ids,{hoje:{tit,fim,...o}});
 if(t==='rev'){const L=vencidos().slice(0,5);return L.length?serie(L,'Revisão feita',(a,n,todas)=>{if(todas){plano().rev=1;grava();}},{mural:1}):abre();}
 if(t==='livre')return serie(escolhe([pior()],8),'Reforço feito',(a,n,todas)=>{if(todas){plano().livre=1;grava();}});
 if(t==='f')return serie(escolhe(FASES[x][1].filter(a=>typeof a==='string'),5),'Fechamento da fase '+(x+1),(a,n,todas)=>{if(todas){S.fs=S.fs||{};S.fs[x]=[a,n];grava();}});
 if(t==='h'){if(fechou(p))return aulaRetorno();W3.desloca(0,0);some();return pronta(S.cks[x]||novoRun(x));}
 telaAula(x,()=>abre());}
let aba='hoje';
function abre(a){if(a)aba=a;if(run)return;const h=plano(),px=prox(),n=h.p.filter(feito).length,falta=h.p.filter(p=>!feito(p)).reduce((s,p)=>s+min(p),0),at=faseAt();
 const novas=FASES.map((f,i)=>i).filter(i=>cheia(i)&&!S.fz.includes(i));if(novas.length){S.fz.push(...novas);grava();SOM.ef('certo');}
 const bt=(p,v,at)=>`<button type="button" class="ok${v?'':' sec'}" ${at}>${fechou(p)?'Aula de retorno':p[0]==='h'&&S.cks[p[1]]?'Continuar':pronto(p)?'Fazer de novo':'Começar'}</button>`;
 const li=(p,k,f,v,at,fase)=>{const x=texto(p),nt=p[0]==='f'&&(S.fs||{})[p[1]],i=p[0]==='f'?p[1]:faseDe(p[1]);return`<li class="${f?'feito':v?'vez':''}"><i>${f?'✓':k+1}</i><div><b>${esc(x[0])}</b><small>${fase&&i>=0&&p[0]!=='f'&&p[0]!=='tut'?'Fase '+(i+1)+'. ':''}${nt?`Você acertou ${nt[0]} de ${nt[1]}.`:tx(x[1])}</small></div><em>${f?'feito':'uns '+min(p)+' min'}</em>${f&&fase?'':bt(p,v,at)}</li>`;};
 const corpo=aba==='hoje'?`<p>${px?'Um passo por vez. Comece pelo que está em destaque.':'O plano de hoje está completo. Amanhã aparece outro.'}</p><div class="hbar" role="img" aria-label="${n} de ${h.p.length} passos feitos"><b style="width:${n/h.p.length*100}%"></b></div><p class="nota">${n} de ${h.p.length} ${h.p.length===1?'passo feito':'passos feitos'}${falta?`, faltam uns ${falta} minutos`:''}.</p><h2>Quanto tempo você tem hoje?</h2><div class="sw">${[[15,'15 min'],[30,'30 min'],[60,'1 hora']].map(([m,t])=>`<button type="button" class="txt" data-tp="${m}" aria-pressed="${h.T===m}">${t}</button>`).join('')}</div><ol class="hjl">${h.p.map((p,k)=>li(p,k,feito(p),p===px,`data-fz="${k}"`,1)).join('')}</ol>`
 :`<p>São dezesseis fases: uma para cada expediente do ano, duas do Setor de Vendas e duas com as missões mais novas. Em cada uma, a aula, quando há, vem antes da história que usa aquele tema. No fim, cinco questões para fechar. A ordem é uma sugestão: nada fica trancado.</p><div class="pls hjf">${FASES.map((f,i)=>{const P=passos(i),k=nFeitos(i),c=k===P.length;return`<details class="p1${c?' cheia':''}"${i===at?' open':''}><summary><b>${c?'✓':i+1}</b><span>${esc(f[0])}<small>${k} de ${P.length} passos${i===at?' · você está aqui':''}</small></span></summary><ol class="hjl">${P.map((p,j)=>li(p,j,pronto(p),i===at&&px&&id(px)===id(p),`data-fp="${i}:${j}"`)).join('')}</ol></details>`;}).join('')}</div>`;
 tela(`<h1>Hoje</h1><div class="sw habas" role="group" aria-label="O que ver">${[['hoje','Plano de hoje'],['fases','Fases']].map(([v,t])=>`<button type="button" class="txt" data-ab="${v}" aria-pressed="${aba===v}">${t}</button>`).join('')}</div>${novas.map(i=>`<p class="mem">Fase ${i+1} completa: ${esc(FASES[i][0])}.</p>`).join('')}${corpo}<div class="pe">${!px&&aba==='hoje'&&fila().length?'<button type="button" class="ok" id="hmais">Quero mais um passo</button>':''}<button type="button" class="ok sec" id="vol">Voltar ao início</button></div>`);
 const o=(q,g)=>$$(q,TL).forEach(b=>b.onclick=()=>g(b));$('#vol').onclick=telaInicioJogo;o('[data-ab]',b=>abre(b.dataset.ab));o('[data-tp]',b=>{const y=TL.scrollTop;monta(+b.dataset.tp);abre();TL.scrollTop=y;});o('[data-fz]',b=>faz(h.p[+b.dataset.fz]));o('[data-fp]',b=>{const[i,j]=b.dataset.fp.split(':');faz(passos(+i)[+j]);});o('#hmais',()=>{h.p.push(fila()[0]);grava();abre();});}
/* o cartão do início e do diário */
function cartao(){const h=plano(),p=prox(),n=h.p.filter(feito).length;return`<button type="button" class="chama hjc" data-hj><small>Hoje · ${n} de ${h.p.length} ${h.p.length===1?'passo feito':'passos feitos'}</small><b>${p?esc(texto(p)[0]):'Plano completo'}</b><span>${p?'Ver o plano do dia e as dezesseis fases':'Amanhã aparece outro. Dá para pedir mais um passo.'}</span></button>`;}
const liga=()=>$$('[data-hj]',TL).forEach(b=>b.onclick=()=>abre('hoje'));
return{abre,cartao,liga,plano,monta,fila,passos,pronto,faseDe,prox,faz,cheia,texto,feito,proxima:()=>{const p=fila().find(x=>x[0]==='h');return p&&p[1];}};})();
