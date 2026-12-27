mede();const inicio=()=>{let m=0;try{m=sessionStorage.getItem('palacioipe-menu');sessionStorage.removeItem('palacioipe-menu');}catch(e){}if(E.vistas._)entra();else abre();if(m)HISTORIA.abre();else if(modo==='andar')mostraNovidade();else{E.vistas.nov=NOVIDADE.id;guarda();}requestAnimationFrame(laco);};
/* espera a letra carregar, para as placas saírem certas */Promise.race([Promise.all([500,600,700].map(p=>document.fonts.load(`${p} 40px 'Saira Semi Condensed'`,'Aã'))),new Promise(r=>setTimeout(r,1500))]).then(inicio,inicio);
window.PAL={E:()=>E,S,cam,livre,vai,vaiSala,caminho,quadro,entra,abre,mapa,ajustes,personagem,carrega,tec,eu:()=>eu,mundo:()=>mundo,info:()=>R.info,corta,get modo(){return modo;}};
if(TESTE)window.PALR=()=>R.render(cena,cam);
