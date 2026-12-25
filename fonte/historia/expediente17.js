/* Casos do Palácio 5 (Salão do Atendimento) e 6 (Sala dos Juros). Mesmas regras dos Casos 1 a 4: w(x) usa o lugar exato do prédio. */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));

/* ================= Caso 5: Salão do Atendimento ================= */
EXPEDIENTES[17]={n:17,caso:5,nome:'A mão de Iara',questoes:['e17q2','e17q1','e17q6','e17q3','e17q4','e17q8','e17q7','e17q5'],
resumo:'Salão do Atendimento. Uma afinadora de pianos cega quer ler o contrato antes de assinar. Ninguém nunca tinha pedido isso. Cai: direitos da pessoa com deficiência, qualidade em serviços, pontuação, regra de três e inglês.',
redacao:{tema:'Acessibilidade: favor, custo ou direito?',apoio:['Rampa e piso tátil resolvem uma parte do problema.','Atitude também pode ser barreira.','Proponha uma ação e diga quem faria e como.']},
mudou:m=>[{ler:'O contrato foi lido em voz alta, inteiro. A linha do serviço extra saiu do modelo da agência.',arquivo:'Os contratos da agência agora têm versão para leitor de tela. Iara testou e mandou nove correções.',irmao:'Iara voltou na semana seguinte, sem o irmão, e pediu para ouvir tudo de novo.'}[m.leitura],{conto:'Iara soube da pergunta de Raul. Os dois passaram um domingo sem se falar e o outro na mesma mesa.',nego:'Raul não recebeu resposta. Iara nunca soube que ele perguntou.',pergunte:'Raul perguntou à irmã. Foi a primeira vez que ela contou quanto ganhava.'}[m.raul]].filter(Boolean),
fontes:[{caso:'Os direitos de Iara',rot:'oficial',txt:'Lei 13.146/2015 (Lei Brasileira de Inclusão), arts. 3º, 4º, 6º e 84.',link:PL+'_ato2015-2018/2015/lei/l13146.htm'},{caso:'Iara, Raul e o contrato',rot:'comum',txt:'Situação inventada. Nenhum banco real é retratado.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:10',{seco:true});equipe(j);fila(j,'cl2','cl3');j.painel('---','aguarde');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('iara',10.6,16.6,180);j.poe('raul',12,16.8,180);
 await j.titulo('Caso 5','A mão de Iara','Salão do Atendimento. Uma segunda de junho');
 await j.narra('Uma mulher para no meio do salão e inclina a cabeça. A sineta acabou de tocar.');
 await j.fala('iara','Essa sineta está um pouco baixa. Quase um lá. Alguém devia cuidar dela.');
 j.chama('005','Mesa 1');await j.anda('iara',2.6,9.2);await j.anda('raul',4.2,9.4);j.poe('iara',2.6,8.25,180,{senta:1});j.poe('raul',4,8.8,200);
 await j.fala('iara','Iara. Afino pianos. Vim abrir a conta do meu ateliê e contratar a maquininha.');
 await j.narra('Um colega passa com o formulário. Olha para o homem ao lado dela e pergunta: “Ela trouxe documento?”');
 await j.fala('iara','Ela trouxe. Ela também ouve.');
 await j.q('e17q2',{ok:async()=>{await j.narra('O colega fica vermelho e recomeça. Desta vez, diz “bom dia, dona Iara”.');await j.fala('iara','Bom dia. Viu? Não doeu.');},x:async()=>{await j.fala('cema','A porta está ótima. O piso está ótimo. O que faltou foi olhar para ela.');}},{marca:'colega'});
 j.pista('Iara','Afinadora de pianos. Quer abrir a conta do ateliê. Veio com o irmão, Raul, que dirige.');
},
async j=>{
 await j.lugar('agencia','manha','10:40',{seco:true});equipe(j);fila(j,'cl3');j.painel('005','Mesa 1');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('iara',2.6,8.25,180,{senta:1});j.poe('raul',4,8.8,200);
 await j.titulo('10:40','O modelo de 1998','A impressora faz o que mandam');
 await j.narra('O contrato sai com um campo a mais no fim: “assinatura do parente responsável”.');
 await j.fala('raul','Eu assino, sem problema. Sempre assinei. É mais rápido.');
 await j.fala('iara','Sempre assinou, sim. Por isso eu paguei quatro anos de um seguro de cachorro. Eu nunca tive cachorro.');
 await j.q('e17q1',{ok:async()=>{await j.narra('Você risca o campo e avisa Dalva. O modelo é mais velho do que Naíra.');await j.fala('iara','Então a caneta é minha. Onde ela está?');},x:async()=>{await j.fala('iara','Eu não enxergo. Decidir, eu decido muito bem.');await j.narra('Dalva ouve da mesa dela. Vem até a sua, risca o campo e assina o risco.');}},{marca:'assina'});
 await j.fala('iara','Só que eu não assino o que não li. São quantas páginas?');
 await j.narra('São catorze.');
 await j.humana('iara','Há duas pessoas na fila. O sistema ainda não gera o contrato para leitor de tela. Raul olha o relógio e oferece: “eu leio para ela no carro”.','O que você faz?',[
  {t:'Ler as catorze páginas em voz alta, com ela, agora.',m:'ler',d:'Li o contrato inteiro em voz alta para Iara.',ef:{conf:7,ener:-8,rst:-3},faz:async()=>{await j.narra('Naíra assume a sua fila sem ninguém pedir. Você bebe um copo de água e começa: “Cláusula primeira”.');}},
  {t:'Montar com Naíra um arquivo que o leitor de tela consiga ler.',m:'arquivo',d:'Montei com Naíra um contrato que o leitor de tela lê.',ef:{conf:5,cfm:4,ener:-5},faz:async()=>{await j.fala('naira','Dá trabalho uma vez. Depois serve para todo mundo. Me dê vinte minutos.');await j.fala('iara','Eu espero. Faz anos que eu espero esse arquivo.');}},
  {t:'Entregar o contrato a Raul, que lê para ela no carro.',m:'irmao',d:'Entreguei o contrato a Raul, para ele ler para Iara.',ef:{rst:4,conf:-5},faz:async()=>{await j.narra('Eles voltam em seis minutos. Catorze páginas não cabem em seis minutos.');await j.fala('iara','Ele leu o que achou importante. É o jeito dele de gostar de mim.');}}],'leitura');
},
async j=>{
 const l=j.m('leitura');
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);j.painel('005','Mesa 1');
 j.poe('eu',w(8.6),-5.2,90);j.poe('iara',w(10),-5.1,-90);j.poe('dalva',w(9.4),-3.9,180);j.poe('teodora',14.6,11.65,180,{senta:1});
 await j.titulo('11:20','Página onze','Uma linha que ninguém tinha lido');
 if(l==='irmao')await j.narra('Iara pede para ouvir só a página onze. “Raul tropeçou nela”, diz. Você lê.');
 else await j.narra(l==='ler'?'Na página onze, a sua voz para antes de você.':'Na página onze, a voz do celular lê a mesma linha para todos, sem vergonha nenhuma.');
 await j.narra('“Serviço de conveniência, R$ 14,90 por mês, incluído salvo manifestação contrária.”');
 await j.fala('iara','O que é conveniência?');
 await j.narra('Ninguém sabe. Dalva procura no sistema: 640 clientes assinaram essa página. Todos enxergam.');
 await j.fala('dalva','Eu assinei a minha também.');
 j.pista('A página onze','Um serviço de R$ 14,90 que ninguém pediu. A única cliente que percebeu não enxerga.');
 await j.explora('Conserte o que dá para consertar hoje',[
  {id:'dal',npc:'dalva',rot:'Dalva',faz:async()=>{
   await j.fala('dalva','Uma agência vizinha me disse que simplesmente não manda arquivo acessível. “Não temos como.” E ficou por isso mesmo.');
   await j.q('e17q3',{ok:async()=>{await j.fala('dalva','Vou mandar o artigo para eles. Em arquivo acessível.');},x:async()=>{await j.fala('dalva','Eles não fizeram nada. E a lei fala justamente de não fazer nada.');}},{marca:'recusa'});}},
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','O cartaz novo do braile está lindo. E diz uma mentira. São duas vírgulas.');
   await j.q('e17q6',{ok:async()=>{await j.narra('Ela tira da bolsa um corretivo e apaga as duas. O cartaz volta a dizer a verdade.');},x:async()=>{await j.fala('teodora','Com as vírgulas, eu também leio braile. E eu mal leio bula.');}});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','13:50',{seco:true});equipe(j);fila(j,'cl1');j.painel('013','Mesa 3');
 j.poe('eu',w(12.4),-8.2,180);j.poe('naira',9.4,6.35,0,{senta:1});j.poe('iara',9.4,8.25,180,{senta:1});
 await j.titulo('13:50','O programa que fala','Raul foi estacionar em outro lugar');
 await j.narra('O celular de Iara fala tão depressa que parece outra língua. Ela ri da sua cara, sem ver a sua cara.');
 await j.fala('iara','Eu ouço assim há dez anos. Na velocidade normal, durmo.');
 await j.q('e17q4',{ok:async()=>{await j.fala('iara','Isso. Meu irmão chama de “a moça do telefone”. Tem ciúme dela.');},x:async()=>{await j.fala('iara','Não, não. É o contrário disso. É ele que me deixa sozinha, no bom sentido.');}});
 await j.fala('iara','Um cliente meu quer as partituras em braile. Somos duas transcrevendo. Se a minha prima entrar, termina quando?');
 await j.q('e17q8',{ok:async()=>{await j.fala('iara','Um dia de trabalho, então. Vou dizer dois, porque a minha prima fala muito.');},x:async()=>{await j.fala('iara','Espere. Quanto é que uma pessoa faz em uma hora? Comece por aí.');}},{marca:'braile'});
 await j.fala('naira','Olhe, saiu uma avaliação da agência. É de uma pianista de fora, que veio no mês passado.');
 await j.q('e17q7',{ok:async()=>{await j.fala('iara','Eu conheço essa. Toca forte demais. Mas tem razão.');},x:async()=>{await j.fala('naira','“Whole” é inteiro. Alguém daqui leu tudo para ela. Foi seu Anselmo, aposto.');}});
},
async j=>{
 await j.lugar('agencia','tarde','15:10',{seco:true});equipe(j);j.painel('020','Mesa 1');
 j.poe('eu',w(.2),.2,20);j.poe('raul',w(1.2),1.5,-150);j.poe('iara',8.4,2.7,90,{senta:1});
 await j.titulo('15:10','Ao pé do ouvido','Raul espera a irmã se afastar');
 await j.fala('raul','Rapidinho. Quanto ela movimenta por mês? E quanto pegou na maquininha? É só para eu ficar tranquilo.');
 await j.narra('Ele não parece mal-intencionado. Parece alguém que carregou uma coisa por muito tempo e não sabe onde pôr.');
 await j.humana('raul','A conta é de Iara. Contar os valores a ele está fora de questão. Mas ainda há mais de um jeito de dizer isso.','O que você faz?',[
  {t:'Dizer que não pode informar e sugerir que ele pergunte a ela.',m:'pergunte',d:'Não dei a informação a Raul e sugeri que perguntasse à irmã.',ef:{cfm:5,conf:4},faz:async()=>{await j.fala('raul','Perguntar?');await j.narra('Ele diz a palavra como se fosse um caminho novo para a própria casa.');}},
  {t:'Dizer que não pode informar. E mais nada.',m:'nego',d:'Neguei a informação a Raul, sem comentar com Iara.',ef:{cfm:5},faz:async()=>{await j.narra('Ele balança a cabeça, pede desculpas e vai olhar os folhetos. Não lê nenhum.');}},
  {t:'Negar e avisar Iara de que ele perguntou.',m:'conto',d:'Neguei a informação a Raul e avisei Iara do pedido.',ef:{cfm:6,conf:1,ener:-3},faz:async()=>{await j.narra('Iara ouve até o fim e guarda o celular na bolsa.');await j.fala('iara','Obrigada. Ele faz isso na farmácia também.');}}],'raul');
},
async j=>{
 const l=j.m('leitura'),r=j.m('raul');
 await j.lugar('agencia','fim','17:10',{seco:true});equipe(j);j.painel('---','até amanhã');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('iara',2.6,8.25,180,{senta:1});j.poe('dalva',w(8.7),-8.6,-160);j.poe('raul',4.4,9.6,200);
 await j.titulo('17:10','A assinatura','Sem a página onze');
 await j.narra('Você põe a régua embaixo da linha. Iara encontra a borda com o polegar e assina. O nome sai grande e inclinado, como quem sobe uma ladeira.');
 await j.fala('dalva','Em trinta anos, é a primeira pessoa que lê isto antes. Que nome tem o que se fez hoje? Tem um nome nos manuais.');
 await j.q('e17q5',{ok:async()=>{await j.fala('dalva','Empatia. Em manual, a palavra fica tão seca. Aqui, até que não.');},x:async()=>{await j.fala('dalva','Não é o prédio, nem a promessa. É ter perguntado como ela preferia.');}});
 await j.fala('raul',r==='pergunte'?'Perguntei. Ela ganha mais do que eu. Muito mais do que eu.':'Eu levo você para casa.');
 await j.fala('iara',r==='pergunte'?'E paga a gasolina, a partir de hoje.':'Leva. Mas hoje quem escolhe o caminho sou eu.');
 await j.narra('Antes de sair, Iara sobe no estrado e dá meia volta em um parafuso da sineta. Bate uma vez. Todos param.');
 await j.fala('iara','Pronto. Agora é um lá.');
 j.fim({ler:'O contrato levou 58 minutos. A sineta, dez segundos.',arquivo:'O arquivo novo serve para qualquer cliente. A sineta também.',irmao:'O contrato foi assinado. Treze páginas ainda não foram ouvidas.'}[l]||'O contrato foi assinado por quem devia assinar.');
}]};

