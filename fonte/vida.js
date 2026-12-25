/* Gente que dá vida ao andar: quem trabalha, quem espera e quem passeia. Ainda não conversam. */
function montaVida(mu){
 const G=mu.G,gente=[],px=(S,d)=>S.lado*(CX+d),sl=id=>mu.A.salas.find(s=>s.id===id),I=sl('s-inf'),V=sl('s-ven'),J=sl('s-jur'),B=sl('s-ban'),M_=Math.PI;
 const L=[
  /* [x, z, giro, aparência, jeito] */
  [px(I,2.2)-.42,I.z-3.3+.66,M_,{pele:3,corCab:0,cab:'cachos',casaco:'#2a7a74',camisa:'#fff3dd'},'tecla'],
  [px(I,8)+.45,I.z+3.1+.68,M_,{pele:4,corCab:4,cab:'curto',casaco:'#d06a4c',oculos:'#3a2a2a'},'tecla'],
  [px(I,2.9),I.z+1,0,{pele:2,corCab:1,cab:'longo',casaco:'#3b4270',brinco:1},'olha',[px(I,5.1),I.z]],
  [px(V,8.5),V.z-4.04,0,{pele:0,corCab:2,cab:'coque',casaco:'#c8644a',brinco:1},'senta'],
  [px(V,8.5)+.45,V.z-3.3+.76,M_,{pele:3,corCab:3,cab:'curto',casaco:'#8f7a5a',alt:.98},'senta'],
  [.9,-14.66,M_,{pele:5,corCab:0,cab:'raspado',casaco:'#1f51b5',oculos:'#3a2a2a'},'senta'],
  [px(V,1.25),V.z+4.2,M_,{pele:1,corCab:1,cab:'longo',casaco:'#6b558f',camisa:'#ffe9d0'},'sofa'],
  [px(J,2.1)-.4,J.z-3.3+.74,M_,{pele:2,corCab:0,cab:'coque',casaco:'#c08a2e',brinco:1},'senta'],
  [px(J,8.7),J.z+.9,0,{pele:4,corCab:3,cab:'curto',casaco:'#3b4270',oculos:'#8a5a20',alt:.98},'olha',[px(J,10),J.z+1]],
  [px(B,1.3),B.z+2.4,0,{pele:3,corCab:0,cab:'raspado',casaco:'#3a3047',alt:1.05,serio:1},'olha',[px(B,-2),B.z+1]],
  [px(B,2.2),B.z-2.5,0,{pele:0,corCab:5,cab:'longo',casaco:'#6b558f',brinco:1},'olha',[px(B,3.4),B.z-3.6]],
  [CX-.55,-10.9,-M_/2,{pele:1,corCab:0,cab:'cachos',casaco:'#2a7a74'},'banco'],
  [-CX+.55,-14.5,M_/2,{pele:5,corCab:3,cab:'curto',casaco:'#d06a4c',camisa:'#f7e3c8'},'banco'],
  [0,0,0,{pele:2,corCab:4,cab:'longo',casaco:'#1f51b5',brinco:1},'anda',[[2.55,-6.2],[2.55,-17.5],[-2.55,-17.5],[-2.55,-6.2]]],
  [0,0,0,{pele:4,corCab:1,cab:'curto',casaco:'#3b4270'},'anda',[[-4.6,-20],[-4.35,-16.6],[-4.3,-8.8],[-4.5,-4.9],[-1.4,-5.6],[-2.5,-9],[-2.5,-16.5]]],
  [0,0,0,{pele:3,corCab:0,cab:'coque',casaco:'#c08a2e',brinco:1},'anda',[[4.4,-4.9],[4.35,-8.8],[4.35,-16.4],[3.9,-22.2],[3.6,-17.4]]]];
 QL=.62;L.forEach((l,i)=>{const[x,z,ry,a,modo,alvo]=l,p=pessoa({...a,pele:PELES[a.pele],corCab:CABELOS[a.corCab],calca:['#352c3a','#4a3a34','#2f3a4a'][i%3],lenco:['#f7c81e','#8fae98','#e7b7a2'][i%3]}),u=p.userData;
  if(modo==='anda'){const k=(i*2)%alvo.length;p.position.set(alvo[k][0],0,alvo[k][1]);u.rota=alvo;u.k=(k+1)%alvo.length;u.vel=1.15+.12*(i%3);u.esp=0;}
  else{p.position.set(x,0,z);p.rotation.y=ry;if(modo==='olha')p.rotation.y=Math.atan2(alvo[0]-x,alvo[1]-z);else{u.senta=modo==='banco'?.54:modo==='sofa'?.55:.57;u.tecla=modo==='tecla';}if(modo==='olha')mu.col.push([x-.16,z-.16,x+.16,z+.16]);}
  G.add(p);gente.push(p);});QL=1;
 mu.gente=gente;
 mu.vive=(dt,eu)=>{for(const p of gente){if(!p.visible)continue;const u=p.userData;let v=0;if(u.rota){const a=u.rota[u.k],dx=a[0]-p.position.x,dz=a[1]-p.position.z,d=Math.hypot(dx,dz);if(u.esp>0)u.esp-=dt;else if(d<.1){u.k=(u.k+1)%u.rota.length;if(u.k%3===0)u.esp=1.6;}else{/* dá passagem para você e para os outros */const fx=dx/d,fz=dz/d;let para=false;for(const q of[eu,...gente,...(mu.extra||[])]){if(q===p||!q||!q.visible||q.userData.senta)continue;const ex=q.position.x-p.position.x,ez=q.position.z-p.position.z,e=Math.hypot(ex,ez);if(e<.95&&(ex*fx+ez*fz)>0&&(q===eu||!q.userData.rota||gente.indexOf(q)<gente.indexOf(p)))para=true;}if(!para){v=u.vel;p.position.x+=fx*v*dt;p.position.z+=fz*v*dt;}p.rotation.y+=ang(Math.atan2(dx,dz)-p.rotation.y)*Math.min(1,dt*6);}}
  anima(p,dt,v);/* quem está perto olha para você */if(eu&&!u.rota){const dx=eu.position.x-p.position.x,dz=eu.position.z-p.position.z;if(dx*dx+dz*dz<9){const q=ang(Math.atan2(dx,dz)-p.rotation.y);u.o=(u.o||0)+((Math.abs(q)<1.5?Math.max(-1,Math.min(1,q)):0)-(u.o||0))*Math.min(1,dt*4);u.J.cabeca.rotation.y=u.o;}}}};
}
