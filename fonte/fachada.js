/* A fachada do Palácio do Ipê, a rua e a cidade. Só fica na memória durante a abertura. */
function ipe(o,x,z,e=1,semente=1,y0=0){const rnd=(i)=>{const v=Math.sin(i*127.1+semente*311.7)*43758.5;return v-Math.floor(v);};
 o.poe('fosco',anel([[0,.34,.34],[.2,.22,.22],[1.1,.17,.17,.06,.02],[2.1,.13,.13,.02,.06],[2.9,.09,.09,-.04,.02]],10),'#6b4636',x,y0,z,rnd(9)*6,0,0,e);
 [[.9,.5,.2],[-.8,.6,-.3],[.1,.55,.9],[-.1,.5,-.9]].forEach(([a,b,c])=>o.poe('fosco',cil(.03,.075,1.5,7),'#6b4636',x+a*.55*e,y0+(2.35+b*.3)*e,z+c*.55*e,Math.atan2(a,c),.75,0,e));
 const cor=['#f6c417','#ffd93b','#eeb209','#ffe773'];
 for(let i=0;i<40;i++){const y=1-i/39*1.45,q=Math.sqrt(1-Math.min(1,y*y)),f=i*2.4,r=.44+.28*rnd(i);o.poe('fosco',esf(r,8),cor[Math.floor(rnd(i+70)*4)],x+Math.cos(f)*q*1.45*e,y0+(3.55+y*1.05)*e,z+Math.sin(f)*q*1.45*e,rnd(i)*3,0,0,e,e*.82,e);}
}
function ceu(cima,baixo,meio){const g=new T3.SphereGeometry(230,32,24),c=[],p=g.attributes.position,a=lin(baixo),m=lin(meio),b=lin(cima);for(let i=0;i<p.count;i++){const t=Math.max(0,p.getY(i)/230),k=t<.2?a.clone().lerp(m,t/.2):m.clone().lerp(b,Math.min(1,(t-.2)/.5));c.push(k.r,k.g,k.b);}g.setAttribute('color',new T3.Float32BufferAttribute(c,3));return new T3.Mesh(g,new T3.MeshBasicMaterial({vertexColors:true,side:T3.BackSide,fog:false,toneMapped:false}));}
/* pele de vidro azul, com reflexo do céu e caixilhos claros */
const pastilha=(rx,ry)=>tela(512,512,(x,w)=>{const c=['#1c4db0','#2259c4','#1a479f','#2d6ad6','#1f53b8','#3b7be0'];let n=3;for(let j=0;j<4;j++)for(let i=0;i<4;i++){n=(n*73+i*7+j*13+11)%997;const g=x.createLinearGradient(i*128,j*128,i*128+128,j*128+128);g.addColorStop(0,c[n%6]);g.addColorStop(1,c[(n+3)%6]);x.fillStyle=g;x.fillRect(i*128,j*128,128,128);x.fillStyle='#ffffff1c';x.beginPath();x.moveTo(i*128+20,j*128+128);x.lineTo(i*128+80,j*128);x.lineTo(i*128+112,j*128);x.lineTo(i*128+52,j*128+128);x.fill();if(n%5===0){x.fillStyle='#ffe58a';x.fillRect(i*128+6,j*128+6,116,116);}}x.fillStyle='#dbe6fa';for(let i=0;i<4;i++){x.fillRect(i*128,0,5,w);x.fillRect(0,i*128,w,5);}},[rx,ry]);
function montaFachada(){
 const G=new T3.Group(),o=new Obra(),P='#f7f8fb',P2='#d9e1ee',V=COR.vinho,D='#f7c81e',VD=['#5f9468','#7db07c','#4d8059'];
 const face=(w,h,t,x,y,z,ry=0)=>{const p=painel(w,h,t,{r:.45});p.position.set(x,y,z);p.rotation.y=ry;p.receiveShadow=true;G.add(p);return p;};
 const rnd=i=>{const v=Math.sin(i*91.7)*4375.5;return v-Math.floor(v);};
 /* chão, praça, rua */
 o.poe('fosco',caixa(420,.2,300,.02),'#a9c79b',0,-.14,0);
 o.bloco(66,.1,17,'#e3e8f1',2,-.02,9,{r:.02}).bloco(140,.06,9,'#56525f',0,0,23.5,{r:.02}).bloco(140,.12,2.4,'#cfd6e2',0,0,18,{r:.02}).bloco(140,.12,2.4,'#cfd6e2',0,0,29.2,{r:.02});
 for(let i=0;i<30;i++)o.poe('fosco',caixa(2.2,.02,.2,.005),'#f6e3b4',-66+i*4.6,.075,23.5);
 for(let i=0;i<7;i++)o.poe('fosco',caixa(.6,.02,7.4,.005),'#ffffff',-3.3+i*1.1,.08,23.5);
 o.bloco(9,.07,11,V,0,.06,13,{r:.02}).bloco(8.6,.08,10.8,'#2d63c8',0,.06,13,{r:.02});
 /* carros macios */
 [[-24,21.6,'#f7c81e'],[15,25.4,'#2f7a78'],[33,21.6,'#c8644a'],[-46,25.4,'#ffffff']].forEach(([x,z,c])=>{o.bloco(4,.8,1.8,c,x,.35,z,{t:'liso',r:.3,k:2}).bloco(2.3,.7,1.6,'#2d3a48',x-.1,1.05,z,{t:'liso',r:.25,k:2}).bloco(2,.12,1.5,c,x-.1,1.7,z,{t:'liso',r:.05});[-1.25,1.25].forEach(a=>[-.85,.85].forEach(b=>o.poe('fosco',cil(.38,.38,.24,16),'#2b2329',x+a,.4,z+b,0,Math.PI/2)));});
 /* alas: cinco andares de janelas acesas e jardins pendurados */
 const AN=3,NF=5,ala=(x0,x1,prof)=>{const w=x1-x0,mx=(x0+x1)/2;o.bloco(w,AN*NF,prof,P,mx,0,0,{r:.08});
  for(let j=0;j<NF;j++){const y=j*AN;o.bloco(w+.5,.34,prof+1.5,P2,mx,y+AN-.3,.2,{r:.06}).bloco(w+.6,.09,prof+1.6,D,mx,y+AN+.02,.2,{t:'metal',r:.02});
   const vao=(X,Z,ry,i)=>{const c=Math.cos(ry),s=Math.sin(ry),Q=(W,H,E,cor,dy,e,t='fosco')=>o.poe(t,caixa(W,H,E,.03),cor,X+s*e,y+dy,Z+c*e,ry);const l=(i*7+j*5)%3;Q(1.5,2.1,.1,l?'#ffd894':V,1.42,.03,l?'luz':'fosco');Q(.08,2.1,.1,D,1.42,.1,'metal');Q(1.5,.06,.1,D,1.75,.1,'metal');};
   const nw=Math.floor(w/2.1),dx=w/nw;for(let i=0;i<nw;i++){const X=x0+dx*(i+.5);vao(X,prof/2,0,i);o.poe('fosco',caixa(.36,AN-.3,.5,.06),i%2?P2:P,X+dx/2,y+AN/2-.1,prof/2+.1);}
   const X=x0<0?x0:x1,sg=x0<0?-1:1,nd=Math.floor(prof/2.1);for(let i=0;i<nd;i++)vao(X,-prof/2+prof/nd*(i+.5),sg*Math.PI/2,i+2);
   /* folhagem na borda, com cachos de flor */
   const n=Math.round(w/.95);for(let i=0;i<n;i++){const X=x0+(i+.5)*w/n,q=rnd(i+j*40+x1),Z=prof/2+.75;o.poe('fosco',esf(.55,7),VD[(i+j)%3],X,y+AN+.12,Z,q*6,0,0,1.1,.62,.7);const L=.5+q*1.3;if((i+j)%2===0){o.poe('fosco',anel([[-L,.05,.05],[-L*.6,.17,.14],[-.1,.24,.2],[0,.1,.1]],7),VD[(i+j+1)%3],X,y+AN+.05,Z+.32);}if(q>.55)[0,1,2].forEach(k=>o.poe('fosco',esf(.2,7),k%2?'#ffd42e':'#ffe773',X+(k-1)*.28,y+AN+.3-k*.18,Z+.38));}
   for(let i=0;i<Math.round(prof/1.1);i++)o.poe('fosco',esf(.55,7),VD[(i+j)%3],X+sg*.3,y+AN+.12,-prof/2+.6+i*1.1,0,0,0,.7,.62,1.1);
  }
  o.bloco(w+.2,.9,.3,P,mx,AN*NF,prof/2-.1,{r:.06});for(let i=0;i<Math.round(w/2);i++){const X=x0+1+i*2;o.bloco(.9,.7,.7,V,X,AN*NF+.75,prof/2-.1,{r:.06}).bloco(.5,.35,.72,D,X,AN*NF+1.45,prof/2-.1,{r:.05,t:'metal'});}};
 ala(-29,-7.5,11);ala(7.5,35,11);
 [[-25,-1,1.1],[-19,1,1.2],[-12,-2,1],[12,-1,1.1],[18,1.4,1.2],[25,-1.6,1],[31,.6,1.2]].forEach(([x,z,e],i)=>ipe(o,x,z,e,i+3,15));
 /* torres gêmeas de pastilha, com o ipê em relevo */
 const TX=5.1,TW=5.4,TH=21.5,TZ=1.6;[-1,1].forEach(s=>{const x=s*TX;o.bloco(TW,TH,9,V,x,0,TZ,{r:.05});face(TW-.06,TH-.1,pastilha(2,8),x,TH/2,TZ+4.52);face(8.94,TH-.1,pastilha(3.3,8),x-TW/2-.02,TH/2,TZ,-Math.PI/2);face(8.94,TH-.1,pastilha(3.3,8),x+TW/2+.02,TH/2,TZ,Math.PI/2);
  for(let j=0;j<5;j++){const y=3.1+j*4;o.bloco(TW+.16,.62,9.16,j%2?'#0f2557':'#f7c81e',x,y-1.55,TZ,{r:.03}).bloco(TW+.24,.1,9.24,D,x,y-1.62,TZ,{r:.02,t:'metal'}).bloco(TW+.24,.1,9.24,D,x,y-.98,TZ,{r:.02,t:'metal'});for(let i=0;i<6;i++)o.poe('metal',relevo(flor(.22),.05,.02),D,x-2.25+i*.9,y-1.23,TZ+4.6);for(let i=0;i<9;i++)o.poe('metal',relevo(flor(.22),.05,.02),D,x-TW/2-.1,y-1.23,TZ-4+i,-Math.PI/2);
   if(j<4){/* galho florido em relevo claro */const R=(X,Z,ry)=>{const c=Math.cos(ry),q=Math.sin(ry),pt=(a,b,k,g,cor,rz=0,t='fosco')=>o.poe(t,g,cor,X+c*a+q*k,y+b,Z-q*a+c*k,ry,0,rz);pt(0,.1,.04,caixa(.2,1.9,.16,.06),'#ffffff',s*.12);pt(-.55,.55,.04,caixa(.13,1.2,.14,.05),'#ffffff',.9);pt(.6,.75,.04,caixa(.13,1.2,.14,.05),'#ffffff',-.85);[[0,1.3,.62],[-1.05,.95,.55],[1.1,1.1,.55],[-.6,.25,.36],[.7,.3,.36]].forEach(([a,b,r])=>{pt(a,b,.04,relevo(flor(r),.16,.05),'#ffe04a');pt(a,b,.26,esf(r*.28,12),D,0,'metal');});};R(x,TZ+4.5,0);R(x-TW/2-.02,TZ-2,-Math.PI/2);R(x-TW/2-.02,TZ+2,-Math.PI/2);}}
  [[TW+.7,.5,P],[TW+.1,.7,V],[TW-1.1,.7,P],[TW-2.3,.8,V]].forEach(([w,h,c],i)=>{const y=TH+[0,.5,1.2,1.9][i],d=w+3.4;o.bloco(w,h,d,c,x,y,TZ,{r:.05}).bloco(w+.14,.1,d+.14,D,x,y+h-.05,TZ,{r:.02,t:'metal'});});
  o.poe('metal',cil(.03,.2,3.2,12),D,x,TH+4.2,TZ);o.poe('metal',esf(.34,14),D,x,TH+3,TZ);});
 /* corpo do meio, com o símbolo e o portão em arco */
 o.bloco(5.4,17,7,V,0,0,1,{r:.05});face(5.1,16.9,pastilha(2,6.4),0,8.5,4.53);[[5.6,.5,P],[4,.8,V],[2.6,.8,P]].forEach(([w,h,c],i)=>o.bloco(w,h,7,c,0,17+[0,.5,1.3][i],1,{r:.05}).bloco(w+.12,.1,7.12,D,0,17+[.4,1.2,2][i],1,{t:'metal',r:.02}));
 {const y=12.6,z=4.62;o.poe('fosco',cil(2.15,2.15,.3,56),'#0f2557',0,y,z,0,Math.PI/2);o.poe('metal',toro(2.15,.14,56),D,0,y,z+.16);for(let i=0;i<32;i++){const a=i/32*6.2832,L=(i%2?1.5:1.95)-1.1;o.poe('metal',caixa(.09,L,.07,.02),D,Math.sin(a)*(1.1+L/2),y+Math.cos(a)*(1.1+L/2),z+.17,0,0,-a);}o.poe('metal',relevo(flor(1.3),.2,.06),'#ffd93b',0,y,z+.2);o.poe('liso',cil(.32,.32,.16,24),V,0,y,z+.52,0,Math.PI/2);o.poe('metal',esf(.15,12),D,0,y,z+.6);}
 {const z=4.6;[2.35,1.95].forEach((r,i)=>{o.poe(i?'fosco':'metal',cil(r,r,.3+i*.06,48),i?COR.vinhoE:D,0,5,z,0,Math.PI/2);o.bloco(r*2,5,.3+i*.06,i?COR.vinhoE:D,0,0,z,{r:.02,t:i?'fosco':'metal'});});o.bloco(1.7,4.9,.14,'#ffcf87',-.9,.1,z+.2,{t:'luz',r:.02}).bloco(1.7,4.9,.14,'#ffcf87',.9,.1,z+.2,{t:'luz',r:.02});o.poe('luz',new T3.CircleGeometry(1.7,40,0,Math.PI),'#ffe0a8',0,5.1,z+.21);for(let i=-3;i<=3;i++)if(i)o.poe('metal',caixa(.09,4.9,.1,.03),V,i*.5,2.5,z+.32);for(let i=0;i<7;i++){const a=(i-3)*.42;o.poe('metal',caixa(.09,1.6,.08,.02),V,Math.sin(a)*.85,5.1+Math.cos(a)*.85,z+.28,0,0,-a);}o.poe('metal',caixa(3.7,.16,.14,.03),D,0,5.05,z+.32);}
 for(let i=0;i<4;i++)o.bloco(7-i*.7,.16*(4-i),3.6-i*.55,i%2?P:P2,0,0,6.2-i*.28,{r:.03});
 /* letreiros nas alas */
 const placa=(w,h,x,y,t,cor=V)=>{o.bloco(w+.5,h+.5,.3,D,x,y-h/2-.25,6.62,{t:'metal',r:.06}).bloco(w+.2,h+.2,.34,cor,x,y-h/2-.1,6.64,{r:.05});const p=face(w,h,tela(2048,Math.round(2048*h/w),(c,W,H)=>{c.fillStyle=cor;c.fillRect(0,0,W,H);texto(c,t,W/2,H/2+H*.04,H*.74,'#ffe04a',W*.93,700,H*.05);}),x,y,6.83);p.material.map.anisotropy=16;};
 placa(18.5,2.2,21.6,13.35,'PALÁCIO DO IPÊ');placa(13,1.35,-18.2,13.35,'AGÊNCIA DE ESTUDO');
 /* ipês da calçada, canteiros, lampiões */
 [-31,-24,-17,-10,10,17,24,31,38].forEach((x,i)=>{ipe(o,x,15.2,1+.14*(i%3),i+11);o.poe('fosco',cil(1.1,1.2,.3,20),P2,x,.18,15.2);});
 for(let i=0;i<34;i++){const x=-33+i*2.2;if(Math.abs(x)<5.5)continue;o.poe('fosco',esf(.8,8),i%4?VD[i%3]:'#ffd42e',x,.35,8.6,0,0,0,1.2,.8,.9);}
 [[-5.6,11],[5.6,11],[-5.6,16.6],[5.6,16.6]].forEach(([x,z])=>{o.cilindro(.1,3.1,COR.vinhoE,x,.05,z,{s:10}).poe('luz',esf(.36,14),'#ffe9bd',x,3.4,z).poe('metal',toro(.3,.05,20),D,x,3.12,z,0,Math.PI/2);});
 [[-52,36],[-40,38],[-26,36],[-8,37],[12,36],[30,37],[48,36],[-48,9],[-56,16],[52,8],[60,16],[-46,-4],[50,-6]].forEach(([x,z],i)=>ipe(o,x,z,1.3,i+31));
 G.add(o.fim());
 /* a cidade, clara e distante */
 const cd=new Obra();for(let i=0;i<54;i++){const a=-1.9+i/53*3.8,R=95+rnd(i)*55,w=8+rnd(i+9)*9,h=10+rnd(i+20)*34;cd.bloco(w,h,w,['#d3e3ea','#c4d9e4','#dfe9ea','#e9e2dc'][i%4],Math.sin(a)*R,0,-Math.cos(a)*R,{r:.2});if(i%3===0)cd.bloco(w*.6,5,w*.6,'#d3e3ea',Math.sin(a)*R,h,-Math.cos(a)*R,{r:.2});}G.add(cd.fim(false));
 /* pétalas caindo */
 const n=110,pe=new T3.InstancedMesh(new T3.SphereGeometry(.13,6,4),new T3.MeshStandardMaterial({color:lin('#ffd42e'),roughness:.8}),n),d=new T3.Object3D(),q=Array.from({length:n},()=>[(Math.random()-.5)*70,Math.random()*22,6+Math.random()*20,Math.random()*6,.6+Math.random()*.7]);pe.frustumCulled=false;G.add(pe);
 G.userData.anima=(dt,t)=>{q.forEach((p,i)=>{p[1]-=dt*p[4];if(p[1]<.1)p[1]=20;d.position.set(p[0]+Math.sin(t*.8+p[3])*1.1,p[1],p[2]);d.rotation.set(t+p[3],t*.7+p[3],0);d.scale.set(1,.25,.7);d.updateMatrix();pe.setMatrixAt(i,d.matrix);});pe.instanceMatrix.needsUpdate=true;};
 return G;}
