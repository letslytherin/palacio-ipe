/* Palco da história: põe o elenco no prédio, move, foca a câmera e mostra as marcas de toque.
   As cenas usam as medidas de uma agência antiga (22 x 28). O tradutor "lugarDe" leva cada ponto para o cômodo certo do Palácio. */
const MUNDO=(()=>{
const atores={},guardados={},MK=$('#marcas');let alvos=[],aoAlvo=null,aoChao=null,rapido=TESTE,horaL='manha',seco=true,chuva=null,anelA=null;
HIST.of={x:0,y:0,tx:0,ty:0};
/* ---------- do mapa antigo para o prédio ---------- */
const SENTA={'3.4,0.95':[-13.2,-13.68,180],'18.6,0.95':[-14.02,-3.16,180],'8.4,2.7':[-1,-20.4,90],'10.4,2.7':[1,-20.4,-90],'2.6,6.35':[7.3,-11.08,0],'6,6.35':[10.7,-11.1,0],'9.4,6.35':[14.1,-11.08,0],'17,6.3':[.9,-14.66,180],
 '2.6,8.25':[6.85,-9.5,180],'6,8.25':[10.25,-9.5,180],'9.4,8.25':[13.65,-9.5,180],'14.6,11.65':[5.05,-10,-90,.54],'16.5,11.65':[5.05,-11.2,-90,.54],'18.4,11.65':[5.05,-13.65,-90,.54],'18.4,14.55':[5.05,-14.75,-90,.54],'8.4,22.12':[-2.6,6.22,0,.59],'14,22.12':[3,6.22,0,.59]};
const ALVO={'8.2,1.4':[-.7,-22.3],'1.1,10.3':[6.7,-3.9],'2.6,8.1':[7.3,-10],'3.7,8.1':[8,-10],'17,8.1':[.9,-16.1],'8.4,22.7':[-2.6,6.6],'14,22.7':[3,6.6]};
const K2=(x,z)=>(+(+x).toFixed(2))+','+(+(+z).toFixed(2));
function lugarDe(x,z,g=0){if(x>500)return[x-1000,z,g];/* medida exata do prédio, usada nos Casos do Palácio */const s=SENTA[K2(x,z)];if(s)return s.slice(0,3);const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
 if(z<4.5){if(x<7)return[-13.2-(x-3.4)*1.05,-13.7-(z-.95)*.95,g+180];if(x<14)return[(x-9.4)*1.1,z-23.1,g];return[-14.02-(x-18.6),-3.16-(z-.95)*.92,g+180];}
 if(z<12.5){if((x>=12.5&&z<10.3)||x>=13.3)return[lim(.9-(x-17),-3.9,3.7),lim(-14.66-(z-6.3),-18.4,-14.3),g+180];return[lim(x+4.7,6.3,15.4),lim(z-17.5,-11.7,-2.5),g];}
 if(z<15.5)return[(x-11)*.75,-.2+(z-12.5)*.55,g];if(z<19)return[(x-11)*.75,1.45+(z-15.5)*.6,g];return[lim(x-11,-9.6,9.6),z-15.8,g];}
/* ponto livre mais perto que dá para alcançar andando */
let ligada=null;function alcancaveis(){const n=gw*gh;ligada=new Uint8Array(n);const a=perto(0,.9),f=[a];ligada[a]=1;while(f.length){const k=f.pop(),i=k%gw;for(const d of[1,-1,gw,-gw]){const m=k+d;if(m<0||m>=n||(d===1&&i===gw-1)||(d===-1&&i===0))continue;if(G8[m]&&!ligada[m]){ligada[m]=1;f.push(m);}}}}
function solto(x,z,de){/* não para em cima de outra pessoa */const O=Object.values(atores).filter(a=>a.id!==de).map(a=>a.p.position),cheio=(X,Z)=>O.some(o=>(o.x-X)**2+(o.z-Z)**2<.62);let m=1e9,k=-1;for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const q=j*gw+i;if(ligada[q]){const d=(gx+i*PASSO-x)**2+(gz+j*PASSO-z)**2;if(d<m&&!cheio(gx+i*PASSO,gz+j*PASSO)){m=d;k=q;}}}return m<.012&&!cheio(x,z)?[x,z]:[gx+(k%gw)*PASSO,gz+((k/gw)|0)*PASSO];}
/* ---------- elenco ---------- */
const CAB_={trancas:'longo'};
function veste(a){return{pele:a.pele,cab:CAB_[a.cab]||a.cab||'curto',corCab:a.corCab,casaco:a.casaco||(a.colete?'#3f6a55':a.camisa),camisa:a.casaco||a.colete?a.camisa:'#fdf6ea',calca:a.saia||a.calca,oculos:a.oculos||0,barba:a.barba||0,brinco:a.brinco?1:0,cracha:a.cracha?1:0,cintura:a.barriga||1,quadril:a.barriga?1+(a.barriga-1)*.6:1,ombro:a.larg||1,alt:a.alt||1,rodas:a.rodas,serio:a.serio,lenco:a.cracha?'#f7c81e':a.brinco?'#e7b7a2':a.camisa};}
function boneco(id,ap){if(guardados[id])return guardados[id];QL=.8;const p=pessoa(veste(ap));QL=1;return guardados[id]=p;}
function poe(id,ap,x,z,g=0,o={}){const s=o.alt?[x-1000,z,g,o.alt]:o.senta&&SENTA[K2(x,z)],q=lugarDe(x,z,g);let a=atores[id];
 if(!a){const p=id==='eu'?eu:boneco(id,ap);a=atores[id]={id,p,g:p,ap,rota:null,gir:0,des:Math.random()*9};if(id!=='eu')cena.add(p);}
 a.fim&&a.fim();a.rota=null;if(id==='eu')S.rota=null;const u=a.p.userData;a.senta=!!s||!!ap.rodas;if(u.senta&&!a.senta)dePe(a.p);u.senta=a.senta?(s&&s[3])||.57:0;u.v=0;
 let[X,Z,G]=q;if(!a.senta)[X,Z]=solto(X,Z,id);a.p.position.set(X,0,Z);a.p.visible=true;a.gir=G*Math.PI/180;a.p.rotation.set(0,a.gir,0);a.rotina=o.rotina?o.rotina.map(r=>lugarDe(...r)):null;a.prox=4+Math.random()*6;a.o0=[x,z,g,o];lista();pessoas();return a;}
function lista(){if(mundo)mundo.extra=Object.values(atores).map(a=>a.p);}
function tira(id){const a=atores[id];if(!a)return;a.fim&&a.fim();if(id!=='eu')cena.remove(a.p);delete atores[id];const h=document.getElementById('hum-'+id);h&&h.remove();lista();pessoas();}
HIST.tapa=p=>Object.values(atores).some(a=>Math.hypot(a.p.position.x-p.position.x,a.p.position.z-p.position.z)<.95&&!p.userData.rota);
HIST.limpa=()=>{Object.keys(atores).forEach(tira);for(const i in guardados){limpa(guardados[i]);delete guardados[i];}if(chuva){cena.remove(chuva);chuva.geometry.dispose();chuva=null;}anelA=null;MK.innerHTML='';alvos=[];HIST.on=false;S.cine=null;};
function anda(id,x,z,novo){const a=atores[id];if(!a)return Promise.resolve();const[X,Z]=novo?solto(x,z,id):(q=>solto(q[0],q[1],id))(lugarDe(x,z));return vaiAte(a,X,Z);}
function vaiAte(a,X,Z){a.fim&&a.fim();const p=a.p,u=p.userData;if(!a.ap.rodas){if(u.senta){u.senta=0;dePe(p);}a.senta=false;}
 if(rapido){p.position.set(X,0,Z);if(a.id==='eu')S.rota=null;pessoas();return Promise.resolve();}
 const r=caminho(p.position.x,p.position.z,X,Z);if(!r.length){p.position.set(X,0,Z);return Promise.resolve();}
 let L=0,ax=p.position.x,az=p.position.z;r.forEach(q=>{L+=Math.hypot(q[0]-ax,q[1]-az);ax=q[0];az=q[1];});
 /* caminho muito comprido: a pessoa aparece mais perto, para ninguém ficar esperando */
 if(a.id==='eu'){levanta();S.rota=r;S.rapido=L>4;}else a.rota=r;a.vel=L>7?Math.max(3.1,L/4.2):2.1;
 return new Promise(ok=>{let f=0;const t=setTimeout(()=>{p.position.set(X,0,Z);a.fim&&a.fim();},6500);a.fim=()=>{if(f)return;f=1;clearTimeout(t);a.fim=null;a.rota=null;if(a.id==='eu')S.rota=null;pessoas();ok();};});}
/* quem fala de outro cômodo vem até você: aparece já perto e anda o final */
async function chega(id){const a=atores[id],e=atores.eu;if(!a||!e||a===e||a.ap.rodas||id==='anselmo')return;const p=a.p.position,q=e.p.position;if(p.distanceTo(q)<9)return;const g=e.senta?e.gir:S.cine?S.cine.az:0,[X,Z]=solto(q.x+Math.sin(g+(e.senta?.9:.5))*1.5,q.z+Math.cos(g+(e.senta?.9:.5))*1.5,id),r=caminho(p.x,p.z,X,Z);
 if(!rapido&&r.length){let L=0,k=r.length-1;while(k>0&&L<3){L+=Math.hypot(r[k][0]-r[k-1][0],r[k][1]-r[k-1][1]);k--;}if(a.p.userData.senta){a.p.userData.senta=0;dePe(a.p);}a.senta=false;p.set(r[k][0],0,r[k][1]);}
 await vaiAte(a,X,Z);if(rapido){a.p.userData.senta=0;}}
function vira(i,o){const a=atores[i],b=atores[o];if(!a||!b||a===b||a.senta)return;a.gir=Math.atan2(b.p.position.x-a.p.position.x,b.p.position.z-a.p.position.z);}
/* ---------- câmera das conversas ---------- */
const V0=(a,h)=>[a.p.position.x,h||(a.senta?1.25:1.6)*(a.ap.alt||1),a.p.position.z];
function tapado(c,h){let n=so(c,h);n+=gente_(c,h);return n;}
function so(c,h){let n=0;for(const b of mundo.altos){let t0=0,t1=.97,ok=true;for(const[o,d,m,M]of[[c[0],h[0]-c[0],b[0],b[2]],[c[1],h[1]-c[1],0,b[4]],[c[2],h[2]-c[2],b[1],b[3]]]){if(Math.abs(d)<1e-6){if(o<m||o>M){ok=false;break;}}else{let u=(m-o)/d,v=(M-o)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1){ok=false;break;}}}if(ok)n++;}return n;}
 function gente_(c,h){let n=0;/* gente no meio da linha de visão também atrapalha */for(const p of[...(mundo.extra||[]),...mundo.gente]){if(!p.visible)continue;const dx=h[0]-c[0],dz=h[2]-c[2],L=dx*dx+dz*dz,t=((p.position.x-c[0])*dx+(p.position.z-c[2])*dz)/L;if(t>.1&&t<.9){const e=Math.hypot(c[0]+dx*t-p.position.x,c[2]+dz*t-p.position.z),y=c[1]+(h[1]-c[1])*t;if(e<.3&&y<1.75)n+=.6;}}return n;}
