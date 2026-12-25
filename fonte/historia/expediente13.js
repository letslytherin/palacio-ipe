/* Os quatro Casos do Palácio: histórias inéditas, uma para cada sala. Acontecem no meio do ano e não mudam o final.
   Posições: w(x) usa o lugar exato do prédio; sem w, vale a medida antiga, que o palco traduz. */
(function(){
const w=x=>x+1000,CDC='https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));

/* ================= Caso 1: Sala das Máquinas ================= */
EXPEDIENTES[13]={n:13,caso:1,nome:'A pasta que sumiu',questoes:['e13q1','e13q2','e13q5','e13q3','e13q8','e13q7','e13q6','e13q4'],
resumo:'Sala das Máquinas. A diretora da escola perdeu as notas de 214 alunos, e o conselho começa às cinco. Cai: Windows, arquivos, Word, Excel, internet, segurança, inglês e sistemas de equações.',
redacao:{tema:'Os dados da escola: quem cuida da memória digital de uma comunidade?',apoio:['Notas, fotos e documentos hoje moram em aparelhos que quebram.','Guardar cópia é tarefa de uma pessoa ou da instituição?','Proponha uma medida simples e diga quem faria.']},
mudou:m=>[{calei:'Zuleide não soube que você viu a carta. Você soube guardar.',falei:'Zuleide agradeceu a franqueza. Depois, passou a fechar as janelas antes de emprestar o notebook.',perguntei:'Zuleide voltou na sexta, só para tomar café. Falou da escola por uma hora.'}[m.carta]].filter(Boolean),
fontes:[{caso:'As dicas de segurança',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},{caso:'A escola e a diretora',rot:'comum',txt:'Situação inventada. Os recursos do Windows, do Word e do Excel existem.'}],
cenas:[
async j=>{
 await j.lugar('agencia','tarde','13:10',{seco:true});equipe(j);fila(j,'cl1');j.painel('021','Mesa 1');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('zuleide',2.6,8.25,180,{senta:1});
 await j.titulo('Caso 1','A pasta que sumiu','Sala das Máquinas. Uma terça de maio');
 await j.narra('Uma mulher põe um notebook na sua mesa com o cuidado de quem entrega um bebê.');
 await j.fala('zuleide','Zuleide, da escola. Eu sei que isto é um banco. Mas a assistência fechou para o almoço, e o conselho de classe é às cinco.');
 await j.fala('zuleide','As notas de 214 alunos estavam numa pasta. Agora não estão. Eu não apaguei. Eu só arrastei uma coisa e o telefone tocou.');
 await j.humana('zuleide','A escola tem conta aqui, mas arrumar notebook não é serviço do banco. Há um cliente na fila. Ela segura a alça da bolsa com as duas mãos.','O que você faz?',[
  {t:'Chamar Naíra e levar Zuleide para a Sala das Máquinas.',m:'sala',d:'Levei Zuleide à Sala das Máquinas, com Naíra.',ef:{conf:5,rst:-2},faz:async()=>{await j.narra('Naíra já vem andando. Ela ouviu a palavra “notebook” de longe.');}},
  {t:'Atender primeiro o cliente da fila e voltar logo em seguida.',m:'fila',d:'Atendi a fila antes de ajudar Zuleide.',ef:{rst:3,ener:-3},faz:async()=>{await j.narra('São doze minutos. Zuleide passa os doze olhando para a tela apagada.');}},
  {t:'Avisar que não é serviço do banco, mas que você ajuda mesmo assim, só olhando.',m:'limite',d:'Avisei Zuleide do limite e ajudei sem mexer no notebook dela.',ef:{cfm:4,conf:2},faz:async()=>{await j.fala('zuleide','Combinado. A mão é minha. O olho é seu.');}}],'ajuda');
},
async j=>{
 await j.lugar('agencia','tarde','13:40',{seco:true});equipe(j);j.painel('021','Máquinas');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('zuleide',w(-10),-3.7,80);j.poe('naira',w(-9.3),-5,0);
 await j.titulo('13:40','Um passo para trás','Atendimento principal');
 await j.fala('naira','O que a senhora fez por último? Antes do telefone.');
 await j.fala('zuleide','Peguei a pasta. Soltei. Tocou. Não mexi em mais nada.');
 await j.q('e13q1',{ok:async()=>{await j.narra('Zuleide aperta as duas teclas. A pasta “Notas” volta para o lugar, inteira, como quem só tinha ido ali.');await j.fala('zuleide','Era isso? Eu quase chorei no ônibus por causa de duas teclas?');},x:async()=>{await j.fala('naira','Calma, não aperte. Esse faz outra coisa. A senhora quer voltar um passo.');await j.narra('Naíra mostra as teclas certas. A pasta reaparece.');}},{marca:'desfaz'});
 j.pista('A pasta Notas','Tinha sido arrastada para dentro de outra pasta. Voltou inteira.');
 await j.explora('Olhe o resto do notebook com elas',[
  {id:'cem',npc:'cema',rot:'Cema',faz:async()=>{
   await j.fala('cema','Já que ele está aqui: este anexo na caixa da escola. Alguém clicou?');
   await j.q('e13q2',{ok:async()=>{await j.fala('zuleide','Ninguém clicou. Eu achei estranho um boletim me mandar boletim.');await j.fala('cema','Contrate essa mulher.');},x:async()=>{await j.fala('cema','Leia de trás para a frente. O último pedaço é o que manda.');}},{marca:'anexo'});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','O texto do projeto da escola está falando grego. O que é um “plsérie”?');
   await j.fala('zuleide','Fui trocar “ano” por “série”. O computador obedeceu demais.');
   await j.q('e13q5',{ok:async()=>{await j.fala('zuleide','Obedecer sem pensar. Tenho alunos assim.');},x:async()=>{await j.fala('naira','Ia continuar estragando o “plano”. O problema é o pedaço dentro da palavra.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','14:50',{seco:true});equipe(j);j.painel('021','Máquinas');
 j.poe('eu',w(-8.4),-10,-90);j.poe('zuleide',w(-9.7),-10.1,90);j.poe('naira',w(-9.1),-8.9,150);
 await j.titulo('14:50','Quem passou','A planilha abriu');
 await j.fala('zuleide','O sistema antigo colocava em recuperação quem tirava sete. Sete é a média! Eu refiz a fórmula, mas agora não confio em mim.');
 await j.q('e13q3',{ok:async()=>{await j.fala('zuleide','Então o João passou. Ele vai achar que foi milagre. Vou deixar.');},x:async()=>{await j.fala('naira','Olhe o sinal de igual ali, quietinho, depois do maior. Ele salvou o João.');}},{marca:'joao'});
 await j.fala('zuleide','E a secretaria quer saber quantos notebooks compramos. A nota fiscal só diz o total. Que raiva de nota fiscal.');
 await j.q('e13q8',{ok:async()=>{await j.fala('zuleide','Doze. Bate com o armário. Um deles é este, aliás.');},x:async()=>{await j.fala('zuleide','Não bate com o armário. Eu contei as portas. Faça de conta que são todos tablets.');}});
},
async j=>{
 await j.lugar('agencia','tarde','15:30',{seco:true});equipe(j);j.painel('021','Máquinas');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('naira',w(-9.9),-3.8,90);j.poe('zuleide',8.4,2.7,90,{senta:1});
 await j.titulo('15:30','Arquivos recentes','Zuleide foi tomar um café');
 await j.fala('naira','Ela pediu para eu abrir a planilha de novo, na lista de recentes. E aí apareceu isto.');
 await j.narra('Acima da planilha há um texto aberto: “Carta de demissão”. A data é de hoje. Só tem uma linha: “Depois de 22 anos, peço”. O resto está em branco.');
 j.pista('A carta','Zuleide começou uma carta de demissão hoje. Parou na primeira linha.');
 await j.fala('naira','Eu não queria ter lido. Mas eu li. E agora?');
 await j.humana('naira','Zuleide volta em dois minutos. A carta não tem nada a ver com o que ela pediu. Também não parece uma carta de quem quer ir embora.','O que você faz?',[
  {t:'Fechar o texto sem salvar nada e não contar que viram.',m:'calei',d:'Fechei a carta de Zuleide e não contei que vi.',ef:{cfm:3},faz:async()=>{await j.fala('naira','Tá. Eu não vi. Vou não ter visto com muita força.');}},
  {t:'Dizer a ela, com cuidado, que a carta apareceu na tela.',m:'falei',d:'Contei a Zuleide que a carta apareceu na tela.',ef:{conf:4,ener:-3},faz:async()=>{await j.anda('zuleide',w(-9.4),-5);await j.fala('zuleide','Ah. Essa.');await j.narra('Ela fecha a tampa até a metade.');await j.fala('zuleide','Escrevo uma por ano. Sempre em maio. Nunca passei da primeira linha.');}},
  {t:'Não falar da carta, mas perguntar como ela está.',m:'perguntei',d:'Perguntei a Zuleide como ela estava, sem falar da carta.',ef:{conf:5,ener:-3},faz:async()=>{await j.anda('zuleide',w(-9.4),-5);await j.fala('zuleide','Cansada. Você é a primeira pessoa que pergunta e espera a resposta.');}}],'carta');
},
async j=>{
 const c=j.m('carta');
 await j.lugar('agencia','tarde','16:10',{seco:true});equipe(j);j.painel('021','Máquinas');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('zuleide',w(-10),-3.7,80);j.poe('naira',w(-9.3),-5,0);
 await j.titulo('16:10','Para não sumir de novo','Faltam cinquenta minutos');
 await j.explora('Prepare o notebook para o conselho',[
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Tem um aviso da nuvem em inglês. A foto da formatura está na lixeira deles desde o dia cinco.');
   await j.q('e13q7',{ok:async()=>{await j.narra('A foto volta. São 31 alunos jogando o chapéu para cima, e uma diretora olhando para onde os chapéus vão cair.');},x:async()=>{await j.fala('naira','O texto põe um prazo. Se passar, tchau, formatura.');}});}},
  {id:'zul',npc:'zuleide',rot:'Zuleide',faz:async()=>{
   await j.fala('zuleide','E o site da secretaria me chama pelo nome. Eu nunca disse o meu nome a ele. Hoje, pelo menos.');
   await j.q('e13q6',{ok:async()=>{await j.fala('zuleide','Biscoito que lembra. Vou contar isso à merendeira.');},x:async()=>{await j.fala('naira','É um arquivinho que o próprio site deixa aqui. Tem nome de comida.');}});}},
  ...j.livres()]);
 await j.fala('cema','Última pergunta. Se este notebook cair no rio na volta, o que sobra?');
 await j.q('e13q4',{ok:async()=>{await j.fala('cema','Isso. Cópia no mesmo lugar é só um eco.');},x:async()=>{await j.fala('cema','Essa cópia também cai no rio.');}},{marca:'copia'});
 await j.narra('Zuleide sai com o notebook em um braço e um disco externo no outro. Cada um vai dormir em uma casa.');
 await j.fala('zuleide',c==='calei'?'Obrigada por tudo. E por não perguntarem nada.':'Este ano, a carta vai ficar na primeira linha de novo.');
 j.fim('O conselho começou às cinco. As 214 notas estavam lá. O João passou.');
}]};

/* ================= Caso 2: Salão do Atendimento ================= */
EXPEDIENTES[14]={n:14,caso:2,nome:'O cartão que ninguém pediu',questoes:['e14q1','e14q7','e14q4','e14q2','e14q6','e14q5','e14q8','e14q3'],
resumo:'Salão do Atendimento. Um sanfoneiro recebe um cartão que nunca pediu, e ele não é o único. Cai: Código do Consumidor, atendimento, técnicas de vendas, marketing, sentido do texto e inglês.',
redacao:{tema:'Vender e respeitar: até onde vai a insistência de uma empresa?',apoio:['A lei proíbe mandar produto sem pedido.','Meta de venda pode pressionar quem atende.','Mostre um limite claro e quem deve fiscalizar.']},
mudou:m=>[{todos:'Oitenta e três clientes cancelaram o cartão. Quarenta mandaram um abraço.',pede:'Só quem reclamou foi resolvido. Três semanas depois, ainda chega gente com o cartão na mão.',escrito:'A campanha parou para revisão. A resposta da regional tem quatro linhas e nenhum pedido de desculpas.'}[m.campanha],m.cartao==='ok'?'Tonho cortou o cartão ao meio e usou metade como palheta.':''].filter(Boolean),
fontes:[{caso:'O cartão, o folheto e a cobrança',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 37, 39 e 42.',link:CDC},{caso:'Tonho e a campanha',rot:'comum',txt:'Situação inventada. Nenhum banco real é retratado.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:05',{seco:true});equipe(j);fila(j,'cl2','cl3');j.painel('---','aguarde');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('tonho',11,16.6,180);
 await j.titulo('Caso 2','O cartão que ninguém pediu','Salão do Atendimento. Véspera de São João');
 await j.narra('Uma sanfona entra antes do dono.');
 j.chama('008','Mesa 1');await j.anda('tonho',2.6,9.2);j.poe('tonho',2.6,8.25,180,{senta:1});
 await j.fala('tonho','Tonho. Toco amanhã na praça. Mas hoje eu vim devolver isto, que apareceu lá em casa.');
 await j.narra('Ele põe na mesa um cartão de crédito, ainda colado na carta. E uma conta de R$ 39,90.');
 await j.fala('tonho','Eu não pedi. Minha mãe não pediu. Perguntei até à sanfona.');
 await j.q('e14q1',{ok:async()=>{await j.fala('tonho','Então eu não devo os trinta e nove e noventa? Olhe, eu ia pagar. Eu ia pagar de medo.');},x:async()=>{await j.fala('tonho','Mas eu não pedi. Isso não conta?');}},{marca:'cartao'});
 j.pista('O cartão de Tonho','Chegou sem pedido, com cobrança de R$ 39,90.');
},
async j=>{
 await j.lugar('agencia','manha','10:40',{seco:true});equipe(j);fila(j,'cl3');j.painel('008','Mesa 1');
 j.poe('eu',4.2,9.2,120);j.poe('tonho',5.6,9.8,-60);j.poe('teodora',5.2,8.7,-20);
 await j.titulo('10:40','Por escrito','Teodora pediu para ler');
 await j.fala('tonho','Escrevi a reclamação em casa. Botei educação, que minha mãe mandou.');
 await j.q('e14q7',{ok:async()=>{await j.fala('teodora','A sua mãe pediu educação, e você entregou ironia fina. As duas couberam.');},x:async()=>{await j.fala('teodora','Leia de novo, com a cara de quem recebeu uma conta que não é sua.');}});
 await j.narra('O cancelamento só pode ser feito pelo setor de cartões. Tonho já falou com o porteiro, com o telefone e com você.');
 await j.q('e14q4',{ok:async()=>{await j.narra('Você conta tudo à colega, na frente dele. Tonho só precisa dizer “é isso”. Ele diz com gosto.');},x:async()=>{await j.fala('tonho','De novo desde o começo? Da próxima vez, eu conto cantando.');}},{marca:'passou'});
},
async j=>{
 await j.lugar('agencia','manha','11:30',{seco:true});equipe(j);fila(j,'cl1','cl2','cl3');j.painel('011','Mesa 3');
 j.poe('eu',w(8.6),-5.2,90);j.poe('cema',w(10),-5.1,-90);
 await j.titulo('11:30','Mais três','A fila veio com cartas iguais');
 await j.narra('Um cliente mostra a mesma carta. Depois outro. Depois uma senhora com duas: uma para ela, outra para o marido, que morreu em 2019.');
 await j.fala('cema','É a campanha de junho. Veio pronta da regional. Junto com este folheto. Leia com calma, se puder.');
 await j.q('e14q2',{ok:async()=>{await j.fala('cema','Medo eu conheço. Trabalho com ele. Não se põe isso em folheto.');},x:async()=>{await j.fala('cema','Procure a mentira. Não tem. O problema é outro, e está na palavra “fome”.');}},{marca:'folheto'});
 j.pista('A campanha de junho','Cartões enviados sem pedido e um folheto que usa medo para vender seguro.');
 await j.explora('Descubra mais sobre a campanha',[
  {id:'teo',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Tem até sorteio de chapéu de palha. Eu estudei isso ontem e já esqueci o nome.');
   await j.q('e14q6',{ok:async()=>{await j.fala('naira','Isso! Brinde com hora para acabar.');},x:async()=>{await j.fala('naira','Hum, não. É aquele do empurrãozinho, com prazo.');}});}},
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','Eu também ofereço coisa a mais. Ofereci um seguro da sanfona ao Tonho. Mas eu perguntei antes. Qual é o nome do que eu fiz?');
   await j.q('e14q5',{ok:async()=>{await j.fala('rubens','Cruzada. Com porta de saída. Ele disse que vai pensar, e eu acreditei.');},x:async()=>{await j.fala('rubens','Ele podia dizer não. E disse “vou pensar”, que é quase um não com chapéu.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','14:00',{seco:true});equipe(j);j.painel('024','Mesa 2');
 j.poe('dalva',3.4,.95,0,{senta:1});j.poe('eu',3.4,3,180);
 await j.titulo('14:00','Duzentos e doze','Sala dos Juros, mesa de Dalva');
 await j.fala('dalva','Mandaram 212 cartões para a nossa cidade. Três deles para gente que já morreu. E a regional já somou os 212 na nossa meta.');
 await j.narra('No quadro da parede, a seta de junho está verde pela primeira vez no ano.');
 await j.humana('dalva','Se você avisar todo mundo, a seta cai. Se esperar quem reclama, talvez ninguém repare. Dalva não diz o que prefere. Ela só empurra a lista para o seu lado da mesa.','O que você faz?',[
  {t:'Ligar para os 212 e oferecer o cancelamento sem custo.',m:'todos',d:'Liguei para os 212 clientes e ofereci o cancelamento.',ef:{conf:7,rst:-6,ener:-10},faz:async()=>{await j.narra('Você e Naíra dividem a lista. Na centésima ligação, ela já fala “São João” no lugar de “bom dia”.');}},
  {t:'Resolver na hora o caso de quem vier reclamar.',m:'pede',d:'Resolvi só os casos de quem veio reclamar do cartão.',ef:{rst:4,conf:-4},faz:async()=>{await j.fala('dalva','Está bem.');await j.narra('Ela guarda a lista na gaveta. A gaveta faz mais barulho do que devia.');}},
  {t:'Escrever à regional, pedir a suspensão da campanha e assinar.',m:'escrito',d:'Escrevi à regional e pedi a suspensão da campanha.',ef:{cfm:7,rst:-3,ener:-4},faz:async()=>{await j.fala('dalva','Assine embaixo do meu nome. Assim o meu apanha primeiro.');}}],'campanha');
},
async j=>{
 await j.lugar('agencia','tarde','15:20',{seco:true});equipe(j);fila(j,'cl2');j.painel('029','Mesa 3');
 j.poe('eu',w(12.6),-9.2,180);j.poe('naira',9.4,6.35,0,{senta:1});j.poe('teodora',9.4,8.25,180,{senta:1});
 await j.titulo('15:20','Nove botões','Naíra atende o telefone geral');
 await j.fala('naira','Fui ver se era só com a gente. Achei este comentário de um turista. Olha que bonito e triste.');
 await j.q('e14q8',{ok:async()=>{await j.fala('teodora','Dez minutos por uma pessoa. Eu esperei quinze por você, e não me arrependo.');},x:async()=>{await j.fala('teodora','Veja o que vem antes do “than”. É dele que o moço gosta.');}});
 await j.fala('teodora','Agora uma coisa séria. O filho da minha vizinha atrasou uma parcela. Ligaram para o patrão dele.');
 await j.q('e14q3',{ok:async()=>{await j.fala('teodora','Vou levar o artigo escrito. Com letra grande.');await j.narra('Você anota também o caminho para reclamar: primeiro o atendimento, depois a ouvidoria.');},x:async()=>{await j.fala('teodora','A dívida é dele e do banco. O que o patrão tem com isso?');}},{marca:'cobranca'});
},
async j=>{
 const c=j.m('campanha');
 await j.lugar('agencia','fim','17:50',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('tonho',8.4,22.12,0,{senta:1});j.poe('rosa',12.6,20.6,-40);j.poe('dalva',14,22.12,0,{senta:1});
 await j.titulo('17:50','Ensaio geral','A praça já tem bandeirinhas');
 await j.explora('Tonho está afinando a sanfona',[
  {id:'ton',npc:'tonho',rot:'Tonho',faz:async()=>{
   await j.fala('tonho',c==='pede'?'Resolveram o meu. Mas a dona Cícera, do 14, recebeu um e já está pagando. Ela disse que não quer dar trabalho.':'A dona Cícera, do 14, já ia pagar o dela. Aí vocês mexeram nisso. Vou tocar uma para vocês. Escolha.');
   await j.narra(c==='pede'?'Ele toca baixo. Não é ensaio. É só para ter o que fazer com as mãos.':'Você não sabe o nome de nenhuma. Ele toca mesmo assim, e a praça anda mais devagar.');j.ef({ener:6});}},
  {id:'dal',npc:'dalva',rot:'Dalva',livre:1,faz:async()=>{await j.fala('dalva','Meu pai dizia que conta que ninguém pediu é visita que chega na hora do almoço. Só que a visita, às vezes, a gente gosta.');}}]);
 j.fim({todos:'A seta de junho ficou vermelha. As 212 ligações foram feitas.',pede:'A seta de junho continuou verde.',escrito:'A carta à regional saiu com dois nomes embaixo.'}[c]||'O caso de Tonho foi resolvido.');
}]};
})();
