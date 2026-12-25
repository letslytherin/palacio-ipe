/* Pessoas de proporções naturais, feitas de formas macias. Cada junta é um grupo, para andar e respirar. */
const PELES=['#eab793','#d59d75','#ac714b','#74472f','#f3c9a9','#8f5a3b'],CABELOS=['#241a19','#4f2d1e','#96602f','#b3a79b','#7c2f22','#c99a55'],ROUPAS=['#1f51b5','#2a7a74','#d06a4c','#3b4270','#6b558f','#c08a2e'],PENTEADOS=['cachos','longo','curto','coque','raspado'];
/* mecha de cabelo: engrossa no meio e afina na ponta, seguindo uma curva */
function mecha(p,r,ach=.6,n=9,m=6){const c=new T3.CatmullRomCurve3(p.map(q=>new V3(...q))),F=c.computeFrenetFrames(n,false),P=[],I=[];for(let i=0;i<=n;i++){const u=i/n,q=c.getPoint(u),k=r*Math.pow(Math.sin(Math.PI*Math.min(.985,.13+u*.86)),.7);const fora=q.clone().setY(0).normalize(),t=F.tangents[i],lado=new V3().crossVectors(t,fora).normalize(),nn=new V3().crossVectors(lado,t).normalize();for(let j=0;j<m;j++){const a=j/m*6.2832,v=q.clone().addScaledVector(lado,Math.cos(a)*k).addScaledVector(nn,Math.sin(a)*k*ach);P.push(v.x,v.y,v.z);}}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;I.push(a,b,a+m,b,b+m,a+m);}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
/* junta a pessoa toda em uma malha com ossos: um desenho só por pessoa */
function umaMalha(R,J){R.updateMatrixWorld(true);const nomes=Object.keys(J),B={},os=[],P=[],N=[],C=[],I=[],SI=[],SW=[];const v=new V3();
 nomes.forEach((n,k)=>{const b=new T3.Bone();b.position.copy(J[n].position);B[n]=b;os.push(b);const pai=nomes.find(q=>J[q]===J[n].parent);if(pai)B[pai].add(b);
  J[n].children.filter(m=>m.isMesh).forEach(m=>{const g=m.geometry,o=P.length/3;for(let i=0;i<g.attributes.position.count;i++){v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m.matrixWorld);P.push(v.x,v.y,v.z);N.push(...g.attributes.normal.array.subarray(i*3,i*3+3));C.push(...g.attributes.color.array.subarray(i*3,i*3+3));SI.push(k,0,0,0);SW.push(1,0,0,0);}for(const i of g.index.array)I.push(i+o);g.dispose();});});
 const g=new T3.BufferGeometry();[['position',P,3],['normal',N,3],['color',C,3],['skinWeight',SW,4]].forEach(([n,a,k])=>g.setAttribute(n,new T3.Float32BufferAttribute(a,k)));g.setAttribute('skinIndex',new T3.Uint16BufferAttribute(SI,4));g.setIndex(I);
 const M=new T3.SkinnedMesh(g,MAT.gente);M.castShadow=M.receiveShadow=true;M.frustumCulled=false;M.add(B.quadril);const F=new T3.Group();F.add(M);F.updateMatrixWorld(true);M.bind(new T3.Skeleton(os));return[F,B];}