/* câmera grudada em coluna, placa ou gente */
function colada(c){let n=0;for(const b of mundo.altos){const dx=Math.max(b[0]-c[0],0,c[0]-b[2]),dz=Math.max(b[1]-c[2],0,c[2]-b[3]);if(c[1]<b[4]+.3&&dx*dx+dz*dz<2.2)n+=dx*dx+dz*dz<.1?9:1.5;}return n;}
let ultF='';/* a câmera nunca fica dentro de móvel ou coluna */
function foco(ids,d0){const L=ids.map(i=>atores[i]).filter(Boolean);if(!L.length)return;const c=new V3();L.forEach(a=>c.add(a.p.position));c.multiplyScalar(1/L.length);c.y=L.length>1?1.05:(L[0].senta?1.0:1.2);
 const sep=L.length>1?L[0].p.position.distanceTo(L[1].p.position):0,d=d0?Math.max(4.4,d0*.62):L.length>1?Math.max(4.5,sep*1.5+2.3):3.7;
 /* quem fala com você aparece de frente; testa vários ângulos e fica com o mais limpo */
 const npc=L.find(a=>a.id!=='eu')||L[0],out=L.find(a=>a!==npc),b=out?Math.atan2(out.p.position.x-npc.p.position.x,out.p.position.z-npc.p.position.z):npc.gir;
 const chave=[...ids].sort().join()+L.map(a=>a.p.position.toArray().map(v=>v.toFixed(1))).sort().join();let m=null;const vert=W<H;
 for(const da of(out?(vert?[.42,-.42,.65,-.65,.9,-.9,1.2,-1.2]:[.75,-.75,1.05,-1.05,.5,-.5,.25,-.25,1.35,-1.35,1.8,-1.8,2.2,-2.2]):[.4,-.4,.1,.8,-.8,1.2,-1.2]))for(const po of[1.2,1.06,.9]){const az=b+da,e=[c.x+Math.sin(az)*d*Math.sin(po),c.y+d*Math.cos(po),c.z+Math.cos(az)*d*Math.sin(po)];let n=0;L.forEach(a=>{const h=V0(a);n+=tapado(e,h)*3;/* coluna ou móvel cobrindo os lados da cena */for(const s of[-1.1,1.1])n+=so(e,[h[0]+Math.cos(az)*s,h[1]-.3,h[2]-Math.sin(az)*s])*1.1;});n+=colada(e);n+=(1.2-po)*1.4+Math.abs(Math.abs(da)-(vert?.45:.8))*.8+Math.abs(ang(az-S.az))*.12;
  /* de fora do prédio para dentro, ou o contrário, a parede da frente some; mas é melhor evitar */if(!m||n<m.n)m={n,az,po};}
 if(chave===ultF&&S.cine){S.cine.d=d;return;}ultF=chave;S.cine={c,d,az:m.az,po:m.po};S.arr=0;if(rapido)corta();}