/* ================= Caso 6: Sala dos Juros ================= */
EXPEDIENTES[18]={n:18,caso:6,nome:'Quem pagou a conta de Marcos',questoes:['e18q1','e18q2','e18q3','e18q6','e18q8','e18q4','e18q5','e18q7'],
resumo:'Sala dos Juros. O mecânico vem pagar a última parcela da oficina e descobre que alguém já pagou. Cai: valor presente, juros simples e compostos, SAC, taxa nominal, sigilo, crase e inglês.',
redacao:{tema:'Gratidão e dívida: o que se deve a quem ajuda?',apoio:['Há ajudas que não querem recibo.','Receber também pode ser difícil.','Discuta o papel da solidariedade em uma cidade.']},
mudou:m=>[{calo:'Marcos nunca soube quem foi. Passou a consertar de graça um carro por mês, sem dizer por quê.',pergunto:'Lourdes autorizou. Marcos levou a caixa de biscoito de volta, cheia de parafusos separados por tamanho.',bilhete:'O bilhete sem assinatura está colado na parede da oficina. Marcos diz que conhece a letra. Não conhece.'}[m.segredo],m.reserva==='mostro'?'Lourdes também antecipou uma parcela da máquina de bordar, com desconto.':''].filter(Boolean),
fontes:[{caso:'Pagar antes, com desconto',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 52, § 2º.',link:PL+'leis/l8078compilado.htm'},{caso:'Pagar a dívida de outra pessoa',rot:'oficial',txt:'Código Civil, art. 304: um terceiro pode pagar em nome do devedor, a não ser que ele se oponha.',link:PL+'leis/2002/l10406compilada.htm'},{caso:'O segredo de quem pagou',rot:'oficial',txt:'Lei Complementar 105/2001, art. 1º.',link:PL+'leis/lcp/lcp105.htm'},{caso:'Lourdes e Marcos',rot:'comum',txt:'Situação inventada. As taxas são só para as contas e não indicam oferta real.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:05',{seco:true});equipe(j);j.painel('002','Juros');
 j.poe('eu',w(-8.1),-20.28,180,{alt:.57});j.poe('lourdes',w(-7.3),-20.28,180,{alt:.57});j.poe('rubens',w(-7.7),-22.1,0);j.poe('dalva',w(-9.7),-21,60);
 await j.titulo('Caso 6','Quem pagou a conta de Marcos','Sala dos Juros. Uma quarta de julho');
 await j.narra('Uma senhora põe na mesa uma caixa de biscoitos. Dentro há notas dobradas em quatro, presas por linha de costura.');
 await j.fala('lourdes','Lourdes, costureira. Quero pagar uma conta. Não é minha. E ele não pode saber.');
 await j.narra('É a última parcela do elevador da oficina de Marcos. Vence em dois meses: R$ 2.601,00. Ela trouxe exatamente isso.');
 await j.fala('rubens','Dá para pagar por outra pessoa, em nome dela. E, pagando antes, a conta muda. Você faz ou eu faço?');
 await j.q('e18q1',{ok:async()=>{await j.narra('Lourdes conta de novo e separa R$ 101,00. Olha para eles como se fossem de outra pessoa.');},x:async()=>{await j.fala('rubens','Faça a prova: ponha 2% em cima, duas vezes, e veja se chega em 2.601.');}},{marca:'presente'});
 await j.fala('lourdes','Mas isso é um favor de vocês? Não quero favor. Hoje quem faz favor sou eu.');
 await j.q('e18q2',{ok:async()=>{await j.fala('lourdes','Está na lei? Então eu aceito.');},x:async()=>{await j.fala('dalva','Não é bondade, dona Lourdes. É direito. O juro é do tempo que ainda não passou.');}});
 j.pista('A caixa de biscoitos','R$ 2.500,00 pagos hoje por Lourdes. Ela pediu segredo.');
},
async j=>{
 await j.lugar('agencia','manha','10:50',{seco:true});equipe(j);j.painel('002','Juros');
 j.poe('eu',w(-9),-14.9,-90);j.poe('lourdes',w(-10.4),-14.7,90);j.poe('teodora',w(-9.6),-13.4,170);
 await j.titulo('10:50','A própria dívida','Rubens abriu a ficha errada, ou a certa');
 await j.narra('Na tela, ao lado da conta de Marcos, aparece outra: a de Lourdes. Uma máquina de bordar, com nove parcelas pagas.');
 await j.q('e18q3',{ok:async()=>{await j.fala('lourdes','Sete mil e quinhentos. Eu sei. Eu durmo e acordo com esse número.');},x:async()=>{await j.fala('lourdes','Eu queria que fosse. Faltam quinze parcelas. Conte comigo.');}},{marca:'saldo'});
 await j.fala('lourdes','Antes que você pergunte: há dois anos, o ônibus quebrou na serra, de noite, na chuva. Eu levava o vestido de uma noiva. Ele parou a caminhonete e consertou o ônibus. Quarenta minutos na lama. Não cobrou nem o parafuso.');
 await j.humana('lourdes','O dinheiro da caixa pagaria uma parte da dívida dela. Lourdes sabe fazer contas. E já decidiu.','O que você diz?',[
  {t:'Mostrar que a dívida dela também tem desconto se for antecipada, e respeitar a escolha.',m:'mostro',d:'Mostrei a Lourdes a opção de antecipar a dívida dela e respeitei a escolha.',ef:{conf:5,cfm:2,ener:-2},faz:async()=>{await j.fala('lourdes','Então os cento e um reais ficam aqui, na minha. Os dois mil e quinhentos, não. Esses já têm dono.');}},
  {t:'Não comentar. O dinheiro é dela.',m:'respeito',d:'Fiz o pagamento que Lourdes pediu, sem comentar.',ef:{conf:3},faz:async()=>{await j.narra('Ela percebe que você não disse nada. Agradece com os olhos e fecha a caixa vazia.');}},
  {t:'Insistir para que ela pague primeiro a dívida dela.',m:'insisto',d:'Insisti para Lourdes pagar a própria dívida primeiro.',ef:{conf:-4,rst:2},faz:async()=>{await j.fala('lourdes','Eu costuro para noiva há quarenta anos. Sei a hora de não dar conselho.');await j.narra('Ela empurra o dinheiro para o seu lado. Você faz o pagamento.');}}],'reserva');
 await j.fala('lourdes','Escrevi um bilhete para ele. Depois não quis assinar. Dona Teodora, está certo?');
 await j.q('e18q6',{ok:async()=>{await j.fala('teodora','Com acento, a dívida fica mais bonita.');},x:async()=>{await j.fala('teodora','Troque “aquele” por “este”. Você diz “devo a este”. O “a” estava escondido.');}});
},
async j=>{
 await j.lugar('agencia','tarde','14:20',{seco:true});equipe(j);fila(j,'cl2');j.painel('017','Juros');
 j.poe('eu',w(-8.1),-20.28,180,{alt:.57});j.poe('marcos',w(-7.3),-20.28,180,{alt:.57});j.poe('anselmo',w(-9.6),-20.9,60);j.poe('rubens',w(-7.7),-22.1,0);
 await j.titulo('14:20','Já está paga','Marcos veio com as mãos limpas');
 await j.fala('marcos','Vim ver quanto fica a última do elevador, se eu pagar antes. Vendi a moto.');
 await j.narra('Rubens vira a tela para ele. Marcos lê a palavra “quitado” e procura o erro.');
 await j.fala('marcos','Quitado por quem? Eu não paguei.');
 j.pista('A moto','Marcos vendeu a moto para pagar uma parcela que já estava paga.');
 await j.fala('anselmo','Sente-se, rapaz. Dívida que some assusta mais do que a que aparece. Vamos conferir desde o começo.');
 await j.q('e18q8',{ok:async()=>{await j.fala('anselmo','Empatam uma vez só. Depois, uma vai a pé, e a outra pega a caminhonete.');},x:async()=>{await j.fala('anselmo','No primeiro mês ainda não há juro para cobrar juro. Pense nisso.');}});
 await j.fala('marcos','E este “24% ao ano, com capitalização mensal”? Eu assinei sem perguntar. Fiquei com vergonha.');
 await j.q('e18q4',{ok:async()=>{await j.fala('marcos','Dois por mês. Só isso? Eu passei três anos com vergonha de uma divisão?');},x:async()=>{await j.fala('rubens','A do ano, dividida pelos meses do ano. Quem capitaliza é o mês.');}},{marca:'nominal'});
 await j.narra('A conta está certa. Não há erro. Marcos olha em volta, para cada pessoa da sala, como quem procura uma cara culpada.');
},
async j=>{
 await j.lugar('agencia','tarde','14:50',{seco:true});equipe(j);j.painel('017','Juros');
 j.poe('eu',w(-9),-14.9,-90);j.poe('marcos',w(-10.4),-14.7,90);j.poe('cema',w(-9.6),-13.4,170);
 await j.titulo('14:50','O nome','Ele não vai embora sem saber');
 await j.fala('marcos','Foi a Lívia? Foi meu pai? Eu preciso saber. Não consigo dever a ninguém. Quer dizer: não consigo dever a “ninguém”.');
 await j.q('e18q5',{ok:async()=>{await j.fala('cema','A informação é de quem pagou. Sem a palavra dessa pessoa, a nossa boca fica fechada.');},x:async()=>{await j.fala('cema','A pergunta é dele, mas o segredo é de outra pessoa. É ela quem abre.');}},{marca:'sigilo'});
 await j.humana('marcos','No bolso, você tem o telefone de Lourdes. Na gaveta, o bilhete sem assinatura, que ela deixou “para vocês decidirem”.','O que você faz?',[
  {t:'Dizer que não pode contar, e parar por aí.',m:'calo',d:'Guardei o segredo de quem pagou a conta de Marcos.',ef:{cfm:6,conf:-1},faz:async()=>{await j.fala('marcos','Está bem. Então vou ter de ser bom com todo mundo.');await j.narra('Ele diz isso com raiva. É a frase mais bonita do dia.');}},
  {t:'Ligar para Lourdes e perguntar se ela autoriza.',m:'pergunto',d:'Pedi a autorização de Lourdes para contar a Marcos.',ef:{cfm:5,conf:4,ener:-3},faz:async()=>{await j.narra('Do outro lado, a máquina de costura para. Um tempo. “Pode dizer”, ela responde. “Mas só depois que eu terminar esta manga.” Você pede que ela confirme por escrito. Ela confirma, rindo.');}},
  {t:'Entregar o bilhete, sem dizer o nome.',m:'bilhete',d:'Entreguei a Marcos o bilhete sem assinatura.',ef:{conf:4,cfm:1},faz:async()=>{await j.narra('Ele lê: “Devo muito àquele mecânico da chuva”. Lê outra vez.');await j.fala('marcos','Chove tanto nesta cidade.');}}],'segredo');
},
async j=>{
 const s=j.m('segredo');
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('naira',8.4,22.12,0,{senta:1});j.poe('marcos',12.6,20.6,-40);if(s==='pergunto')j.poe('lourdes',14,22.12,0,{senta:1});
 await j.titulo('17:30','Adiante','A praça depois do expediente');
 await j.fala('naira','Li uma coisa em inglês que parece com o dia de hoje. Só não sei se é sobre dinheiro.');
 await j.q('e18q7',{ok:async()=>{await j.fala('naira','Então a gente não devolve. A gente passa para a frente.');},x:async()=>{await j.fala('naira','“Somebody else” não é quem ajudou. É outra pessoa.');}},{marca:'adiante'});
 await j.explora('A caminhonete está ligada',[
  {id:'mar',npc:'marcos',rot:'Marcos',faz:async()=>{
   if(s==='pergunto'){await j.fala('lourdes','Era eu, a do vestido.');await j.fala('marcos','Eu lembro do vestido. A senhora segurou o vestido fora da chuva e ficou na chuva.');await j.narra('Ele não agradece. Abre a porta da caminhonete e pergunta onde ela mora.');}
   else if(s==='bilhete'){await j.fala('marcos','Mostrei a letra na padaria, na farmácia e na igreja. Ninguém conhece. Todo mundo gostou.');await j.narra('Do outro lado da praça, uma senhora com uma caixa de biscoitos apressa o passo.');}
   else{await j.fala('marcos','Um senhor ficou com o carro parado ali atrás. Arrumei. Ele quis pagar. Eu disse que já estava pago.');await j.narra('O homem também ficou procurando o erro.');}
   j.ef({conf:3,ener:6});}},
  ...(s==='pergunto'?[{id:'lou',npc:'lourdes',rot:'Lourdes',livre:1,faz:async()=>{await j.fala('lourdes','Eu queria que fosse segredo. Mas segredo bom também cansa.');}}]:[])]);
 j.fim({calo:'Conta quitada. Pagador: não informado.',pergunto:'Conta quitada. A caixa de biscoitos foi embora no banco da frente.',bilhete:'Conta quitada. O bilhete não tem assinatura, mas tem acento.'}[s]||'Conta quitada, dois meses antes.');
}]};
})();
