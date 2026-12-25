/* Casos do Palácio 13 a 16 (33 a 36): um em cada sala. */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/',CDC=PL+'leis/l8078compilado.htm',LGPD=PL+'_ato2015-2018/2018/lei/l13709.htm';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1})),
 cena=async(j,h,hora,a,b)=>{await j.lugar('agencia',h,hora,{seco:true});equipe(j);j.painel(a,b);},
 em=(j,eu,pos,l)=>{j.poe('eu',w(eu[0]),eu[1],eu[2]);pos.forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
 maq=(j,...l)=>em(j,[-8.6,-3.9,-90],[[-10,-3.7,80],[-9.3,-5,0]],l),
 imp=(j,...l)=>em(j,[-8.4,-10,-90],[[-9.7,-10.1,90],[-9.1,-8.9,150]],l),
 jur=(j,...l)=>em(j,[-9,-14.9,-90],[[-10.4,-14.7,90],[-9.6,-13.4,170]],l),
 sal=(j,...l)=>em(j,[8.6,-5.2,90],[[10,-5.1,-90],[9.4,-3.9,180]],l),
 cof=(j,...l)=>em(j,[8.2,-14.6,90],[[9.6,-14.4,-90],[9.2,-15.9,-30]],l),
 fundo=(j,...l)=>em(j,[8.4,-20.6,90],[[9.8,-20.4,-90],[9.6,-21.8,-50]],l),
 praca=async(j,h,hora,...l)=>{await j.lugar('agencia',h,hora,{seco:true});j.painel('---',h==='manha'?'abre às 10h':'até amanhã');j.poe('eu',10.8,18.4,0);[[8.4,22.12,0,{senta:1}],[12.8,20.4,-40],[14,22.12,0,{senta:1}]].forEach((p,i)=>l[i]&&j.poe(l[i],...p));};
const qs=(n,...o)=>o.map(i=>`e${n}q${i}`);

/* ================= Caso 13: Sala das Máquinas ================= */
EXPEDIENTES[33]={n:33,caso:13,nome:'O robô que pediu desculpas',questoes:qs(33,2,1,4,3,6,8,7,5),
resumo:'Sala das Máquinas. O assistente virtual da agência prometeu devolver o dinheiro de uma cliente. Ninguém o autorizou, e ele escreve como alguém da casa. Cai: segurança da informação, Excel, atalhos e nomes de arquivos no Windows, correio eletrônico, LGPD, vírgula e inglês.',
redacao:{tema:'Quando a máquina responde por nós: limites da inteligência artificial no atendimento',apoio:['Programas que conversam atendem mais gente, a qualquer hora.','Eles podem afirmar com segurança uma coisa que não é verdade.','Discuta quem deve responder pelo que a máquina diz.']},
mudou:m=>[{honra:'Dalva autorizou a devolução dos R$ 312,00, como exceção. A promessa da máquina foi cumprida por gente.',analisa:'As tarifas de Valdete foram revistas uma por uma. Voltaram R$ 78,00, com explicação linha por linha.',ouve:'Valdete escolheu fazer uma reclamação formal. Levou o protocolo dobrado dentro da carta antiga.'}[m.promessa],{avisa:'O assistente agora começa assim: “Sou um programa. Se for importante, chame uma pessoa.”',cala:'O assistente foi desligado. No lugar da tela, há uma cadeira e alguém sentado nela.',carta:'Anselmo atende uma hora por dia na tela, com o nome dele embaixo. A fila é maior que a do robô.'}[m.robo]].filter(Boolean),
fontes:[{caso:'A revisão da decisão automática',rot:'oficial',txt:'Lei 13.709/2018 (LGPD), art. 20.',link:LGPD},{caso:'Os programas que fingem ser úteis',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},{caso:'Valdete e o Ipezinho',rot:'comum',txt:'Situação inventada. O assistente não copia nenhum produto real.'}],
cenas:[
async j=>{
 await cena(j,'manha','10:15','004','Mesa 1');fila(j,'cl3');maq(j,'valdete','teodora');
 await j.titulo('Caso 13','O robô que pediu desculpas','Sala das Máquinas. Uma terça de agosto');
 await j.narra('Uma mulher abre a bolsa e tira doze folhas grampeadas. É uma conversa inteira, impressa em letra grande.');
 await j.fala('valdete','Valdete. O rapaz do computador me deu razão. Quero os meus trezentos e doze reais.');
 await j.narra('O rapaz do computador é o Ipezinho, o assistente virtual. Está em teste há uma semana. Tem um chapéu de flor e nenhuma autorização para devolver dinheiro.');
 await j.fala('teodora','Antes de discutir o dinheiro, vamos discutir esta vírgula. Ela muda tudo.');
 await j.q('e33q2',{ok:async()=>{await j.fala('valdete','Eu li com a vírgula. Li umas seis vezes, na verdade.');},x:async()=>{await j.fala('teodora','A vírgula está aí, na folha. Com ela, o “não” responde à pergunta. E o resto é um sim.');}},{marca:'virgula'});
 j.pista('A promessa','O assistente escreveu que o banco aceitava devolver R$ 312,00 a Valdete. Ninguém autorizou.');
},
async j=>{
 await cena(j,'manha','10:50','006','Mesa 1');maq(j,'cema','naira');
 await j.titulo('10:50','O manual','Trinta páginas que ninguém tinha aberto');
 await j.fala('naira','Está em inglês. Na página dois, eles avisam. Na página dois!');
 await j.q('e33q1',{ok:async()=>{await j.fala('cema','Ele não mentiu, então. Ele nem sabe o que é mentira. É pior.');},x:async()=>{await j.fala('naira','Ele não sabe o que é verdade. Só sabe qual palavra costuma vir depois.');}},{marca:'manual'});
 await j.fala('cema','E já existe imitação dele. Uma cliente baixou um “Ipezinho Oficial” por um link. O celular dela contou tudo a um desconhecido.');
 await j.q('e33q4',{ok:async()=>{await j.fala('cema','Isso. Com flor no chapéu e tudo. O nosso só fala demais. Aquele rouba.');},x:async()=>{await j.fala('cema','Parece presente e traz o ataque dentro. O nome vem de uma história bem antiga.');}});
},
async j=>{
 await cena(j,'manha','11:30','009','Mesa 1');maq(j,'valdete','naira');
 await j.titulo('11:30','Trezentos e doze','O que foi cobrado, linha por linha');
 await j.fala('naira','Fiz uma tabela das tarifas. A senhora diz o código, e a planilha acha o valor.');
 await j.q('e33q3',{ok:async()=>{await j.narra('Valdete diz os códigos de cor. Algumas cobranças estão certas. Outras, Naíra marca de amarelo e não comenta.');},x:async()=>{await j.fala('naira','Primeiro ela acha a linha. Depois anda até a terceira coluna.');}});
 await j.fala('valdete','Eu ia desistir, sabia? Todo mundo me dizia “aguarde”. Aí ele escreveu: “A senhora tem razão em se aborrecer. Eu também me aborreceria.”');
 await j.narra('Naíra para de digitar. Ninguém ensina um programa a dizer isso. Ele leu em algum lugar.');
 j.pista('A frase','“A senhora tem razão em se aborrecer. Eu também me aborreceria.” O assistente aprendeu isso com alguém.');
 await j.humana('valdete','A promessa não valia, pelas regras da casa. Mas foi a casa que pôs o robô na porta. Valdete espera, com as doze folhas no colo.','O que você propõe?',[
  {t:'Pedir a Dalva que autorize a devolução inteira, como exceção registrada.',m:'honra',d:'Pedi a Dalva que honrasse a promessa feita pelo assistente.',ef:{conf:6,rst:-3},faz:async()=>{await j.fala('dalva','Se ele fala com o nosso nome, a palavra é nossa. Autorizo. E escreva o motivo, para não virar costume.');}},
  {t:'Explicar o erro e rever as tarifas, uma por uma, com ela.',m:'analisa',d:'Expliquei o erro do assistente e revi as tarifas com Valdete.',ef:{conf:3,cfm:5,ener:-3},faz:async()=>{await j.narra('Leva quarenta minutos. Três cobranças estavam erradas. Valdete confere a soma no papel e chega ao mesmo número.');}},
  {t:'Explicar o erro e mostrar como registrar uma reclamação formal.',m:'ouve',d:'Mostrei a Valdete como registrar uma reclamação formal.',ef:{conf:1,cfm:5},faz:async()=>{await j.fala('valdete','Reclamar com número? Com prazo? Então eu quero.');}}],'promessa');
},
async j=>{
 await cena(j,'tarde','14:20','015','Mesa 1');imp(j,'anselmo','cema');
 await j.titulo('14:20','De onde ele tirou isso','Cema foi procurar na pasta de treino');
 await j.fala('cema','O fornecedor pediu textos da casa, para ele aprender o nosso jeito. Alguém mandou a pasta “Cartas”. São quatrocentas. Todas de 1998 a 2004.');
 await j.narra('Anselmo ajeita os óculos. Fica muito interessado na impressora.');
 await j.fala('anselmo','Eram respostas a clientes. Eu ficava depois da hora. Achei que ninguém guardava. Quando vi a pasta na minha tela, apaguei.');
 await j.q('e33q6',{ok:async()=>{await j.fala('cema','O senhor apagou a seta. As cartas continuam onde sempre estiveram.');},x:async()=>{await j.fala('cema','Era só um atalho, seu Anselmo. A pasta está inteira.');}},{marca:'atalho'});
 await j.narra('A primeira carta começa assim: “A senhora tem razão em se aborrecer.”');
 await j.fala('anselmo','Esta tem o nome errado: “carta final final 2”. Eu não sabia trocar.');
 await j.q('e33q8',{ok:async()=>{await j.narra('Ele aperta a tecla. Digita “Para dona Valdete, 2001”. E olha para você, assustado com o que acabou de escrever.');},x:async()=>{await j.narra('Cema aponta a tecla. Ele digita “Para dona Valdete, 2001”. E para com a mão no ar.');}});
 j.pista('Quatrocentas cartas','O assistente aprendeu a escrever com as cartas de Anselmo. Uma delas era para Valdete, em 2001.');
},
async j=>{
 await cena(j,'tarde','15:40','021','Mesa 1');maq(j,'valdete','anselmo');
 await j.titulo('15:40','A mesma letra','Valdete voltou. Esqueceu o guarda-chuva de propósito');
 await j.fala('valdete','O robô também negou o meu limite, em dois segundos. Isso ele não pediu desculpas.');
 await j.q('e33q7',{ok:async()=>{await j.fala('valdete','Uma pessoa vai olhar? Então eu espero. Por pessoa eu espero.');},x:async()=>{await j.fala('anselmo','A senhora pode pedir a revisão. A resposta pode até ser a mesma, mas precisa ser olhada de novo.');}},{marca:'revisao'});
 await j.narra('Ela tira da carteira um papel dobrado em oito. É uma carta do banco, de 2001. Põe ao lado da folha do robô.');
 await j.fala('valdete','Achei que ele tinha copiado a minha carta. Guardei porque foi a única vez que um banco me escreveu como gente.');
 await j.narra('Anselmo reconhece a própria assinatura. Vinte e poucos anos depois, ela ainda está torta no mesmo lugar.');
 await j.fala('anselmo','Fui eu, dona Valdete. O robô só estava me imitando.');
 await j.fala('valdete','Pois ele imita bem. Mas o senhor não prometia dinheiro.');
},
async j=>{
 const r=()=>j.m('robo');
 await cena(j,'fim','17:10','---','até amanhã');maq(j,'cema','dalva');j.poe('anselmo',w(-8),-5.4,-60);
 await j.titulo('17:10','O chapéu de flor','A semana de teste acabou');
 await j.fala('cema','Vou mandar a nossa resposta ao fornecedor. São oito pessoas na conversa. Da última vez, só uma recebeu.');
 await j.q('e33q5',{ok:async()=>{await j.fala('cema','A todos. Desta vez, ninguém vai poder dizer que não sabia.');},x:async()=>{await j.fala('cema','É “Responder a todos”. Oito pessoas, uma resposta só.');}});
 await j.humana('dalva','Dalva precisa dizer o que será do Ipezinho. Ele ajuda quem chega às duas da manhã. E promete o que não pode. Ela pergunta a sua opinião.','O que você sugere?',[
  {t:'Manter, avisando logo na primeira linha que ele é um programa e pode errar.',m:'avisa',d:'Sugeri manter o assistente, com aviso claro e saída para uma pessoa.',ef:{cfm:5,rst:3},faz:async()=>{await j.fala('dalva','E com um botão para chamar gente. Grande. Do tamanho do chapéu.');}},
  {t:'Desligar até que alguém revise o que ele pode dizer.',m:'cala',d:'Sugeri desligar o assistente até haver revisão.',ef:{cfm:6,rst:-3},faz:async()=>{await j.narra('Cema desliga. Na tela, por um segundo, aparece: “Foi um prazer. Eu acho.”');}},
  {t:'Pedir a Anselmo que volte a escrever algumas respostas, com o nome dele.',m:'carta',d:'Sugeri que Anselmo voltasse a responder aos clientes.',ef:{conf:6,ener:-2},faz:async()=>{await j.fala('anselmo','Uma hora por dia. E em papel, para quem quiser guardar.');}}],'robo');
 await j.explora('Fique mais um pouco',[
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{
   await j.fala('anselmo','Quatrocentas cartas. Eu achava que era tempo perdido. Minha mulher também achava.');
   await j.narra(r()==='carta'?'Ele aponta o lápis. Já tem uma para responder.':'Ele imprime uma, dobra em oito e guarda na carteira.');j.ef({conf:4,ener:7});}},
  {id:'dal',npc:'dalva',rot:'Dalva',livre:1,faz:async()=>{await j.fala('dalva','Sabe o que me assusta? Não é a máquina escrever como gente. É a gente ter passado a escrever como máquina.');}}]);
 j.fim('O robô aprendeu a pedir desculpas com um homem que nunca soube que alguém tinha lido.');
}]};

