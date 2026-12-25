/* Casos do Palácio 9 (Salão do Atendimento) e 10 (Sala dos Juros). */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/',CDC=PL+'leis/l8078compilado.htm';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));

/* ================= Caso 9: Salão do Atendimento ================= */
EXPEDIENTES[21]={n:21,caso:9,nome:'A senha 001',questoes:['e21q1','e21q6','e21q4','e21q3','e21q2','e21q7','e21q8','e21q5'],
resumo:'Salão do Atendimento. Um senhor pega a primeira senha todos os dias e nunca é atendido, porque não quer. A direção mandou tirar o homem da cadeira. Cai: qualidade em serviços, Código do Consumidor, técnicas de vendas, posicionamento, sistemas de equações, voz passiva e inglês.',
redacao:{tema:'Lugares de passagem ou de encontro: para que servem os espaços da cidade?',apoio:['Bancos, praças e bibliotecas também são pontos de encontro.','Quem não compra nada tem direito a ficar?','Proponha um uso para um espaço da sua cidade.']},
mudou:m=>[{sento:'Seu Nestor continua pegando a senha 001. Agora alguém sempre pergunta como ele está.',mudo:'Seu Nestor ganhou uma cadeira perto da janela. Diz que a luz dali é melhor para ver o chão.',peco:'Seu Nestor passou uma semana sem vir. Voltou em uma segunda, com a senha 001 na mão.'}[m.nestor],{conto:'O piso novo foi cancelado. A direção chamou de “decisão estratégica de imagem”.',carta:'A carta de Nestor está na parede, ao lado da placa. O piso ficou.',ladrilho:'O ladrilho virado foi para a casa de Nestor. No lugar dele há um novo, do lado certo. Quase ninguém percebe.'}[m.piso]].filter(Boolean),
fontes:[{caso:'O seguro empurrado',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 39, IV.',link:CDC},{caso:'Seu Nestor e o piso',rot:'comum',txt:'Situação inventada. O prédio só existe neste jogo.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:02',{seco:true});equipe(j);j.painel('001','Mesa 1');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('nestor',10.6,16.6,180);
 await j.titulo('Caso 9','A senha 001','Salão do Atendimento. Uma terça de agosto');
 await j.narra('A porta abre às dez. Às dez e um, um senhor de colete já está com a senha 001. É assim há quatro meses.');
 await j.narra('Ele não olha para o painel. Olha para baixo.');
 await j.q('e21q1',{ok:async()=>{await j.narra('Você chega perto antes que ele precise chamar.');},x:async()=>{await j.fala('dalva','É a vontade de ajudar logo. Vá até lá. O nome você aprende no caminho.');}});
 await j.anda('eu',9.2,15);
 await j.fala('nestor','Não, obrigado. Pode chamar o 002. Eu não estou com pressa. Estou com senha.');
 await j.narra('Ele se senta na primeira cadeira, perto da coluna, e põe a bengala deitada no chão, com cuidado, como quem mede.');
 j.pista('Seu Nestor','Pega a senha 001 todos os dias e nunca quer ser atendido.');
},
async j=>{
 await j.lugar('agencia','manha','10:30',{seco:true});equipe(j);fila(j,'nestor','cl2','cl3');j.painel('004','Mesa 1');
 j.poe('eu',9.4,8.25,180,{senta:1});j.poe('teodora',7.8,8.9,130);
 await j.titulo('10:30','Fama internacional','Naíra achou uma coisa na internet');
 await j.fala('naira','Uma turista escreveu sobre a agência. Não fala dos juros, nem da fila. Fala dele.');
 await j.q('e21q6',{ok:async()=>{await j.fala('naira','O piso olhava de volta. Quem é que diz uma coisa dessas?');await j.fala('teodora','Quem olhou primeiro.');},x:async()=>{await j.fala('naira','A maioria vem pedir. Ele vem olhar. Só olhar.');}},{marca:'visita'});
 await j.narra('O telefone de Dalva toca. Ela ouve de pé. É a direção regional: Lauro vem hoje, para ver “o fluxo”.');
 await j.fala('teodora','Da última vez, até o diretor pegou senha. Foi um dia bonito.');
 await j.q('e21q4',{ok:async()=>{await j.fala('teodora','“Até” com espanto. É o melhor dos “atés”.');},x:async()=>{await j.fala('teodora','Troque por “inclusive”. O diretor, inclusive, na fila. Que cena.');}});
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:true});equipe(j);fila(j,'nestor','cl2','cl3');j.painel('011','Mesa 1');
 j.poe('eu',w(8.6),-5.2,90);j.poe('lauro',w(10),-5.1,-90);j.poe('dalva',w(9.4),-3.9,180);
 await j.titulo('11:20','O fluxo','Lauro trouxe uma prancheta');
 await j.fala('lauro','Seis cadeiras de espera. Uma ocupada todos os dias por alguém que não faz operação nenhuma. Quase dezessete por cento da capacidade.');
 await j.fala('dalva','Quase dezessete por cento chamados Nestor.');
 await j.fala('lauro','Peçam a ele, com educação, que espere em outro lugar. E há mais: em outubro, o piso sai. Vem um cinza, fácil de limpar.');
 j.pista('O piso novo','A direção quer trocar os ladrilhos do salão por um piso cinza, em outubro.');
 await j.humana('dalva','Do outro lado do salão, Nestor guarda o lugar de uma moça grávida com a bengala. Lauro olha para você. Dalva também.','O que você faz com seu Nestor?',[
  {t:'Sentar ao lado dele e perguntar, sem pressa, por que ele vem.',m:'sento',d:'Sentei ao lado de seu Nestor e perguntei por que ele vem todos os dias.',ef:{conf:7,rst:-4,ener:-2},faz:async()=>{await j.narra('Lauro anota alguma coisa. Você não vê o quê.');}},
  {t:'Achar um lugar para ele fora da fila: uma cadeira perto da janela.',m:'mudo',d:'Pus uma cadeira para seu Nestor perto da janela, fora da fila.',ef:{conf:4,cfm:2,rst:2},faz:async()=>{await j.fala('nestor','Da janela dá para ver quase tudo. Quase. Mas a cadeira é boa, muito obrigado.');}},
  {t:'Pedir com educação que ele só venha quando precisar do banco.',m:'peco',d:'Pedi a seu Nestor que viesse só quando precisasse do banco.',ef:{rst:5,conf:-6},faz:async()=>{await j.narra('Ele entende na primeira palavra. Dobra a senha 001 em quatro e a guarda no colete.');await j.fala('nestor','Posso ficar só até o meio-dia? Depois eu não incomodo.');}}],'nestor');
},
async j=>{
 const n=j.m('nestor');
 await j.lugar('agencia','tarde','13:40',{seco:true});equipe(j);fila(j,'cl1');j.painel('019','Mesa 1');
 j.poe('eu',w(8.6),-5.2,90);j.poe('nestor',w(10),-5.1,-90);j.poe('cema',w(9.4),-3.9,180);
 await j.titulo('13:40','Trabalho de dia comum','O salão não para por causa de ninguém');
 await j.explora('Atenda o salão',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.narra('Rubens explica uma conta a uma cliente há vinte minutos. Ela faz uma pergunta, e ele começa a explicar tudo de novo.');
   await j.q('e21q3',{ok:async()=>{await j.narra('Você faz a ele um sinal com a mão: caneta. Ele entende. Ela assina, aliviada.');},x:async()=>{await j.fala('rubens','Ela perguntou quando chega o cartão. Ah. Ela já tinha dito que sim, não tinha?');}},{marca:'sinal'});}},
  {id:'cem',npc:'cema',rot:'Cema',faz:async()=>{
   await j.fala('cema','Um homem de outra empresa estava aqui na porta. Tentou empurrar um seguro ao seu Nestor. Disse ao colega: “ele nem vai entender”.');
   await j.q('e21q2',{ok:async()=>{await j.fala('cema','Foi o que eu disse ao homem. Com o número do artigo. Ele foi embora sem o folheto.');},x:async()=>{await j.fala('cema','Escolher a vítima pela idade tem nome na lei. Eu li o nome para ele.');}},{marca:'abuso'});
   await j.fala('nestor','Eu entendi, sim. Só não quis comprar. As pessoas confundem.');}},
  ...j.livres()]);
 await j.fala('nestor',n==='sento'?'Você perguntou por que eu venho. Vou responder com uma conta. Eu gosto de conta.':'O senhor da prancheta gosta de número? Então eu tenho um número para ele.');
 await j.fala('nestor','São quinhentos ladrilhos neste salão. Quer saber quantos amarelos?');
 await j.q('e21q7',{ok:async()=>{await j.fala('nestor','Cento e quarenta. Eu sei porque fui eu que pus. Um por um, de joelhos.');},x:async()=>{await j.fala('nestor','São cento e quarenta. Não precisa contar. Eu já contei com os joelhos.');}},{marca:'conta'});
 j.pista('Quem fez o chão','Nestor assentou o piso do salão quando era moço, com mais dois homens.');
},
async j=>{
 await j.lugar('agencia','tarde','15:20',{seco:true});equipe(j);j.painel('024','Mesa 1');
 j.poe('eu',w(.2),.2,20);j.poe('nestor',w(1.2),1.5,-150);j.poe('dalva',w(-.9),1.6,150);
 await j.titulo('15:20','O ladrilho virado','Perto da coluna, na quarta fileira');
 await j.narra('Nestor aponta com a bengala. Entre os amarelos, há um com a flor de cabeça para baixo.');
 await j.fala('nestor','Eu tinha dezenove anos. O mestre dizia que trabalho de pobre não leva assinatura. Aí eu virei um.');
 await j.fala('nestor','Li no jornal que vão arrancar tudo em outubro. Vim me despedir. Só que eu demoro para me despedir.');
 await j.narra('Dalva pisa naquele salão há trinta anos. Dá um passo para o lado, devagar, para não ficar em cima da flor.');
 await j.humana('nestor','Lauro ainda está no prédio. A obra não foi assinada. Nestor não pediu nada a ninguém.','O que você faz?',[
  {t:'Chamar Lauro e contar a história ali, em cima do ladrilho.',m:'conto',d:'Chamei Lauro e contei a história do ladrilho virado.',ef:{conf:5,rst:-3,ener:-3},faz:async()=>{await j.narra('Lauro ouve com a prancheta contra o peito. Depois se abaixa, com dificuldade, e passa o dedo na flor.');}},
  {t:'Ajudar Nestor a escrever uma carta à direção, com as palavras dele.',m:'carta',d:'Ajudei seu Nestor a escrever uma carta sobre o piso.',ef:{conf:6,cfm:3,ener:-4},faz:async()=>{await j.narra('Ele dita. Você escreve. São nove linhas, e em nenhuma ele pede para o piso ficar. Só conta como foi feito.');}},
  {t:'Pedir autorização para tirar aquele ladrilho e entregá-lo a ele.',m:'ladrilho',d:'Pedi autorização para dar a seu Nestor o ladrilho que ele virou.',ef:{conf:3,cfm:3},faz:async()=>{await j.fala('dalva','Autorizo. Com recibo.');await j.fala('nestor','Assinatura com recibo. O mestre ia achar graça.');}}],'piso');
},
async j=>{
 const p=j.m('piso');
 await j.lugar('agencia','fim','17:10',{seco:true});equipe(j);j.painel('---','até amanhã');
 j.poe('eu',w(8.6),-5.2,90);j.poe('lauro',w(10),-5.1,-90);j.poe('dalva',w(9.4),-3.9,180);j.poe('nestor',14.6,11.65,180,{senta:1});j.poe('teodora',w(8.1),-3.7,150);
 await j.titulo('17:10','O que vem à cabeça','Lauro ainda não foi embora');
 await j.fala('lauro','Fizemos uma pesquisa na cidade. Perguntamos o que as pessoas lembram quando pensam no banco. Esperávamos “taxa”. Veio “chão”. E veio “o banco que conhece a gente”.');
 await j.q('e21q8',{ok:async()=>{await j.fala('lauro','Posicionamento. Levamos anos e muito dinheiro atrás disso. Estava no chão.');},x:async()=>{await j.fala('dalva','É o lugar que a marca ocupa na cabeça da pessoa. O nosso, pelo jeito, é azul e amarelo.');}},{marca:'imagem'});
 await j.narra('Teodora chega com um rascunho. É para uma placa pequena, dessas de parede.');
 await j.fala('teodora','“O piso foi assentado por três homens.” Está certo, mas os homens ficaram no fim. Eu queria os homens na frente.');
 await j.q('e21q5',{ok:async()=>{await j.fala('teodora','“Três homens assentaram o piso.” Agora eles entram primeiro.');},x:async()=>{await j.fala('teodora','“Foi assentado” acabou faz tempo. O verbo tem de acabar também: assentaram.');}});
 await j.fala('nestor','Os outros dois se chamavam Zito e Amadeu. Cabe?');
 await j.narra('Cabe.');
 j.fim({conto:'Lauro foi embora às seis. Desviou da quarta fileira.',carta:'A carta seguiu às seis. Levava nove linhas e três nomes.',ladrilho:'Nestor saiu às seis com um embrulho no colo. A bengala foi embaixo do braço.'}[p]||'Amanhã, às dez e um, a senha 001 já tem dono.');
}]};