function pessoa(a){
 a=Object.assign({pele:PELES[1],cab:'cachos',corCab:CABELOS[0],casaco:COR.vinho,camisa:'#fdf6ea',calca:'#352c3a',sapato:'#2a1c1c',ombro:1,cintura:1,quadril:1,busto:.012,alt:1},a);
 let R=new T3.Group(),J={},junta=(n,pai,x,y,z,f)=>{const o=new Obra();f&&f(o);const g=o.fim();g.position.set(x,y,z);pai.add(g);J[n]=g;return g;};
 const {ombro:O,cintura:C,quadril:Q,busto:B}=a;
 const quadril=junta('quadril',R,0,.93,0,o=>o.poe('fosco',anel([[-.1,.03,.03],[-.085,.115*Q,.082],[-.04,.156*Q,.11],[.03,.155*Q,.112],[.12,.133*C,.098],[.15,.125*C,.092]],24),a.calca).poe('metal',anel([[.092,.141*C,.105],[.118,.137*C,.102]],24),'#3a2a22').poe('metal',caixa(.034,.026,.012,.005),COR.ouro,0,.105,.104));
 const tronco=junta('tronco',quadril,0,.1,0,o=>{
  const t=[[-.005,.137*C,.103],[.05,.13*C,.099],[.12,.134*C,.101,0,.001],[.19,.147*C,.106,0,.004+B/2],[.27,.16*O,.107,0,.004+B],[.335,.168*O,.1,0,.002+B/3],[.38,.16*O,.086,0,-.004],[.415,.122*O,.07,0,-.008],[.44,.078,.058,0,-.008],[.458,.054,.051,0,-.006]];
  o.poe('fosco',anel(t,28),a.camisa);
  /* casaco aberto na frente, com a borda acabada */
  const ct=t.slice(1,9).map(([y,x,z,cx,cz=0])=>[y,x+.012,z+.013,0,cz]);ct.unshift([-.27,.2*Q,.158,0,-.004],[-.2,.192*Q,.15,0,-.002],[-.1,.176*Q,.135,0,0],[-.03,.156*Q,.12,0,0]);const ab=.4;
  o.poe('casaco',anel(ct,30,ab),a.casaco);
  [-1,1].forEach(k=>{const e=Math.PI/2+k*ab,P=ct.map(([y,x,z,cx,cz])=>new V3(Math.cos(e)*x,y,cz+Math.sin(e)*z+.002));o.poe('fosco',new T3.TubeGeometry(new T3.CatmullRomCurve3(P),26,.0085,8),a.casaco);
   /* lapela */const q=ct.slice(6,11).map(([y,x,z,cx,cz],i)=>{const w=[.02,.2,.34,.36,.3][i],A=e+k*w;return[new V3(Math.cos(e)*x,y,cz+Math.sin(e)*z+.008),new V3(Math.cos(A)*(x+.014),y+[-.0,.006,.012,.012,.006][i],cz+Math.sin(A)*(z+.014)+.004)];});
   const V=[],I=[];q.forEach(([m,n])=>V.push(...m.toArray(),...n.toArray()));for(let i=0;i<q.length-1;i++){const b=i*2;k>0?I.push(b,b+1,b+2,b+1,b+3,b+2):I.push(b,b+2,b+1,b+1,b+2,b+3);}const lg=new T3.BufferGeometry();lg.setAttribute('position',new T3.Float32BufferAttribute(V,3));lg.setIndex(I);lg.computeVertexNormals();o.poe('casaco',lg,new T3.Color(a.casaco).lerp(new T3.Color('#ffffff'),.1));
   o.poe('metal',esf(.008,10),COR.ouro,k*.052,.03,.112,0,0,0,1,1,.5);});
  o.poe('fosco',anel([[.41,.052,.05,0,-.006],[.5,.045,.047,0,.004],[.54,.047,.05,0,.006]],18),a.pele);
  /* gola e lenço */
  o.poe('fosco',anel([[.432,.066,.061,0,-.004],[.452,.06,.058,0,-.004],[.476,.052,.052,0,-.002],[.474,.047,.047,0,-.002]],22),a.camisa);
  const L=a.lenco||COR.ouro;o.poe('fosco',esf(.0165,14),L,0,.44,.055,0,0,0,1.05,.95,.7);o.poe('fosco',anel([[-.0,.004,.003,0,.112+B],[.03,.022,.006,0,.112+B],[.12,.016,.006,0,.101+B*.6],[.165,.009,.007,0,.07],[.185,.006,.005,0,.056]].map(r=>[r[0]+.255,...r.slice(1)]),12),L);
  if(a.cracha){o.poe('liso',caixa(.05,.062,.007,.006),'#fffaf0',.1,.285,.112+B,.5);o.poe('metal',caixa(.026,.012,.008,.003),COR.ouro,.1025,.3,.1155+B,.5);}
 });
 const cab=junta('cabeca',tronco,0,.505,.008,o=>{
  const p=a.pele,E=1.12;const h=[[0,.022,.02,0,.042],[.007,.034,.037,0,.034],[.03,.0545,.062,0,.02],[.06,.0695,.079,0,.009],[.1,.0785,.091,0,.002],[.14,.080,.095,0,-.002],[.18,.0745,.092,0,-.006],[.212,.058,.073,0,-.008],[.23,.034,.043,0,-.009],[.237,.004,.005,0,-.009]].map(r=>r.map(v=>v*E));
  o.poe('pele',anel(h,28),p);
  const zf=(x,y)=>{let k=1;while(k<h.length-1&&h[k][0]<y)k++;const A=h[k-1],b=h[k],u=(y-A[0])/(b[0]-A[0]),m=q=>A[q]+(b[q]-A[q])*u;return m(4)+m(2)*Math.sqrt(Math.max(0,1-(x/m(1))**2));};
  const cor2=(c,k)=>new T3.Color(p).lerp(new T3.Color(c),k),oy=.128;
  [-1,1].forEach(s=>{o.poe('pele',esf(.02,12),p,s*.085,.125,-.004,0,0,0,.5,1.2,.85);
   const x=s*.0375,z=zf(x,oy),gi=s*.3;
   o.poe('fosco',esf(.0218,18),'#fffaf3',x,oy,z-.0062,gi,0,0,1,1.02,.5);o.poe('fosco',esf(.0162,18),a.olho||'#6b3f22',x-s*.0012,oy-.0012,z+.0005,gi*.6,0,0,.94,1.08,.4);o.poe('fosco',esf(.0168,16),'#22130f',x-s*.0012,oy-.0008,z+.0001,gi*.6,0,0,.98,1.1,.4);o.poe('fosco',esf(.009,14),'#120b09',x-s*.0012,oy-.0005,z+.0045,gi*.6,0,0,1,1.1,.4);o.poe('luz',esf(.0044,8),'#ffffff',x+.0045,oy+.0068,z+.0068,0,0,0,1,1.1,.5);o.poe('luz',esf(.0022,7),'#ffffff',x-.005,oy-.0065,z+.0066,0,0,0,1,1,.5);
   o.poe('fosco',toro(.0215,.0031,18,Math.PI*.86),'#1d1210',x,oy+.0002,z+.0012,gi,0,Math.PI*.07,1.04,1.02,1);o.poe('fosco',mecha([[x+s*.017,oy+.011,z-.001],[x+s*.024,oy+.014,z-.005],[x+s*.028,oy+.019,z-.009]],.0028,1,4,5),'#1d1210');
   const by=oy+.036,sc=new T3.Color(a.corCab).lerp(new T3.Color('#3a2218'),.35),bp=[[.016,by-.002],[.03,by+.004],[.044,by+.003],[.056,by-.005]].map(([q,y])=>[s*q,y,zf(q,y)+.001]);o.poe('fosco',mecha(bp,.0046,.6,7,6),sc);
   o.poe('pele',esf(.02,14),cor2('#e0614f',.13),s*.049,.088,zf(s*.049,.088)-.0056,s*.62,0,0,1,.72,.32);});
  o.poe('pele',anel([[0,.0125,.011,0,.004],[.01,.0118,.0135,0,.004],[.026,.007,.0075,0,-.001],[.042,.0045,.004,0,-.005]],14),cor2('#b5523f',.07),0,.0845,zf(0,.091)-.002,0,-.05);
  /* sorriso aberto */
  const boca=cor2('#b02f3f',.6),bz=zf(0,.06),meia=[];for(let i=0;i<=14;i++){const u=i/14*2-1;meia.push([u*.0205,.0035*u*u]);}for(let i=14;i>=0;i--){const u=i/14*2-1;meia.push([u*.0205,.0035*u*u-.0135*Math.sqrt(1-u*u)]);}
  if(a.serio)o.poe('fosco',mecha([[-.02,.0625,zf(.02,.06)+.0004],[0,.059,bz+.001],[.02,.0625,zf(.02,.06)+.0004]],.0026,1,8,6),boca);
  else{o.poe('fosco',relevo(meia.map(([x,y])=>[x*1.12,-(y*1.12)]).map(([x,y])=>[x,y]),.002,.0006),boca,0,.0632,bz-.0036,0,-.04);o.poe('fosco',relevo(meia.map(([x,y])=>[x*.95,-y]),.002,0),'#6b1a26',0,.0628,bz-.0022,0,-.04);o.poe('fosco',caixa(.03,.0052,.002,.0009),'#fffdf8',0,.0607,bz+.0002,0,-.04);}
  if(a.oculos){[-1,1].forEach(s=>o.poe('metal',toro(.0262,.0024,22),a.oculos,s*.0375,oy,zf(s*.0375,oy)+.01,s*.2));o.poe('metal',caixa(.024,.003,.003,.001),a.oculos,0,oy+.004,zf(0,oy)+.011);}
  if(a.brinco)[-1,1].forEach(s=>o.poe('metal',esf(.0075,10),COR.ouro,s*.09,.095*E,0));
  if(a.barba){const c=a.barba;o.poe('cabelo',anel([[-.004,.02,.02,0,.046],[.004,.039,.043,0,.034],[.028,.0585,.066,0,.021],[.046,.064,.0745,0,.0155],[.052,.062,.071,0,.0145]].map(r=>[r[0]*E,r[1]*E,r[2]*E,0,r[4]*E]),24),c);[-1,1].forEach(s=>{o.poe('cabelo',mecha([[s*.002,.0745,zf(0,.075)+.002],[s*.016,.0735,zf(.016,.074)+.002],[s*.034,.064,zf(.034,.064)+.001]],.0058,.7,7,6),c);o.poe('cabelo',mecha([[s*.0705,.05,.03],[s*.079,.085,.014],[s*.083,.13,.002]],.014,.5,7,6),c);});}
  const c=a.corCab,casca=(y0,m=1,z=0)=>anel([[.075,.082,.05,0,-.05],[.11,.0885,.076,0,-.03],[.15,.0925,.1,0,-.0145],[.185,.0905,.105,0,-.009],[.22,.079,.093,0,-.008],[.247,.053,.062,0,-.009],[.262,.02,.025,0,-.01],[.264,.002,.002,0,-.01]].filter(r=>r[0]>=y0).map(r=>[r[0]*E*.98,r[1]*m,r[2]*m,0,r[4]+z]),26);
  const cacho=(x,y,z,r)=>o.poe('cabelo',esf(r,10),c,x,y,z);
  const c2=new T3.Color(c).lerp(new T3.Color('#ffffff'),.07),c3=new T3.Color(c).lerp(new T3.Color('#000000'),.18),cc=i=>i%3===0?c2:i%3===1?c:c3,me=(p,r,i,ach)=>o.poe('cabelo',mecha(p,r,ach),cc(i));
  if(a.cab==='calvo')o.poe('cabelo',anel([[.05,.05,.03,0,-.062],[.08,.076,.046,0,-.052],[.12,.0885,.066,0,-.036],[.155,.088,.074,0,-.03],[.168,.07,.05,0,-.034]].map(r=>[r[0]*E,r[1],r[2],0,r[4]]),22),c);
  else if(a.cab==='raspado'){o.poe('cabelo',casca(.18,.97),c);o.poe('cabelo',anel([[.06,.06,.03,0,-.06],[.1,.082,.05,0,-.045],[.17,.088,.085,0,-.022]].map(r=>[r[0]*E,r[1],r[2],0,r[4]]),22),c);}
  else{o.poe('cabelo',casca(.18,1),c);o.poe('cabelo',anel([[.045,.05,.03,0,-.062],[.08,.075,.045,0,-.052],[.12,.0885,.066,0,-.036],[.17,.0925,.09,0,-.022]].map(r=>[r[0]*E,r[1],r[2],0,r[4]]),22),c);}
  if(a.cab==='cachos'||a.cab==='black'){const bl=a.cab==='black',N=bl?90:120;for(let i=0;i<N;i++){const y=1-i/N*(bl?1.35:1.75),q=Math.sqrt(Math.max(0,1-Math.min(1,y*y))),f=i*2.39996,x=Math.cos(f)*q,z=Math.sin(f)*q;
    if(z>.3&&y<.42)continue;if(z>-.05&&y<-.1&&Math.abs(x)<.72)continue;const L=bl?1.12:(y<0?1.16:1.03);cacho(x*.112*L,.156*E+y*(y<0?.14:.108),z*.112*L-.016,(bl?.031:.028)*(.85+.35*((i*7)%5)/5));}
   [-.066,-.034,0,.034,.066].forEach((x,i)=>cacho(x,(.203+.006*(i%2))*E,.086-Math.abs(x)*.5,.027));}
  /* risca de lado: mechas grandes descem pela testa e emolduram o rosto */
  const franja=(f,compr)=>{[[.09,.03,.176],[.084,.052,.187],[.068,.077,.2]].forEach(([x,z,y],i)=>me([[.022,.29,.012],[x*.75,.274,z*.92],[x*1.12,y+.012,z],[x*1.2,y-.05*f,z-.022]],.031,i));[[-.02,.103,.214],[-.052,.093,.2],[-.078,.066,.186],[-.09,.034,.172]].forEach(([x,z,y],i)=>me([[.03,.29,.012],[x*.55+.012,.283,z*.72],[x*1.08,y+.022,z*1.06],[x*1.2-.012,y-.045*f,z*.82]],.034,i+1));};
  if(a.cab==='longo'){franja(1.2);for(let i=0;i<15;i++){const u=i/14*2-1,A=u*1.95,x=Math.sin(A),z=-Math.cos(A);me([[x*.055,.27,z*.055-.012],[x*.104,.2,z*.1-.014],[x*.114,.08,z*.092-.016],[x*(.112+.012*(i%2)),-.05,z*.075-.02],[x*.1,-.13-.03*(i%3)/2,z*.06-.012]],.037,i,.62);}[-1,1].forEach(s=>me([[s*.07,.24,.05],[s*.102,.17,.052],[s*.108,.06,.045],[s*.098,-.05,.052],[s*.084,-.1,.066]],.025,s+1,.7));}
  if(a.cab==='curto'){franja(.5);for(let i=0;i<17;i++){const A=-2.05+i/16*4.1,x=Math.sin(A),z=-Math.cos(A);me([[x*.03,.285,z*.03-.01],[x*.092,.25,z*.09-.012],[x*.106,.16,z*.1-.014],[x*.092,.075+.012*(i%2)+.03*Math.abs(Math.sin(A)),z*.084-.012]],.031,i,.6);}}
  if(a.cab==='coque'){franja(.3);for(let i=0;i<13;i++){const A=-1.9+i/12*3.8,x=Math.sin(A),z=-Math.cos(A);me([[x*.088,.1,z*.07-.02],[x*.103,.17,z*.097-.014],[x*.07,.255,z*.066-.025],[0,.29,-.05]],.029,i,.5);}for(let i=0;i<12;i++){const A=i/12*6.283;me([[Math.sin(A)*.012,.375,-.055+Math.cos(A)*.012],[Math.sin(A+.4)*.05,.35,-.055+Math.cos(A+.4)*.05],[Math.sin(A+.9)*.052,.315,-.055+Math.cos(A+.9)*.052],[Math.sin(A+1.3)*.02,.29,-.055+Math.cos(A+1.3)*.02]],.02,i,.8);}o.poe('cabelo',esf(.048,14),c,0,.332,-.055);o.poe('metal',toro(.036,.007,20),COR.ouro,0,.291,-.053,0,1.45);}
 });
 [-1,1].forEach(s=>{const l=s<0?'E':'D';
  const b=junta('braco'+l,tronco,s*.163*O,.352,-.004,o=>o.poe('fosco',anel([[-.285,.041,.041],[-.2,.046,.046],[-.08,.05,.053],[-.01,.0515,.057],[.02,.046,.052],[.043,.03,.038],[.053,.004,.006]],16),a.casaco));
  junta('ante'+l,b,0,-.275,0,o=>{o.poe('fosco',anel([[-.205,.031,.031],[-.2,.0345,.0345],[-.1,.038,.039],[0,.042,.042],[.025,.03,.03],[.035,.004,.004]],16),a.casaco).poe('fosco',anel([[-.218,.027,.027],[-.2,.029,.029]],14),a.camisa);
   o.poe('pele',anel([[-.345,.006,.008,0,.012],[-.335,.014,.026,0,.012],[-.3,.0185,.036,0,.008],[-.26,.02,.037,0,.003],[-.225,.021,.025],[-.2,.022,.024]],14),a.pele);o.poe('pele',anel([[-.055,.005,.005],[-.045,.0105,.011],[-.01,.0125,.014],[.012,.008,.009]],10),a.pele,-s*.002,-.246,.032,0,-.35);});
  const c=junta('coxa'+l,quadril,s*.078*Q,-.03,0,o=>o.poe('fosco',anel([[-.43,.054,.056],[-.3,.064,.067],[-.12,.077,.084],[-.03,.081,.094],[.02,.072,.088],[.06,.04,.05],[.07,.005,.005]],18),a.calca));
  junta('perna'+l,c,0,-.42,0,o=>{o.poe('fosco',anel([[-.41,.047,.052,0,.004],[-.4,.049,.054],[-.24,.051,.058,0,-.006],[-.1,.054,.06,0,-.004],[0,.055,.057],[.03,.04,.04],[.045,.005,.005]],18),a.calca);
   o.poe('liso',anel([[-.482,.041,.108,0,.05],[-.474,.045,.114,0,.05],[-.452,.044,.108,0,.046],[-.43,.039,.08,0,.026],[-.41,.036,.047,0,0],[-.385,.034,.038,0,-.004]],20),a.sapato);});
 });
 let B2;[R,B2]=umaMalha(R,J);
 if(a.rodas){const o=new Obra();o.poe('fosco',caixa(.44,.07,.44,.03),'#22304f',0,.42,.0).poe('fosco',caixa(.42,.46,.06,.03),'#22304f',0,.68,-.23);[-1,1].forEach(s=>{o.poe('liso',toro(.29,.024,30),'#1c2233',s*.28,.31,-.05,Math.PI/2).poe('metal',toro(.25,.009,30),COR.ouro,s*.3,.31,-.05,Math.PI/2);for(let i=0;i<4;i++)o.poe('metal',caixa(.01,.56,.012,.004),'#c4cede',s*.28,.31,-.05,0,i*Math.PI/4);o.poe('metal',cil(.03,.03,.06,12),COR.ouro,s*.28,.31,-.05,0,0,Math.PI/2).poe('liso',cil(.075,.075,.035,16),'#1c2233',s*.2,.075,.42,0,0,Math.PI/2).poe('metal',caixa(.03,.03,.36,.01),COR.vinho,s*.25,.62,.0).poe('metal',caixa(.025,.34,.025,.01),COR.vinho,s*.2,.25,.4).poe('fosco',caixa(.15,.02,.2,.01),'#3c4b6e',s*.1,.1,.47);});R.add(o.fim());}B2.cabeca.scale.setScalar(1.32);R.scale.setScalar(a.alt);R.userData={J:B2,a,fase:0,v:0,t:Math.random()*9};
 return R;}