function segue(){S.cine=null;S.volta=1;ultF='';}
/* ---------- marcas ---------- */
/* quem atende sentado é procurado pela frente, do lado de quem chega */
const MESAS=['3.4,0.95','18.6,0.95','6,6.35','9.4,6.35','17,6.3'];
function frente(id){const a=atores[id];if(!a||!a.p.userData.senta)return null;const k=MESAS.includes(K2(a.o0[0],a.o0[1]))?2.15:1;return[a.p.position.x+Math.sin(a.gir)*k,a.p.position.z+Math.cos(a.gir)*k];}
const pontoDe=a=>{if(a.npc&&atores[a.npc]){const q=atores[a.npc];return[q.p.position.x,(q.senta?1.72:2.08)*(q.ap.alt||1),q.p.position.z];}const q=posAlvo(a.em);return[q[0],(a.alt==null?1:a.alt)+.35,q[1]];};
function posAlvo(em){return ALVO[K2(...em)]||lugarDe(...em);}
function marca(l){alvos.forEach(a=>a.el&&a.el.remove());alvos=l;l.forEach(a=>{const b=document.createElement('button');b.type='button';b.className='alvo'+(a.livre?' livre':'')+(a.feito?' feito':'');b.innerHTML='<span></span><b></b>';b.firstChild.textContent=a.rot;b.onclick=()=>aoAlvo&&aoAlvo(a.id);a.el=b;MK.appendChild(b);});}
const vp=new V3();
function rotulos(dt){const post=[];cam.updateMatrixWorld();
 alvos.forEach(a=>{const e=a.el;vp.set(...pontoDe(a)).project(cam);const atras=vp.z>1;let x=vp.x,y=vp.y;if(atras){x=-x;y=-1;}const prende=!a.livre&&!a.feito,larg=e.offsetWidth/2+8;let X=(x+1)/2*W,Y=(1-y)/2*H;const fora=atras||X<larg||X>W-larg||Y<150||Y>H;if(fora&&!prende){e.style.visibility='hidden';return;}e.style.visibility='';const longe=atras||X<larg||X>W-larg||Y<140||Y>H-190;
  e.classList.toggle('longe',prende&&longe);if(prende){X=Math.max(larg,Math.min(W-larg,X));Y=Math.max(W<H?205:135,Math.min(H-(X<190||X>W-190?215:110),Y));}for(let i=0;i<9;i++){const c=post.find(q=>Math.abs(q[0]-X)<q[2]+larg&&Math.abs(q[1]-Y)<42);if(!c)break;Y=c[1]+43;}post.push([X,Y,larg-6]);e.style.transform=`translate(-50%,-100%) translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;});
 const pt=HIST.livre?M_.perto():null,us=$('#usar');alvos.forEach(a=>a.el&&a.el.classList.toggle('perto',a===pt));us.hidden=!pt;if(pt&&us.dataset.i!==pt.id){us.dataset.i=pt.id;us.textContent=pt.npc?'Falar com '+pt.rot:'Ver: '+pt.rot;}
 for(const i in atores){const a=atores[i];if(a.hum>0){a.hum-=dt;const e=document.getElementById('hum-'+i);if(!e)continue;if(a.hum<=0){e.remove();continue;}vp.set(a.p.position.x,(a.senta?1.75:2.1),a.p.position.z).project(cam);e.style.display=vp.z<1?'':'none';e.style.transform=`translate(-50%,-100%) translate(${(vp.x+1)/2*W}px,${(1-vp.y)/2*H}px)`;}}}
function humor(i,s){const a=atores[i];if(!a||rapido)return;let e=document.getElementById('hum-'+i);if(!e){e=document.createElement('i');e.id='hum-'+i;e.className='hum';MK.appendChild(e);}e.textContent=s;a.hum=2.6;}
HIST.toque=(raio,chao)=>{if(!HIST.livre)return;const r=raio.ray;for(const i in atores){if(i==='eu')continue;const p=atores[i].p.position;vp.set(p.x,.95,p.z);if(r.distanceToPoint(vp)<.5&&aoAlvo&&aoAlvo('@'+i))return;}let m=null,md=.6;alvos.forEach(a=>{vp.set(...pontoDe(a));vp.y-=.35;const d=r.distanceToPoint(vp);if(d<md){md=d;m=a;}});if(m&&aoAlvo&&aoAlvo(m.id))return;if(chao&&aoChao)aoChao(...chao);};
/* ---------- cada instante ---------- */
HIST.vive=dt=>{/* figurante na frente da câmera sai de cena enquanto se conversa */mundo.gente.forEach((p,i)=>{const v=(!E.leve||i%2===0)&&!HIST.tapa(p)&&!(S.cine&&Math.hypot(p.position.x-cam.position.x,p.position.z-cam.position.z)<2.6);if(p.visible!==v)p.visible=v;});const fala=Object.values(atores).find(a=>a.fala);
 for(const i in atores){const a=atores[i],p=a.p,u=p.userData;let v=0;
  if(i==='eu'){if(a.fim&&!S.rota)a.fim();if(a.senta&&!u.senta)a.senta=false;}
  else{if(a.rota&&a.rota.length){const q=a.rota[0],dx=q[0]-p.position.x,dz=q[1]-p.position.z,d=Math.hypot(dx,dz),s=a.vel*dt;a.gir=Math.atan2(dx,dz);v=a.vel;if(d<=s){p.position.x=q[0];p.position.z=q[1];a.rota.shift();if(!a.rota.length&&a.fim)a.fim();}else{p.position.x+=dx/d*s;p.position.z+=dz/d*s;}}
   anima(p,dt,v);}
  if(i!=='eu'||(!S.rota&&!HIST.livre))p.rotation.y+=ang(a.gir-p.rotation.y)*Math.min(1,dt*8);
  /* olhar e gestos de quem fala */
  const J=u.J,al=fala&&fala!==a?fala:a.fala&&a.com&&atores[a.com]?atores[a.com]:i!=='eu'&&HIST.livre?atores.eu:null;let q=0;if(al&&!v){const dx=al.p.position.x-p.position.x,dz=al.p.position.z-p.position.z;if(dx*dx+dz*dz<30){q=ang(Math.atan2(dx,dz)-p.rotation.y);q=Math.abs(q)>2?0:Math.max(-1.05,Math.min(1.05,q));}}a.ol=(a.ol||0)+(q-(a.ol||0))*Math.min(1,dt*5);if(!v)J.cabeca.rotation.y=a.ol+Math.sin(t*.6+a.des)*.05;
  if(a.fala){const s=t*1+a.des;J.bracoD.rotation.x=-.5+.22*Math.sin(s*2.5);J.anteD.rotation.x=-1.05+.35*Math.sin(s*3.2);if(!a.senta){J.bracoE.rotation.x=-.2+.12*Math.sin(s*1.9);J.anteE.rotation.x=-.75+.25*Math.sin(s*2.3);}J.cabeca.rotation.x=.035*Math.sin(s*4.1);}
  else if(!v&&!u.senta&&i!=='eu'){const s=(t*.23+a.des)%6;if(s<1){const k=Math.sin(s*Math.PI);J.bracoE.rotation.x=-.45*k;J.anteE.rotation.x=-.2-1.0*k;}}
  if(a.rotina&&!a.rota&&HIST.livre){a.prox-=dt;if(a.prox<0){a.prox=8+Math.random()*9;const r=a.rotina[Math.floor(Math.random()*a.rotina.length)];if(Math.random()<.3)humor(i,['♪','…','café?'][Math.floor(Math.random()*3)]);else{const s=solto(r[0],r[1],a.id);vaiAte(a,s[0],s[1]);}}}}
 if(chuva){const P=chuva.geometry.attributes.position,b=chuva.userData.b;for(let i=0;i<b.length;i++){const g=b[i];g[1]-=g[3]*dt;if(g[1]<0)g[1]=9;P.setXYZ(i*2,g[0],g[1],g[2]);P.setXYZ(i*2+1,g[0]+.03,g[1]+.34,g[2]);}P.needsUpdate=true;}
 rotulos(dt);};
/* ---------- luz e tempo ---------- */
const CEU={manha:['#ffedd0',1.55,.42,'#dfeadf'],tarde:['#ffdca6',1.5,.4,'#efe3cf'],fim:['#ffb877',1.35,.4,'#f3cfa8'],chuva:['#dfe6ee',.85,.5,'#c3ced8']};
function clima(h){horaL=h;const c=CEU[h==='manha'&&!seco?'chuva':h]||CEU.manha;sol.color.copy(lin(c[0]));sol.intensity=c[1];ceuL.intensity=c[2];if(cena.fog)cena.fog.color.copy(lin(c[3]));
 const ch=!seco;if(ch&&!chuva){const n=E.leve?220:650,b=[];for(let i=0;i<n;i++)b.push([Math.random()*34-17,Math.random()*9,3+Math.random()*13,8+Math.random()*4]);const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(new Float32Array(n*6),3));chuva=new T3.LineSegments(g,new T3.LineBasicMaterial({color:'#dfeaf6',transparent:true,opacity:.5}));chuva.frustumCulled=false;chuva.userData.b=b;cena.add(chuva);}else if(!ch&&chuva){cena.remove(chuva);chuva.geometry.dispose();chuva.material.dispose();chuva=null;}}
/* ---------- retratos das falas ---------- */
const rts={};function retrato(chave,ap,fundo){if(rts[chave])return rts[chave];const n=208,s=new T3.Scene();s.background=lin(fundo||'#1d4aa8').lerp(lin('#ffffff'),.12);s.environment=cena.environment;const l=new T3.DirectionalLight('#fff1dc',1.05);l.position.set(-1.6,2.6,3);s.add(l,new T3.HemisphereLight('#ffffff','#b9a08a',.22));
 const p=ap?pessoa(veste(ap)):novaPessoa(),al=ap?ap.alt||1:1;anima(p,.4,0);p.userData.J.cabeca.rotation.set(0,.1,0);s.add(p);const y=1.63*al,c=new T3.PerspectiveCamera(22,1,.1,20);c.position.set(.42,y+.05,1.95);c.lookAt(.0,y,.02);
 const rt=new T3.WebGLRenderTarget(n,n,{samples:4});rt.texture.encoding=T3.sRGBEncoding;const sh=R.shadowMap.enabled;R.shadowMap.enabled=false;R.setRenderTarget(rt);R.render(s,c);const px=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(null);R.shadowMap.enabled=sh;
 const k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d'),im=x.createImageData(n,n);for(let j=0;j<n;j++)im.data.set(px.subarray((n-1-j)*n*4,(n-j)*n*4),j*n*4);x.putImageData(im,0,0);rt.dispose();limpa(p);return rts[chave]=k.toDataURL();}
/* ---------- entrar e sair da história ---------- */
function comecaH(){if(modo!=='andar')entra();HIST.on=true;HIST.livre=false;S.rota=null;S.fim=null;S.dir=[0,0];S.foto=0;alcancaveis();aviso('');document.body.classList.add('jogando');}
function encerra(){if(!HIST.on)return;marca([]);Object.keys(atores).forEach(tira);MK.innerHTML='';HIST.on=false;HIST.livre=true;S.cine=null;S.volta=0;S.po=.98;ultF='';seco=true;clima('manha');mundo.senha('A042','GUICHÊ 3');$('#usar').hidden=true;document.body.classList.remove('jogando','anda');const u=eu.userData;if(u.senta){u.senta=0;}dePe(eu);eu.visible=true;eu.position.set(0,0,.9);eu.rotation.y=Math.PI;S.az=0;pessoas();rotulo();corta();}
const M_={atores,comeca:comecaH,encerra,cena(n,h){clima(h);},seco(b){seco=b;clima(horaL);},poe,tira,anda,chega,vira,humor,foco,segue,corta,marca,retrato,posAlvo,frente,lugarDe,
 painel(a,b){mundo.senha(a,(b||'').toUpperCase());},
 foto:()=>({h:horaL,s:seco,a:Object.values(atores).map(a=>({id:a.id,ap:a.ap,x:a.p.position.x,z:a.p.position.z,gir:a.gir,senta:a.p.userData.senta,rotina:a.rotina}))}),
 volta(f){seco=f.s;clima(f.h);Object.keys(atores).forEach(i=>{if(!f.a.some(q=>q.id===i))tira(i);});f.a.forEach(q=>{const a=atores[q.id]||poe(q.id,q.ap,11,14,0);a.fim&&a.fim();a.rota=null;const u=a.p.userData;if(u.senta&&!q.senta)dePe(a.p);u.senta=q.senta;a.senta=!!q.senta;a.p.position.set(q.x,0,q.z);a.gir=a.p.rotation.y=q.gir;a.rotina=q.rotina;});S.rota=null;pessoas();ultF='';},
 desloca(x,y){HIST.of.tx=x;HIST.of.ty=y;},fala(id,com){for(const k in atores)atores[k].fala=k===id;if(id&&atores[id])atores[id].com=com;},
 livre(b){HIST.livre=b;document.body.classList.toggle('anda',!!b);if(!b)S.dir=[0,0];},
 perto(){const e=atores.eu;if(!e)return null;let m=1.75,b=null;alvos.forEach(a=>{const q=pontoDe(a),d=Math.hypot(q[0]-e.p.position.x,q[2]-e.p.position.z);if(d<m){m=d;b=a;}});return b;},usa(){const b=M_.perto();if(b&&aoAlvo)aoAlvo(b.id);return!!b;},
 aoTocarChao(f){aoChao=f;},aoTocarAlvo(f){aoAlvo=f;},onde:i=>atores[i]&&atores[i].p.position,get rapido(){return rapido;},set rapido(b){rapido=b;},get nome(){return HIST.on?'palacio':'';}};
return M_;})();