/* ================= Caso 10: Sala dos Juros ================= */
EXPEDIENTES[22]={n:22,caso:10,nome:'O carrossel parado',questoes:['e22q7','e22q1','e22q5','e22q3','e22q4','e22q2','e22q6','e22q8'],
resumo:'Sala dos Juros. Seu Otílio quer um empréstimo para consertar o carrossel da praça. A neta sabe de uma coisa que ele não sabe. Cai: juros compostos, taxas equivalentes, Price e SAC, multa por atraso, função do segundo grau, por que e porque, e inglês.',
redacao:{tema:'Herdar um sonho: até onde vai o dever com a família?',apoio:['Muitos negócios passam de avós para netos.','Ficar pode ser escolha, e partir também.','Discuta como uma família pode falar disso com franqueza.']},
mudou:m=>[{conte:'Duda contou ao avô antes da assinatura. Os dois brigaram por onze minutos e almoçaram juntos.',pergunto:'A pergunta “quem toca em março?” ficou na conversa. Duda respondeu dois dias depois.',calo:'Duda contou ao avô em fevereiro, na rodoviária. Ele já sabia.'}[m.duda],{curto:'O carrossel terminou de ser pago em nove meses. Sobrou pouco em cada um deles.',menor:'Otílio pediu só o que faltava. A lona ficou velha, e ninguém reclamou.',espera:'As engrenagens chegaram em dezembro, pagas à vista. O carrossel ficou parado até lá.'}[m.plano]].filter(Boolean),
fontes:[{caso:'A multa por atraso',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 52, § 1º.',link:CDC},{caso:'Otílio, Duda e o carrossel',rot:'comum',txt:'Situação inventada. As taxas são só para as contas e não indicam oferta real.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','09:40',{seco:true});j.painel('---','abre às 10h');
 j.poe('eu',10.8,18.4,0);j.poe('otilio',12.6,20.6,-40);j.poe('duda',8.4,22.12,0,{senta:1});j.poe('teodora',14,22.12,0,{senta:1});
 await j.titulo('Caso 10','O carrossel parado','A praça, antes de abrir. Uma quinta de setembro');
 await j.narra('Há uma lona no meio da praça desde o inverno. Embaixo dela há doze cavalos, dois cisnes e um porco, que ninguém nunca soube explicar.');
 await j.fala('otilio','O porco era para ser um urso. Meu pai pintou de noite.');
 await j.narra('Um cartaz novo está preso na lona, com dois espaços em branco. Otílio parou para perguntar.');
 await j.q('e22q7',{ok:async()=>{await j.fala('teodora','Um para perguntar, outro para responder. Agora, sim, parou com gramática.');},x:async()=>{await j.fala('teodora','Ponha “motivo” no espaço. Se couber, separe.');}},{marca:'cartaz'});
 await j.fala('otilio','Quebrou a engrenagem principal. São dez mil reais. Hoje eu vou ao banco de gravata.');
 j.pista('O carrossel','Parado desde o inverno. O conserto custa R$ 10.000,00.');
},
async j=>{
 await j.lugar('agencia','manha','10:15',{seco:true});equipe(j);j.painel('002','Juros');
 j.poe('eu',w(-8.1),-20.28,180,{alt:.57});j.poe('otilio',w(-7.3),-20.28,180,{alt:.57});j.poe('rubens',w(-7.7),-22.1,0);j.poe('duda',w(-9.7),-21,60);
 await j.titulo('10:15','A dívida antiga','Otílio trouxe uma pasta com elástico');
 await j.fala('otilio','Antes de pedir, vou confessar. Já fiz dívida e deixei correr. Três anos sem abrir a carta. Eram cinco mil, a dez por cento ao ano.');
 await j.fala('rubens','E sabe quanto a dívida ganhou só no terceiro ano, dormindo na gaveta?');
 await j.q('e22q1',{ok:async()=>{await j.fala('otilio','Seiscentos e cinco. No primeiro ano, eram quinhentos. A danada cresceu sem comer.');},x:async()=>{await j.fala('rubens','Só o terceiro ano. E ele começa com a dívida já crescida.');}},{marca:'gaveta'});
 await j.fala('otilio','Paguei tudo. Depois disso, só atrasei uma vez, da caminhonete. Cobraram uma multa. Até hoje não sei se foi certa.');
 await j.q('e22q5',{ok:async()=>{await j.narra('Ele procura o recibo na pasta. Está lá: R$ 24,00. Otílio parece um pouco decepcionado por não ter do que reclamar.');},x:async()=>{await j.fala('rubens','Dois por cento da parcela, e não mais. O seu recibo diz vinte e quatro. Foi certa.');}});
},
async j=>{
 await j.lugar('agencia','manha','11:00',{seco:true});equipe(j);j.painel('002','Juros');
 j.poe('eu',w(-9),-14.9,-90);j.poe('duda',w(-10.4),-14.7,90);j.poe('rubens',w(-9.6),-13.4,170);
 await j.titulo('11:00','As contas de Duda','Ela faz de cabeça. Ele faz de gravata');
 await j.fala('duda','A proposta diz nove parcelas de mil duzentos e vinte e cinco e quinze. Meu avô acha que cada uma tira mil duzentos e vinte e cinco da dívida. Eu acho que não.');
 await j.q('e22q3',{ok:async()=>{await j.fala('duda','Foi o que eu pensei. O juro senta à mesa primeiro.');},x:async()=>{await j.fala('duda','Falta tirar o juro do mês, antes. Só o resto abate.');}},{marca:'price'});
 await j.fala('rubens','Há também um plano maior, com lona e pintura: vinte e quatro mil, em doze vezes, pelo SAC. Quanto dá de juro no total?');
 await j.q('e22q4',{ok:async()=>{await j.fala('duda','Três mil, cento e vinte. Dá para comprar um urso de verdade.');},x:async()=>{await j.fala('rubens','O juro desce todo mês, de 480 até 40. Some a escada.');}});
 await j.narra('Duda espera Rubens se afastar. Fala olhando para a calculadora.');
 await j.fala('duda','Passei em uma escola técnica. Mecânica de precisão. É em outra cidade. Começa em março. Ele não sabe.');
 await j.narra('Na proposta, Otílio escreveu à mão, ao lado das parcelas: “Duda toca de tarde”.');
 j.pista('Março','Duda vai embora estudar. O avô está fazendo as contas com ela dentro.');
},
async j=>{
 await j.lugar('agencia','tarde','13:30',{seco:true});equipe(j);j.painel('010','Juros');
 j.poe('eu',w(-9),-14.9,-90);j.poe('duda',w(-10.4),-14.7,90);j.poe('anselmo',w(-9.6),-13.4,170);
 await j.titulo('13:30','Antes da caneta','Otílio foi buscar um documento');
 await j.humana('duda','Ele volta em dez minutos para assinar. O segredo é de Duda. A dívida é de Otílio. Ela pergunta: “Você vai contar?”','O que você faz?',[
  {t:'Dizer que não vai contar, mas pedir que ela conte antes de ele assinar.',m:'conte',d:'Pedi a Duda que contasse ao avô antes da assinatura.',ef:{conf:6,cfm:2,ener:-3},faz:async()=>{await j.narra('Ela respira como quem vai entrar na água fria. Levanta e vai esperar o avô na porta.');}},
  {t:'Perguntar a Otílio, na mesa, quem toca o carrossel em cada mês do contrato.',m:'pergunto',d:'Perguntei a Otílio quem tocaria o carrossel em cada mês.',ef:{conf:3,cfm:5},faz:async()=>{await j.narra('É uma pergunta de rotina: de onde vem o dinheiro de cada parcela. Duda entende que é para ela também.');}},
  {t:'Não dizer nada. Isso é assunto de família.',m:'calo',d:'Não me meti no segredo de Duda.',ef:{conf:-2,rst:3},faz:async()=>{await j.narra('Ela agradece. Não parece aliviada.');}}],'duda');
 await j.fala('anselmo','Enquanto ele não volta: a cooperativa mandou uma proposta de 44% ao ano. Fala em pagar por semestre. Quanto dá no semestre? E não me diga vinte e dois.');
 await j.q('e22q2',{ok:async()=>{await j.fala('anselmo','Vinte. Quem divide por dois paga para aprender.');},x:async()=>{await j.fala('anselmo','Um vírgula dois vezes um vírgula dois. Faça na ponta do lápis.');}},{marca:'raiz'});
 await j.fala('duda','É cara do mesmo jeito. Risquei.');
},
async j=>{
 const d=j.m('duda');
 await j.lugar('agencia','tarde','14:10',{seco:true});equipe(j);j.painel('013','Juros');
 j.poe('eu',w(-8.1),-20.28,180,{alt:.57});j.poe('otilio',w(-7.3),-20.28,180,{alt:.57});j.poe('rubens',w(-7.7),-22.1,0);j.poe('duda',w(-9.7),-21,60);
 await j.titulo('14:10','Quem toca de tarde','A gravata já está frouxa');
 if(d==='conte'){await j.fala('otilio','Mecânica de precisão. E ia me contar quando? Quando eu estivesse em cima do porco?');await j.fala('duda','Eu tive medo de o senhor desistir do carrossel.');await j.fala('otilio','E eu, de você não desistir dele.');}
 else if(d==='pergunto'){await j.fala('otilio','Em março? De tarde é a Duda, como sempre. Não é?');await j.narra('Ela demora um segundo a mais. Otílio passa um traço em cima de “Duda toca de tarde” e não pergunta nada.');}
 else{await j.fala('otilio','De tarde é a Duda. Ela tem mão boa para a manivela.');await j.narra('Duda olha para a manga do próprio casaco.');}
 await j.fala('duda','Uma coisa eu resolvo hoje: o preço da volta. Anotei quantos ingressos a gente vende em cada preço. Fiz uma fórmula.');
 await j.q('e22q6',{ok:async()=>{await j.fala('otilio','Seis reais. Eu cobrava quatro por pena e queria cobrar dez por raiva.');},x:async()=>{await j.fala('duda','Preço alto espanta. Preço baixo não paga a luz. O melhor fica no meio dos zeros.');}},{marca:'preco'});
 await j.humana('otilio','A seis reais, dá para tentar. Mas o caixa é apertado, e ele não gosta de dever. Rubens põe três folhas na mesa.','Qual caminho você explica primeiro?',[
  {t:'O conserto inteiro agora, em nove parcelas, com o total de juros à vista na folha.',m:'curto',d:'Mostrei a Otílio o empréstimo em nove parcelas, com o total de juros.',ef:{rst:5,cfm:3},faz:async()=>{await j.fala('otilio','Nove meses. É o tempo de nascer um menino. Está bem.');}},
  {t:'Pedir menos: ele usa o que juntou e financia só o que falta.',m:'menor',d:'Sugeri a Otílio financiar só o que faltava.',ef:{conf:5,rst:1},faz:async()=>{await j.narra('Ele tinha R$ 3.800,00 em uma lata de tinta. Nunca tinha contado a ninguém. Duda também não sabia.');}},
  {t:'Não pegar empréstimo agora: juntar até dezembro e pagar à vista.',m:'espera',d:'Mostrei a Otílio que dava para juntar e pagar à vista.',ef:{conf:6,rst:-5},faz:async()=>{await j.fala('rubens','Lá se vai a minha meta.');await j.narra('Rubens diz isso e já está fazendo a tabela da poupança para ele.');}}],'plano');
},
async j=>{
 const d=j.m('duda');
 await j.lugar('agencia','fim','17:30',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('naira',8.4,22.12,0,{senta:1});j.poe('otilio',12.8,20.4,-40);j.poe('duda',14,22.12,0,{senta:1});
 await j.titulo('17:30','Uma volta sem motor','A lona saiu');
 await j.fala('naira','O carrossel está em um blog de viagem! Só não sei se é elogio.');
 await j.q('e22q8',{ok:async()=>{await j.fala('naira','Desde que alguém pague as engrenagens. Eles já sabiam de tudo.');},x:async()=>{await j.fala('naira','“As long as” é uma condição. Aqui, a condição tem dentes.');}},{marca:'blog'});
 await j.explora('Fique mais um pouco',[
  {id:'oti',npc:'otilio',rot:'Seu Otílio',faz:async()=>{
   await j.fala('otilio','Sem motor, ele anda empurrado. Era assim no tempo do meu pai. Suba. No porco, que é o mais firme.');
   await j.narra('Otílio empurra de um lado. Duda empurra do outro. O carrossel geme, pensa e dá uma volta inteira.');
   await j.narra(d==='calo'?'Na metade da volta, Duda abre a boca para falar. A música que ela cantarola encobre tudo.':'Na metade da volta, ele grita, do outro lado dos cavalos: “Precisão, é? Então me conserte isto quando voltar!”');j.ef({conf:3,ener:7});}},
  {id:'dud',npc:'duda',rot:'Duda',livre:1,faz:async()=>{await j.fala('duda','Quando eu era pequena, achava que a praça é que girava. Ainda acho, um pouco.');}}]);
 j.fim('O carrossel deu uma volta hoje, com quatro passageiros. O porco levou o mais pesado.');
}]};
})();
