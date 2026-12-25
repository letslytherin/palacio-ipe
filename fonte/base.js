/* Peças de montar: formas arredondadas, cores e o símbolo do ipê. */
const T3=THREE,V3=T3.Vector3;
const COR={vinho:'#1d4aa8',vinhoE:'#0f2557',ouro:'#f7c81e',salvia:'#8fae98',creme:'#ffffff',areia:'#ead9bf',madeira:'#8a5232',madeiraE:'#5b3423',carvao:'#2b2329'};
const lin=c=>new T3.Color(c).convertSRGBToLinear();
/* a flor do ipê: 5 pétalas. A mesma curva desenha a fachada, as placas e os menus */
const flor=(R=1,n=90)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2-Math.PI/2,k=Math.abs(Math.cos((a+Math.PI/2)*2.5)),r=R*(.4+.6*Math.pow(k,.55)-.1*Math.pow(k,14));return[Math.cos(a)*r,Math.sin(a)*r];});
const florSVG=(c='#f7c81e',m='#1d4aa8')=>`<svg viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true"><path fill="${c}" d="M${flor().map(p=>p.map(v=>v.toFixed(3)).join(' ')).join('L')}Z"/><circle r=".24" fill="${m}"/><circle r=".11" fill="${c}"/></svg>`;
function florCanvas(x,cx,cy,R,c,m){x.fillStyle=c;x.beginPath();flor(R).forEach((p,i)=>x[i?'lineTo':'moveTo'](cx+p[0],cy+p[1]));x.fill();x.fillStyle=m;x.beginPath();x.arc(cx,cy,R*.24,0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(cx,cy,R*.11,0,7);x.fill();}
/* caixa de cantos arredondados, com faces planas de verdade */
const memo={};
function caixa(w,h,d,r=.04,k=1){r=Math.min(r,w/2.01,h/2.01,d/2.01);const id=[w,h,d,r,k].map(v=>+(+v).toFixed(3)).join();if(memo[id])return memo[id];
 const s=2*k+1,g=new T3.BoxGeometry(2,2,2,s,s,s),p=g.attributes.position,n=g.attributes.normal,b=[w/2-r,h/2-r,d/2-r],v=new V3(),a=[0,0,0];
 for(let i=0;i<p.count;i++){for(let j=0;j<3;j++){const q=p.array[i*3+j],e=Math.round((1-Math.abs(q))/(2/s));a[j]=Math.sign(q)*Math.max(0,1-e/k);v.setComponent(j,a[j]);}
  v.normalize();for(let j=0;j<3;j++){p.array[i*3+j]=Math.sign(p.array[i*3+j])*b[j]+v.getComponent(j)*r;n.array[i*3+j]=v.getComponent(j);}}
 return memo[id]=g;}
/* corpo macio: anéis empilhados [y, raioX, raioZ, desvioX, desvioZ]. arco abre uma fenda na frente */
function anel(rs,seg=18,arco=0){seg=Math.max(6,Math.round(seg*QL));const P=[],I=[],m=rs.length,n=arco?seg+1:seg;
 rs.forEach(([y,rx,rz,cx=0,cz=0])=>{for(let i=0;i<n;i++){const a=arco?Math.PI/2+arco+(Math.PI*2-2*arco)*i/seg:Math.PI*2*i/seg;P.push(cx+Math.cos(a)*rx,y,cz+Math.sin(a)*rz);}});
 for(let j=0;j<m-1;j++)for(let i=0;i<(arco?seg:n);i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;I.push(a,c,b,b,c,d);}
 const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;}
/* QL baixa o número de lados nas pessoas ao fundo */
let QL=1;const cil=(r1,r2,h,s=24,aberto=false)=>new T3.CylinderGeometry(r1,r2,h,s,1,aberto),esf=(r,s=16)=>new T3.SphereGeometry(r,Math.max(6,Math.round(s*QL)),Math.max(4,Math.round(s*.7*QL))),toro=(R,r,s=36,a=Math.PI*2)=>new T3.TorusGeometry(R,r,10,s,a),giro=(pts,s=32)=>new T3.LatheGeometry(pts.map(p=>new T3.Vector2(p[0],p[1])),s);
function relevo(pts,h,b=.03){const s=new T3.Shape(pts.map(p=>new T3.Vector2(p[0],-p[1])));return new T3.ExtrudeGeometry(s,{depth:h,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8});}

const MAT={};
function materiais(){
 MAT.fosco=new T3.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,envMapIntensity:.42});
 MAT.liso=new T3.MeshStandardMaterial({vertexColors:true,roughness:.28,metalness:.05,envMapIntensity:.55});
 MAT.metal=new T3.MeshStandardMaterial({vertexColors:true,roughness:.34,metalness:.5,envMapIntensity:.62});
 MAT.luz=new T3.MeshBasicMaterial({vertexColors:true,toneMapped:false});
 MAT.vidro=new T3.MeshStandardMaterial({vertexColors:true,roughness:.08,metalness:.1,transparent:true,opacity:.32,envMapIntensity:1.4,depthWrite:false});
}
/* Obra: junta muitas peças em poucas malhas, para o jogo ficar leve */
class Obra{
 constructor(){this.b={};this.col=[];}
 poe(tipo,g,cor,x=0,y=0,z=0,ry=0,rx=0,rz=0,sx=1,sy=sx,sz=sx){const m=new T3.Matrix4().compose(new V3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(rx,ry,rz,'YXZ')),new V3(sx,sy,sz));(this.b[tipo]=this.b[tipo]||[]).push([g,lin(cor),m]);return this;}
 bloco(w,h,d,cor,x,y,z,o={}){this.poe(o.t||'fosco',caixa(w,h,d,o.r==null?.04:o.r,o.k||1),cor,x,y+h/2,z,o.ry||0);if(o.so)this.solido(x,z,w,d,o.ry||0);return this;}
 cilindro(r,h,cor,x,y,z,o={}){this.poe(o.t||'fosco',cil(o.r2==null?r:o.r2,r,h,o.s||28),cor,x,y+h/2,z,o.ry||0);if(o.so)this.solido(x,z,r*2,r*2);return this;}
 solido(x,z,w,d,ry=0){const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry)),W=(w*c+d*s)/2,D=(w*s+d*c)/2;this.col.push([x-W,z-D,x+W,z+D]);return this;}
 fim(sombra=true){const G=new T3.Group();for(const t in this.b){let n=0,ni=0;this.b[t].forEach(([g])=>{n+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;});
   const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Uint32Array(ni);let o=0,oi=0;const v=new V3(),nm=new T3.Matrix3();
   for(const [g,c,m] of this.b[t]){const p=g.attributes.position,q=g.attributes.normal;nm.getNormalMatrix(m);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m).toArray(P,(o+i)*3);v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize().toArray(N,(o+i)*3);C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b;}
    if(g.index)for(let i=0;i<g.index.count;i++)I[oi++]=g.index.array[i]+o;else for(let i=0;i<p.count;i++)I[oi++]=o+i;o+=p.count;}
   const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('normal',new T3.BufferAttribute(N,3));g.setAttribute('color',new T3.BufferAttribute(C,3));g.setIndex(new T3.BufferAttribute(I,1));
   const M=new T3.Mesh(g,MAT[t]);M.castShadow=sombra&&t!=='luz'&&t!=='vidro';M.receiveShadow=t!=='luz';G.add(M);}
  return G;}
}
/* desenho em tela para pisos, placas e quadros */
function tela(w,h,f,rep){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(...rep);}return t;}
function painel(w,h,tex,o={}){const m=new T3.Mesh(new T3.PlaneGeometry(w,h),o.luz?new T3.MeshBasicMaterial({map:tex,toneMapped:false,transparent:!!o.alfa}):new T3.MeshStandardMaterial({map:tex,roughness:o.r==null?.6:o.r,envMapIntensity:.5,transparent:!!o.alfa}));return m;}
const LETRA="'Saira Semi Condensed','Futura','Century Gothic','Avenir Next','Josefin Sans',Roboto,'Segoe UI',sans-serif";
function texto(x,t,cx,cy,tam,cor,max,peso=700,esp=0){x.fillStyle=cor;x.textAlign='center';x.textBaseline='middle';if('letterSpacing' in x)x.letterSpacing=esp+'px';do{x.font=`${peso} ${tam}px ${LETRA}`;tam-=2;}while(x.measureText(t).width>max&&tam>10);x.fillText(t,cx+esp/2,cy);}
function limpa(o){o.traverse(m=>{if(m.isMesh||m.isPoints){m.geometry.dispose();if(m.skeleton)m.skeleton.dispose();if(!Object.values(MAT).includes(m.material)){if(m.material.map)m.material.map.dispose();m.material.dispose();}}});}