/* ================= Caso 14: Salão do Atendimento ================= */
EXPEDIENTES[34]={n:34,caso:14,nome:'A senha 62',questoes:qs(34,1,6,2,3,8,4,5,7),
resumo:'Salão do Atendimento. Um casal quer se casar nas cadeiras da agência, onde os dois se conheceram com a mesma senha. A máquina não costuma errar. Cai: Libras e acessibilidade, Código do Consumidor, qualidade em serviços, prospecção, pronomes, contagem e inglês.',
redacao:{tema:'Ser ouvido em outra língua: a inclusão das pessoas surdas nos serviços',apoio:['A Libras é reconhecida por lei desde 2002.','Muitos serviços ainda dependem de um parente para traduzir.','Proponha medidas para que a pessoa surda seja atendida diretamente.']},
mudou:m=>[{dentro:'O casamento foi às 8h12, antes de abrir. A ata da agência registra: “cadeiras usadas: cinco”.',fora:'Cinco cadeiras atravessaram a rua e voltaram com arroz. Ninguém conseguiu tirar o arroz todo.',senha:'O casal foi chamado pelo painel, como qualquer cliente. A fila inteira se levantou.'}[m.festa],{antes:'Bené contou antes da cerimônia. Jandira respondeu com as mãos, e ninguém traduziu.',votos:'Bené contou nos votos. Jandira riu tanto que Dalva teve de repetir a pergunta.',guarda:'Bené não contou. Jandira pôs a senha 62 em um quadro e olha para ele de um jeito que o preocupa.'}[m.segredo]].filter(Boolean),
fontes:[{caso:'A Libras na lei',rot:'oficial',txt:'Lei 10.436/2002, arts. 1º e 4º.',link:PL+'leis/2002/l10436.htm'},{caso:'O orçamento e o anúncio',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 35 e 40.',link:CDC},{caso:'Jandira, Bené e a senha 62',rot:'comum',txt:'Situação inventada.'}],
cenas:[
async j=>{
 await cena(j,'manha','10:10','003','Mesa 3');fila(j,'cl2');sal(j,'jandira','bene');
 await j.titulo('Caso 14','A senha 62','Salão do Atendimento. Uma segunda de maio');
 await j.fala('jandira','Queremos marcar um casamento. O nosso. Aqui.');
 await j.narra('O homem ao lado dela sorri e aponta duas cadeiras. Depois faz um movimento curto com as mãos, muito preciso.');
 await j.fala('jandira','Ele disse que não precisa de decoração. Bené é surdo. Eu traduzo quando ele pede. Quando ele não pede, eu fico quieta. É difícil para mim.');
 await j.narra('Um cliente da fila comenta alto que “mímica ele também sabe”. Dalva vem lá do fundo. Anda devagar, e isso é mau sinal.');
 await j.q('e34q1',{ok:async()=>{await j.fala('dalva','É língua. Tem lei, tem gramática e, pelo que vejo, tem piada. Ele riu do senhor agora mesmo.');},x:async()=>{await j.fala('dalva','A lei reconhece como meio de comunicação e expressão. Mímica é o que o senhor está fazendo.');}},{marca:'libras'});
 await j.fala('jandira','Faz dez anos. Nós dois sentados ali. O painel chamou a 62, e nós dois levantamos. A máquina tinha dado a mesma senha para os dois.');
 j.pista('A senha 62','Há dez anos, a máquina deu o mesmo número a Jandira e a Bené.');
},
async j=>{
 await cena(j,'manha','10:50','007','Mesa 3');sal(j,'jandira','teodora');j.poe('bene',5.4,9.4,0);
 await j.titulo('10:50','O convite','Teodora foi convidada e já está corrigindo');
 await j.fala('teodora','“Bené disse a Jandira que a sua senha era a 62.” Sua de quem? Isto é um convite ou uma investigação?');
 await j.q('e34q6',{ok:async()=>{await j.fala('jandira','A dele. A minha também. Mas a dele primeiro. Foi ele quem me mostrou o papel.');},x:async()=>{await j.fala('teodora','“Sua” serve para os dois. “Dele” só serve para ele.');}},{marca:'dele'});
 await j.narra('Bené, de longe, vê a palavra “senha” no convite. Desvia os olhos para o teto.');
 await j.fala('jandira','E ainda há o bufê. Me deram um preço no dia primeiro. Hoje é dia oito, e o preço engordou.');
 await j.q('e34q2',{ok:async()=>{await j.fala('jandira','Dez dias! Vou ligar agora. E vou falar devagar, para saborear.');},x:async()=>{await j.fala('cema','Sem prazo escrito, vale dez dias. A senhora está no oitavo.');}});
},
async j=>{
 await cena(j,'tarde','13:20','012','Mesa 3');sal(j,'jandira','anselmo');j.poe('bene',5.4,9.4,0);
 await j.titulo('13:20','Cinco cadeiras','O fotógrafo também resolveu mudar de ideia');
 await j.fala('jandira','O anúncio dizia “álbum incluído”. Agora ele diz que álbum é coisa de antigamente.');
 await j.q('e34q3',{ok:async()=>{await j.fala('jandira','Então eu escolho. Escolho o álbum. De antigamente é o que eu quero.');},x:async()=>{await j.fala('dalva','A escolha é da senhora: o álbum, outro igual ou o dinheiro de volta.');}});
 await j.fala('anselmo','E a foto, como fica? São cinco cadeiras e cinco pessoas. Os noivos juntos, claro. Dá para arrumar de quantos jeitos?');
 await j.q('e34q8',{ok:async()=>{await j.fala('anselmo','Quarenta e oito fotos. O fotógrafo vai merecer o dinheiro, afinal.');},x:async()=>{await j.fala('anselmo','Amarre os dois. São quatro peças. E, depois, troque um pelo outro.');}},{marca:'foto'});
 await j.humana('jandira','Dalva gosta da ideia, mas uma agência não é salão de festas. Há segurança, horário e clientes esperando. Ela pede que você proponha um jeito.','Onde vai ser?',[
  {t:'Nas próprias cadeiras, no sábado cedo, com autorização e a agência fechada ao público.',m:'dentro',d:'Propus o casamento nas cadeiras, com autorização e agência fechada.',ef:{cfm:5,conf:4,ener:-3},faz:async()=>{await j.fala('cema','Cinco pessoas, cinco crachás, e eu na porta. O bolo passa pelo detector.');}},
  {t:'Na praça, levando as cinco cadeiras para fora.',m:'fora',d:'Propus levar as cadeiras para a praça.',ef:{conf:5,ener:-2},faz:async()=>{await j.narra('Rubens mede a porta com os braços. As cadeiras passam. Uma de cada vez, e de lado.');}},
  {t:'Em um minuto, no horário normal, quando o painel chamar a 62.',m:'senha',d:'Propus a cerimônia quando o painel chamasse a senha 62.',ef:{conf:6,rst:-2},faz:async()=>{await j.narra('Jandira traduz para Bené. Ele não responde com as mãos. Só olha para o painel.');}}],'festa');
},
async j=>{
 await cena(j,'tarde','15:00','020','Mesa 3');sal(j,'bene');
 await j.titulo('15:00','O papel do chão','Jandira foi experimentar o vestido. Bené voltou sozinho');
 await j.narra('Você se vira para ele, com o rosto à vista, e pergunta por escrito se ele quer um intérprete. Ele prefere escrever. Vocês passam uma folha de um lado para o outro.');
 await j.narra('Bené escreve: “A máquina não errou.”');
 await j.narra('“A minha senha era a 71. A dela era a 62. Uma senhora desistiu de esperar e deixou cair um papel velho, de outro dia. Também era 62. Eu peguei.”');
 await j.narra('“Eu não ouvia o painel. Mas via a moça. Precisava de um motivo para levantar junto.”');
 j.pista('A outra 62','A senha de Bené era a 71. Ele apanhou do chão uma 62 antiga para se levantar junto com Jandira.');
 await j.humana('bene','Ele vira a folha e escreve no verso: “São dez anos contando essa história para todo mundo. O que eu faço?”','O que você escreve?',[
  {t:'“Conte antes. É bonito, e ela merece saber primeiro.”',m:'antes',d:'Aconselhei Bené a contar a verdade antes do casamento.',ef:{conf:5,ener:-1},faz:async()=>{await j.narra('Ele lê, respira e guarda a folha no bolso da camisa, do lado esquerdo.');}},
  {t:'“Conte nos votos. É a melhor parte da história.”',m:'votos',d:'Aconselhei Bené a contar a verdade nos votos.',ef:{conf:5,rst:1},faz:async()=>{await j.narra('Bené ri sem som. Escreve: “E se ela disser não?” Você escreve: “Aí você pega outra senha.”');}},
  {t:'“Isso é seu. Só você sabe se pesa.”',m:'guarda',d:'Disse a Bené que o segredo era dele.',ef:{conf:3,ener:1},faz:async()=>{await j.narra('Ele pensa bastante. Escreve “pesa pouco” e sublinha “pouco”.');}}],'segredo');
},
async j=>{
 await cena(j,'fim','16:40','---','até amanhã');sal(j,'dalva','rubens');
 await j.titulo('16:40','A véspera','Cinco cadeiras limpas');
 await j.fala('dalva','Eles queriam cinco minutos e esperavam ouvir um “não”. Olhe a cara dela quando saiu. Como se explica isso em uma reunião?');
 await j.q('e34q4',{ok:async()=>{await j.fala('dalva','Esperava pouco e recebeu muito. Vou pôr isso no relatório. Com arroz em anexo.');},x:async()=>{await j.fala('dalva','É a conta entre o que se espera e o que se recebe. O preço nem entrou na história.');}});
 await j.fala('rubens','Eu fiz a lista dos convidados que têm loja e não têm conta. Não falei com ninguém! Só fiz a lista.');
 await j.q('e34q5',{ok:async()=>{await j.fala('dalva','Prospecção. Muito bem. E, no casamento, o senhor não prospecta. O senhor come bolo.');},x:async()=>{await j.fala('dalva','Procurar clientes é prospectar. Procurar clientes em casamento é falta de educação.');}});
},
async j=>{
 const f=j.m('festa'),s=j.m('segredo');
 if(f==='fora')await praca(j,'manha','09:00','jandira','bene','teodora');
 else{await cena(j,'manha',f==='dentro'?'08:10':'11:02',f==='dentro'?'---':'062','Mesa 3');sal(j,'jandira','bene');j.poe('teodora',w(8.7),-8.6,-160);}
 await j.titulo(f==='senha'?'11:02':'Sábado',f==='senha'?'Senha sessenta e dois':'O casamento','Todo mundo chegou cedo');
 if(f==='senha')await j.narra('O painel pisca: 062. Duas pessoas se levantam. Depois, a fila inteira.');
 else await j.narra(f==='dentro'?'Cema destranca a porta e finge que não está chorando. O detector apita por causa do bolo.':'As cinco cadeiras estão debaixo do ipê. Uma delas balança, a mesma que balançava lá dentro.');
 await j.narra({antes:'Ele já contou, ontem à noite. Ela faz com as mãos um “seis” e um “dois” e encosta os dois no peito dele.',votos:'Bené conta com as mãos, bem devagar, para ela não perder nada: o papel velho, a 71, o chão. Jandira põe as mãos na boca. Depois, ri.',guarda:'Bené olha para o painel, para ela e para o chão. Não conta. Jandira aperta a mão dele, como quem guarda um lugar.'}[s]);
 await j.fala('jandira','Eu escrevi um discurso. Naíra pôs em inglês para a minha prima.');
 await j.q('e34q7',{ok:async()=>{await j.fala('teodora','Nunca reclamou. É a declaração de amor mais bancária que eu já li.');},x:async()=>{await j.fala('teodora','Se fosse ruim, ela teria reclamado. Ela nunca reclamou. Pense no que isso quer dizer.');}},{marca:'discurso'});
 await j.explora('Fique para o bolo',[
  {id:'jan',npc:'jandira',rot:'Jandira',faz:async()=>{
   await j.fala('jandira','Quer saber um segredo? O papel dele era amarelo. O meu era branco. Eu vi no mesmo minuto.');
   await j.narra(s==='guarda'?'Ela olha para Bené, do outro lado. “Um dia ele me conta. Eu espero. Tenho senha.”':'“Dez anos esperando ele me contar”, ela diz. “Quase perdi a paciência e me casei antes.”');j.ef({conf:5,ener:8});}},
  {id:'ben',npc:'bene',rot:'Bené',livre:1,faz:async()=>{await j.narra('Ele ensina a você o sinal de “obrigado”. Sai da testa, com a mão aberta, e vem na sua direção.');}}]);
 j.fim('A máquina nunca errou. Só ninguém tinha perguntado a ela.');
}]};

/* ================= Caso 15: Sala dos Juros ================= */
EXPEDIENTES[35]={n:35,caso:15,nome:'O ônibus das Ipês',questoes:qs(35,7,1,2,3,4,6,5,8),
resumo:'Sala dos Juros. O time de futebol feminino quer comprar um ônibus usado. Na lata do dinheiro faltam R$ 400,00, e a goleira sabe por quê. Cai: valor presente, SAC, Price, juros simples, divisão proporcional, prazo para reclamar de defeito, concordância e inglês.',
redacao:{tema:'O esporte feminino e a falta de apoio: como mudar o jogo',apoio:['Muitos times de mulheres treinam sem patrocínio, transporte ou campo.','Faltam horários, dinheiro e transmissão.','Proponha medidas para garantir condições iguais.']},
mudou:m=>[{prazo:'Keila contou ao time na sexta, como prometeu. Duas jogadoras já sabiam. Nenhuma tinha perguntado.',junto:'Socorro ouviu tudo sem interromper. Depois, disse que a mãe de goleira também joga no time.',caixa:'A lata ganhou um caderno. Quem precisar, anota. Keila foi a primeira a escrever.'}[m.lata],{assina:'Socorro assinou sozinha. O time assinou outra folha, prometendo não deixá-la sozinha.',associa:'As Ipês viraram associação, com ata e tudo. A goleira é a tesoureira.',aluga:'O time aluga o ônibus nos dias de jogo. Sobrou dinheiro para chuteiras.'}[m.papel]].filter(Boolean),
fontes:[{caso:'O defeito escondido',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 26, II e § 3º.',link:CDC},{caso:'Socorro, Keila e as Ipês',rot:'comum',txt:'Situação inventada. As taxas são só para as contas e não indicam oferta real.'}],
cenas:[
async j=>{
 await praca(j,'manha','09:30','keila','socorro','teodora');
 await j.titulo('Caso 15','O ônibus das Ipês','A praça, antes de abrir. Uma sexta de fevereiro');
 await j.narra('Um ônibus azul, muito cansado, está parado na frente da agência. Tem uma placa de “vende-se” e um passarinho morando no retrovisor.');
 await j.fala('socorro','Socorro. Capitã, tesoureira e, se Deus quiser, motorista. Somos vinte e duas. Vamos aos jogos a pé, de carona ou em cima de caminhão.');
 await j.narra('A goleira segura uma lata de biscoito com as duas mãos. É o caixa do time. Ela não solta a lata nem para dar bom-dia.');
 await j.fala('teodora','Vocês vão fazer rifa com este cartaz? Então me deixem ver o cartaz primeiro.');
 await j.q('e35q7',{ok:async()=>{await j.fala('teodora','“Mais de uma jogadora pagou.” Parece errado e está certo. Gosto de gente assim.');},x:async()=>{await j.fala('teodora','Ache quem faz a ação. Faltaram, venderam-se, chegaram, agradecem. Só uma está em paz.');}},{marca:'cartaz'});
 j.pista('As Ipês','Time de futebol feminino, com vinte e duas jogadoras e uma lata de biscoito como caixa.');
},
async j=>{
 await cena(j,'manha','10:20','002','Juros');jur(j,'socorro','rubens');j.poe('keila',w(-9.7),-21,60);
 await j.titulo('10:20','Quanto custa hoje','A loja só fala em prestação');
 await j.fala('socorro','O homem da loja quer um pagamento daqui a um ano e outro daqui a dois. Perguntei o preço à vista. Ele mudou de assunto.');
 await j.q('e35q1',{ok:async()=>{await j.fala('socorro','Doze mil. Era só dizer. Agora eu sei o que ele não quis dizer.');},x:async()=>{await j.fala('rubens','Traga uma de cada vez para hoje. Depois some. O preço é doze mil.');}},{marca:'avista'});
 await j.fala('rubens','O banco pode emprestar os doze mil, em doze vezes. Pelo SAC, a parcela começa alta e vai descendo. Quer saber onde ela termina?');
 await j.q('e35q2',{ok:async()=>{await j.fala('socorro','Mil e dez. Na última, eu pago dançando.');},x:async()=>{await j.fala('rubens','No fim, deve só mil. O juro é dez. Mil e dez.');}});
 await j.fala('socorro','E a outra, a que é sempre igual? Quanto a gente paga só de juro?');
 await j.q('e35q3',{ok:async()=>{await j.fala('socorro','Setecentos e noventa e quatro. Dá uns trinta bolos de rifa.');},x:async()=>{await j.fala('socorro','Some as doze e tire o que eu peguei. O que sobra é o juro.');}});
},
async j=>{
 await cena(j,'manha','11:20','005','Juros');jur(j,'keila');
 await j.titulo('11:20','A lata','Socorro foi ver os pneus');
 await j.narra('Keila põe a lata na mesa. Conta as notas na sua frente. Conta de novo, como se o dinheiro pudesse ter mudado de opinião.');
 await j.fala('keila','Tem de ter dois mil e trezentos. Tem mil e novecentos. Eu sei onde estão os quatrocentos.');
 await j.fala('keila','Minha mãe precisava de um exame. Era para a mesma semana. Eu ia repor no dia cinco. Aí a oficina onde eu trabalho atrasou o salário.');
 await j.fala('keila','Eu defendo pênalti. Não tenho medo de bola na cara. Disso eu tenho.');
 j.pista('Quatrocentos reais','Keila usou dinheiro da lata para um exame da mãe. Quer repor, mas o salário atrasou.');
 await j.humana('keila','O dinheiro é de vinte e duas pessoas. A lata estava com ela. Socorro volta em dez minutos e vai contar as notas.','O que você diz?',[
  {t:'“Marque um dia para contar ao time, e cumpra. Hoje, diga que a conta não fechou.”',m:'prazo',d:'Aconselhei Keila a marcar um dia para contar tudo ao time.',ef:{conf:3,cfm:2},faz:async()=>{await j.fala('keila','Sexta. Antes do treino. Se eu contar depois, vou jogar mal.');}},
  {t:'“Conte a Socorro agora. Se quiser, eu fico aqui do lado.”',m:'junto',d:'Fiquei ao lado de Keila enquanto ela contava a Socorro.',ef:{conf:6,ener:-4},faz:async()=>{await j.narra('Ela conta. Socorro não diz nada por um tempo. Depois, pergunta pelo resultado do exame, e só depois pelo dinheiro.');}},
  {t:'“Proponha uma regra: quem precisar pega, anota e devolve. E comece por você.”',m:'caixa',d:'Sugeri a Keila que o time criasse uma regra para emergências.',ef:{conf:4,cfm:4},faz:async()=>{await j.fala('keila','Um caderno dentro da lata? Com o meu nome na primeira linha.');await j.narra('Ela escreve o próprio nome. A letra sai firme.');}}],'lata');
},
async j=>{
 await cena(j,'tarde','14:00','011','Juros');jur(j,'socorro','anselmo');j.poe('rubens',w(-8.2),-13.4,-150);j.poe('keila',w(-9.7),-21,60);
 await j.titulo('14:00','Mais dois times','A notícia do ônibus correu mais que o ônibus');
 await j.fala('anselmo','Se guardarem a sobra a juros simples, dois e meio por cento ao mês, para render um quinto levam quanto tempo?');
 await j.q('e35q4',{ok:async()=>{await j.fala('socorro','Oito meses. É um campeonato inteiro e mais as férias.');},x:async()=>{await j.fala('anselmo','Vinte dividido por dois e meio. Oito.');}});
 await j.fala('socorro','O vôlei e o coral querem usar o ônibus também. O vôlei faz duas viagens; o coral, cinco; e nós, três. Como se divide sem briga?');
 await j.q('e35q6',{ok:async()=>{await j.fala('socorro','Mil e oitocentos para nós. O coral paga mais. Também, eles levam cadeira.');},x:async()=>{await j.fala('anselmo','São dez viagens. Cada uma vale seiscentos. Vocês fazem três.');}},{marca:'divide'});
 await j.humana('socorro','Falta decidir quem assina. O time não existe no papel: não tem registro nem conta. Socorro já está com a caneta na mão. Se as outras pararem de pagar, a dívida será só dela.','O que você mostra primeiro?',[
  {t:'O risco de assinar sozinha, por escrito. E, se ela quiser mesmo assim, seguir.',m:'assina',d:'Expliquei a Socorro o risco de assinar sozinha.',ef:{rst:5,cfm:2,conf:1},faz:async()=>{await j.narra('Ela lê a folha do começo ao fim. Assina com o nome completo e, embaixo, desenha uma bola.');}},
  {t:'O caminho para criar uma associação do time antes de comprar.',m:'associa',d:'Mostrei a Socorro o caminho de criar uma associação.',ef:{cfm:6,rst:-3},faz:async()=>{await j.fala('socorro','Estatuto, ata, cartório. É outro campeonato. Mas esse a gente joga junto.');}},
  {t:'A conta de alugar um ônibus só nos dias de jogo.',m:'aluga',d:'Comparei com Socorro a compra e o aluguel do ônibus.',ef:{conf:4,rst:-4},faz:async()=>{await j.fala('rubens','São só três viagens por mês. Alugar sai mais barato. Eu não devia dizer isso às sextas.');}}],'papel');
},
async j=>{
 const p=()=>j.m('papel');
 await cena(j,'manha','10:40','006','Juros');jur(j,'socorro','cema');
 await j.titulo('Quatro meses depois','A fumaça','Uma terça de junho');
 await j.narra(p()==='aluga'?'O ônibus alugado soltou fumaça na estrada. O dono dele, que o comprou na mesma loja, pediu ajuda a Socorro. Ela já sabe onde fica a mesa.':'O ônibus soltou fumaça na subida da serra. O mecânico Marcos abriu o motor e achou uma peça com defeito de fábrica.');
 await j.fala('socorro','A loja diz que o prazo acabou, porque já passaram quatro meses. Mas quem é que ia ver uma peça dentro do motor?');
 await j.q('e35q5',{ok:async()=>{await j.fala('cema','O relógio só começou a andar ontem, com a fumaça. Escreva a reclamação hoje e peça o recibo.');},x:async()=>{await j.fala('cema','Defeito escondido conta de quando aparece. A senhora está no segundo dia, e não no quarto mês.');}},{marca:'motor'});
 await j.narra('A loja trocou a peça na semana seguinte. O passarinho do retrovisor não se mudou.');
},
async j=>{
 const l=j.m('lata'),p=j.m('papel');
 await praca(j,'fim','17:40','naira','socorro','keila');
 await j.titulo('17:40','Fora de casa','Domingo tem jogo a noventa quilômetros');
 await j.fala('naira','A página do time agora é em duas línguas! A Keila escreve, e eu só mexo nas vírgulas.');
 await j.q('e35q8',{ok:async()=>{await j.fala('socorro','Sem desculpas. Foi a frase que mais doeu no time.');},x:async()=>{await j.fala('naira','“Used to” é o que a gente fazia e não faz mais.');}},{marca:'pagina'});
 await j.explora('Antes de elas irem',[
  {id:'kei',npc:'keila',rot:'Keila',faz:async()=>{
   await j.fala('keila',{prazo:'Contei na sexta. Fiquei esperando o grito. Aí a lateral disse: “E a sua mãe, está bem?”',junto:'Socorro nunca mais tocou no assunto. Só passou a perguntar da minha mãe todo dia.',caixa:'O caderno já tem quatro nomes. Todas devolveram. Uma devolveu com um bolo.'}[l]||'Minha mãe está bem. Vai ao jogo.');
   await j.narra('A mãe dela está sentada no primeiro banco do ônibus, com a camisa 1 e uma almofada.');j.ef({conf:4,ener:8});}},
  {id:'soc',npc:'socorro',rot:'Socorro',livre:1,faz:async()=>{await j.fala('socorro',p==='aluga'?'O motorista alugado torce para o outro time. Vai ser uma viagem longa.':'Tirei a carteira de ônibus. A prova foi mais fácil que marcar a centroavante de Serra Alta.');}}]);
 j.fim('As Ipês perderam de dois a um. Mas chegaram na hora.');
}]};

/* ================= Caso 16: O Cofre ================= */
EXPEDIENTES[36]={n:36,caso:16,nome:'Os dois Josés',questoes:qs(36,1,2,3,5,4,6,8,7),
resumo:'O Cofre. O painel chama José Ferreira dos Santos, e dois homens se levantam. Há quinze anos, um recebe as cartas do outro. Cai: LGPD, cadastro de devedores, seguro, poupança, cooperativa de crédito, juros compostos, compreensão de texto e inglês.',
redacao:{tema:'O valor da palavra escrita em um tempo de mensagens rápidas',apoio:['Cartas exigiam espera, espaço e cuidado.','Hoje se escreve mais, e cada texto é mais curto.','Discuta o que se ganhou e o que se perdeu.']},
mudou:m=>[{verdade:'O professor contou tudo no mesmo dia. Zé pediu para ouvir a carta duas vezes.',pasta:'O professor entregou as cartas em uma pasta. Zé levou três noites para ler e não saiu para vender pão em uma delas.',filha:'O professor escreveu primeiro para Rita. Foi ela quem contou ao pai, por telefone, em um domingo.'}[m.conta],{pao:'Todo dia, às seis, chega um pão à porta do professor. A conta vai para o José certo.',carta:'Os dois escrevem para Rita, na mesma folha. Ela diz que reconhece a letra de cada um.',nome:'Os cadastros agora têm uma observação: “Confira a data de nascimento. São dois, e são amigos.”'}[m.depois]].filter(Boolean),
fontes:[{caso:'O dado errado no cadastro',rot:'oficial',txt:'LGPD, art. 18, III.',link:LGPD},{caso:'O aviso do cadastro de devedores',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 43, § 2º.',link:CDC},{caso:'Os dois Josés e Rita',rot:'comum',txt:'Situação inventada. As cartas foram escritas para este jogo. O jogo não recomenda investimento, seguro nem banco.'}],
cenas:[
async j=>{
 await cena(j,'manha','10:05','002','Cofre');cof(j,'ze','josef');
 await j.titulo('Caso 16','Os dois Josés','O Cofre. Uma quinta de julho');
 await j.narra('O painel chama a senha 002. Você lê o nome em voz alta: José Ferreira dos Santos. Dois homens entram juntos na sala.');
 await j.fala('ze','Sou eu. Da padaria.');
 await j.fala('josef','Sou eu. Da escola. Quer dizer, já fui.');
 await j.narra('Os dois se olham. Um tem farinha na sobrancelha. O outro tem uma caneta em cada bolso. Nenhum dos dois parece surpreso.');
 await j.fala('ze','Então é o senhor que recebe a minha conta de luz.');
 await j.fala('josef','E o senhor, as minhas revistas de palavras cruzadas. Voltavam preenchidas.');
 await j.narra('Cema confere cada documento em separado. O endereço do professor está no cadastro do padeiro.');
 await j.q('e36q1',{ok:async()=>{await j.fala('cema','Corrigido. Um cadastro para cada José. Já era tempo.');},x:async()=>{await j.fala('cema','Ele não quer ver nem vender. Quer consertar. É um direito dele.');}},{marca:'cadastro'});
 j.pista('Mesmo nome','Dois clientes se chamam José Ferreira dos Santos. O endereço de um estava no cadastro do outro.');
},
async j=>{
 await cena(j,'manha','10:50','004','Cofre');cof(j,'ze','cema');
 await j.titulo('10:50','O forno negado','O professor foi esperar lá fora, por educação');
 await j.fala('ze','Fui comprar um forno. A moça disse que o meu nome estava sujo. Meu nome tem farinha. Sujo nunca esteve.');
 await j.q('e36q2',{ok:async()=>{await j.fala('ze','Por escrito! Vai ver que escreveram. E a carta foi parar no professor.');},x:async()=>{await j.fala('cema','Tinham de avisar o senhor por escrito, antes de ser uma surpresa no balcão.');}});
 await j.narra('Você vê na tela de quem é a dívida. Não é de Zé. Também não pode dizer a ele de quem é.');
 await j.fala('cema','Vamos pedir a correção, com os documentos do senhor. O resto é informação de outra pessoa, e eu não posso contar.');
 await j.fala('ze','Não precisa. Eu sei fazer conta de um mais um. Só não vou dizer nada a ele.');
 j.pista('A dívida trocada','Zé foi cobrado por uma dívida que não é dele. O banco não pode dizer de quem ela é.');
},
async j=>{
 await cena(j,'manha','11:40','007','Cofre');cof(j,'ze','rubens');
 await j.titulo('11:40','Farinha e contas','Já que Zé está aqui');
 await j.fala('ze','A perua bateu em um poste. O poste está bem. O conserto dela é cinco mil. Tenho seguro, mas falaram em franquia.');
 await j.q('e36q3',{ok:async()=>{await j.fala('ze','Mil e quinhentos meus e o resto deles. O poste não paga nada?');},x:async()=>{await j.fala('rubens','A primeira parte é do senhor. O seguro paga daí para cima.');}});
 await j.fala('ze','Outra. Pus mil na poupança no dia dez e tirei no dia nove. Um mês! E não veio um centavo.');
 await j.q('e36q5',{ok:async()=>{await j.fala('ze','Por um dia? É como tirar o pão do forno um minuto antes.');},x:async()=>{await j.fala('rubens','Faltou o aniversário. A poupança só paga quando o mês se completa.');}},{marca:'aniversario'});
 await j.narra('Quando ele abre a carteira, aparece a foto de uma moça de beca.');
 await j.fala('ze','Rita. Estuda longe. Aos dezessete, brigou comigo e foi embora. Passou meses sem dar notícia. Depois voltou, sozinha, sem eu pedir. Nunca entendi.');
},
async j=>{
 await cena(j,'tarde','14:10','013','Cofre');fundo(j,'josef','anselmo');
 await j.titulo('14:10','O que chegou por engano','O professor pediu para falar em um lugar fechado');
 await j.fala('josef','A dívida é minha. Já desconfiava. Vou pagar hoje. Tenho um dinheiro na cooperativa. Lá eu não sou só cliente, sabia?');
 await j.q('e36q4',{ok:async()=>{await j.fala('anselmo','Dono, com um voto. O senhor e o homem mais rico de lá valem o mesmo na assembleia.');},x:async()=>{await j.fala('anselmo','Quem é associado é dono. E vota uma vez só, tenha muito ou pouco.');}});
 await j.narra('Ele paga. Guarda o recibo. Não se levanta. Põe na mesa um maço de envelopes, presos com elástico de escritório.');
 await j.fala('josef','Isto também chegou por engano. Há quinze anos. São onze cartas de uma menina para o pai. Abri a primeira sem olhar direito o nome. O nome era o meu.');
 await j.fala('josef','Eu devia ter devolvido. Fui à padaria duas vezes. Na segunda, comprei pão. Mas a menina escrevia que, se ninguém respondesse até o Natal, não escreveria mais.');
 await j.narra('Ele tira do bolso uma cópia, feita com papel-carbono. É a resposta que ele mandou.');
 await j.q('e36q6',{ok:async()=>{await j.fala('josef','Pus o número do ônibus embaixo. E o horário. Professor sempre dá o horário.');},x:async()=>{await j.fala('josef','Ela estava longe. O que não tinha ido embora era o resto.');}},{marca:'carta'});
 j.pista('Onze cartas','As cartas de Rita foram para o José errado. Ele respondeu, e ela voltou para casa.');
 await j.humana('josef','Ele abriu cartas que não eram dele e nunca contou. Também foi por causa dele que Rita voltou. Zé está lá fora, comendo o próprio pão.','O que você diz ao professor?',[
  {t:'“Conte hoje. Ele está a vinte passos daqui.”',m:'verdade',d:'Incentivei o professor a contar tudo a Zé no mesmo dia.',ef:{conf:5,ener:-3},faz:async()=>{await j.narra('Ele conta os passos em voz baixa. São dezenove.');}},
  {t:'“Entregue as cartas. Elas contam melhor do que o senhor.”',m:'pasta',d:'Sugeri ao professor entregar as cartas a Zé.',ef:{conf:5,cfm:2},faz:async()=>{await j.narra('Você arranja uma pasta. O professor põe as cartas em ordem de data e, por último, a cópia da dele.');}},
  {t:'“As cartas são de Rita. Pergunte a ela primeiro.”',m:'filha',d:'Lembrei ao professor que as cartas eram de Rita.',ef:{cfm:5,conf:3},faz:async()=>{await j.fala('josef','Tem razão. É a segunda vez que eu ia decidir por ela.');}}],'conta');
},
async j=>{
 const c=j.m('conta');
 await cena(j,'tarde','15:30','019','Cofre');fundo(j,'ze','josef');j.poe('anselmo',w(7.6),-16,40);
 await j.titulo(c==='filha'?'Na semana seguinte':'15:30','Dezenove passos','Dois homens com o mesmo nome');
 if(c==='verdade'){await j.narra('O professor conta tudo de pé, como em uma prova oral. Zé ouve com o pão na mão.');await j.fala('ze','Quinze anos eu achei que ela tinha voltado porque sentiu falta do pão.');}
 else if(c==='pasta'){await j.narra('Zé abre a pasta. Reconhece a letra antes do nome. Senta-se devagar.');await j.fala('ze','Onze. Ela me escreveu onze. E eu dizendo a todo mundo que ela não tinha escrito nenhuma.');}
 else{await j.narra('Rita respondeu ao professor em um dia e ligou para o pai no domingo. Zé chega com a data anotada na mão, a caneta.');await j.fala('ze','Ela me contou. Disse que tem dois pais com o mesmo nome e que um deles escreve melhor.');}
 await j.fala('josef','Eu lhe devo desculpas.');
 await j.fala('ze','O senhor me deve onze cartas. E eu lhe devo uma filha. Não sei fazer essa conta.');
 await j.narra('Ficam em silêncio. Anselmo, que não aguenta silêncio, oferece outra conta.');
 await j.fala('anselmo','O senhor perguntou, de manhã, sobre aquela aplicação para o forno. Dez mil, com um saque no meio do caminho.');
 await j.q('e36q8',{ok:async()=>{await j.fala('ze','Tirei mil, e ele voltou a onze. Esse dinheiro tem saudade de casa.');},x:async()=>{await j.fala('anselmo','Pare no dia do saque. Sobram dez mil. Só então conte o segundo ano.');}},{marca:'saque'});
},
async j=>{
 const c=j.m('conta');
 await praca(j,'fim','17:30','ze','naira','josef');
 await j.titulo('17:30','Um banco para dois','O último pão do dia');
 await j.fala('naira','A Rita me deixou ler o trabalho dela da faculdade! É em inglês. É sobre vocês. Posso?');
 await j.q('e36q7',{ok:async()=>{await j.fala('ze','O homem errado. Está aí, comendo o meu pão.');},x:async()=>{await j.fala('naira','“The wrong man” foi quem recebeu por engano. E foi o único que respondeu.');}},{marca:'rita'});
 await j.humana('ze','Os cadastros estão certos. A partir de amanhã, cada carta vai para o seu dono. Zé olha para o professor e pergunta a você: “E agora, a gente nunca mais se vê?”','O que você sugere?',[
  {t:'Que o professor tome café na padaria.',m:'pao',d:'Sugeri que o professor tomasse café na padaria de Zé.',ef:{conf:5,ener:2},faz:async()=>{await j.fala('ze','Às seis. Se vier às sete, só tem o de ontem.');}},
  {t:'Que os dois escrevam juntos para Rita.',m:'carta',d:'Sugeri que os dois escrevessem juntos para Rita.',ef:{conf:6},faz:async()=>{await j.fala('ze','Eu falo, ele escreve.');await j.fala('josef','Não. O senhor escreve. Eu só ponho o selo.');}},
  {t:'Que ponham um aviso no cadastro, para ninguém mais trocar os dois.',m:'nome',d:'Sugeri uma observação no cadastro dos dois Josés.',ef:{cfm:5,conf:2},faz:async()=>{await j.narra('Os dois ditam o aviso juntos. Discutem dez minutos sobre a palavra “amigos”. Ela fica.');}}],'depois');
 await j.explora('Fique mais um pouco',[
  {id:'jos',npc:'josef',rot:'O professor',faz:async()=>{
   await j.fala('josef','Nunca tive filhos. Tive onze cartas. Eu as lia no Natal.');
   await j.narra(c==='pasta'?'Zé tira a pasta de baixo do braço. Separa a primeira carta e a devolve ao professor. “Esta fica com o senhor.”':'Zé parte o pão ao meio e dá a ele a metade maior. Os dois fingem que são iguais.');j.ef({conf:5,ener:8});}},
  {id:'ze1',npc:'ze',rot:'Zé',livre:1,faz:async()=>{await j.fala('ze','Sabe por que me chamo José? Era o único nome que o meu pai sabia escrever.');}}]);
 j.fim('Amanhã o carteiro vai acertar os dois endereços. Ninguém sabe se isso é uma boa notícia.');
}]};
})();