/* anda, respira e olha em volta. Quem está sentado mexe só o tronco */
function anima(p,dt,vel){const u=p.userData,J=u.J;if(u.senta){u.t+=dt;const r=Math.sin(u.t*1.7);J.quadril.position.y=u.senta;['E','D'].forEach((l,i)=>{const k=i?1:-1;J['coxa'+l].rotation.set(-1.5,k*.1,0);J['perna'+l].rotation.x=1.5;J['braco'+l].rotation.set(-.62+.03*Math.sin(u.t*(u.tecla?5:1.1)+i*2),0,k*.1);J['ante'+l].rotation.x=-1.0+(u.tecla?.05*Math.sin(u.t*9+i*2):.12*Math.sin(u.t*.8+i));});J.tronco.scale.set(1+.006*r,1,1+.014*r);J.cabeca.rotation.set(.06+.02*r,Math.sin(u.t*.45)*.3,0);return;}u.t+=dt;u.v+=(vel-u.v)*Math.min(1,dt*9);const m=Math.min(1,u.v/3.2);u.fase+=dt*(2.2+u.v*1.75)*(m>.02?1:0);const f=u.fase,s=Math.sin(f),c=Math.cos(f),r=Math.sin(u.t*1.9);
 ['E','D'].forEach((l,i)=>{const k=i?-1:1,a=s*k,b=c*k;J['coxa'+l].rotation.x=-a*.56*m;J['perna'+l].rotation.x=Math.max(0,b)*.95*m+.06*m;J['braco'+l].rotation.x=a*.5*m+.03;J['braco'+l].rotation.z=(i?1:-1)*(.09+.012*r);J['ante'+l].rotation.x=-(.16+.42*m);});
 J.quadril.position.y=.93+Math.abs(c)*.028*m-.014*m;J.quadril.rotation.y=s*.09*m;J.tronco.rotation.y=-s*.17*m;J.tronco.rotation.x=.05*m;J.tronco.scale.set(1+.006*r,1,1+.014*r);J.cabeca.rotation.y=s*.08*m+Math.sin(u.t*.5)*.16*(1-m);J.cabeca.rotation.x=-.03*m+.015*r;}
function materiaisGente(){MAT.pele=MAT.cabelo=MAT.casaco=MAT.fosco;MAT.gente=new T3.MeshStandardMaterial({vertexColors:true,roughness:.68,side:T3.DoubleSide,envMapIntensity:.5});}
