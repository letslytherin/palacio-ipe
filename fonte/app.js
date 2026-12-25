/* Salvar o jogo como aplicativo. Só o endereço publicado pode ser instalado; no arquivo baixado, o botão explica o caminho. */
let INST=null;const ehApp=()=>matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches||navigator.standalone===true,noSite=location.protocol==='https:'||/[?&]app\b/.test(location.search);
const FRUTA=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),ANDROID=/Android/.test(navigator.userAgent);
const botaoApp=()=>ehApp()?'':'<button type="button" class="chama app" data-app><b>Salvar o app neste aparelho</b><span>Fica com ícone, abre em tela cheia e funciona sem internet.</span></button>';
function mostraApp(){document.querySelectorAll('[data-app],#abapp').forEach(b=>b.hidden=ehApp());}
async function salvaApp(){
 if(INST){const p=INST;INST=null;p.prompt();const r=await p.userChoice;if(r.outcome!=='accepted')aviso('Tudo bem. Dá para salvar depois, por este mesmo botão.',4);return;}
 const passos=!noSite?['Abra o jogo pelo link: <b>letslytherin.github.io/palacio-ipe</b>.','Lá, toque de novo em <b>Salvar app</b>.']
  :FRUTA?['Toque no botão de compartilhar do navegador, o quadrado com uma seta para cima.','Escolha <b>Adicionar à Tela de Início</b>.','Confirme em <b>Adicionar</b>.']
  :ANDROID?['Toque nos três pontinhos do navegador, no alto da tela.','Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.','Confirme. O ícone do ipê aparece junto dos seus aplicativos.']
  :['No Chrome ou no Edge, procure o ícone de instalar no fim da barra de endereço.','Se ele não aparecer, abra o menu do navegador e procure <b>Instalar</b>.','Confirme.'];
 abreFolha(`<h2>${florSVG()}Salvar o app</h2><ol class="passos">${passos.map(p=>`<li>${p}</li>`).join('')}</ol><p class="sub">${!noSite?'Este é o arquivo baixado. Ele já abre sem internet, mas não vira aplicativo.':FRUTA?'No iPhone e no iPad, o app pode começar com o progresso vazio. Antes, guarde uma cópia em Ajustes, Salvar em arquivo. Depois, carregue a cópia no app.':'O seu progresso continua, se você salvar pelo mesmo navegador em que já joga.'}</p>`);}
document.addEventListener('click',e=>{if(e.target.closest('[data-app],#abapp'))salvaApp();});
if(noSite&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST=e;});
addEventListener('appinstalled',()=>{INST=null;document.querySelectorAll('[data-app],#abapp').forEach(b=>b.hidden=true);aviso('App salvo. Procure o ícone do ipê no aparelho.',5);});
mostraApp();
