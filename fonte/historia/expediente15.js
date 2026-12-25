/* Casos do Palácio 3 (Sala dos Juros) e 4 (O Cofre). */
(function(){
const w=x=>x+1000,CDC='https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));
/* mesa da frente da Sala dos Juros */
const mesaJ=j=>{j.poe('eu',w(-8.1),-20.28,180,{alt:.57});j.poe('rosa',w(-7.3),-20.28,180,{alt:.57});j.poe('rubens',w(-7.7),-22.1,0);};

/* ================= Caso 3: Sala dos Juros ================= */
EXPEDIENTES[15]={n:15,caso:3,nome:'A moenda de Rosa',questoes:['e15q5','e15q1','e15q7','e15q2','e15q3','e15q4','e15q8','e15q6'],
resumo:'Sala dos Juros. A moenda de Rosa quebrou, a feira é sábado e há quatro jeitos de pagar uma nova. Cai: juros compostos, tabela Price, sistemas de equações, crédito ao consumidor, sentido do texto e inglês.',
redacao:{tema:'Crédito para pequenos negócios: impulso ou armadilha?',apoio:['Uma ferramenta nova pode aumentar a renda.','A parcela vence também nos meses fracos.','Diga que informação deveria vir antes da assinatura.']},
mudou:m=>[{concorrente:'Rosa pegou o crédito na cooperativa. Na semana seguinte, abriu aqui a conta da barraca.',nossa:'Rosa assinou aqui. Paga em dia e não perguntou mais nada.',compare:'Rosa guarda a folha com as propostas na parede da barraca. Já ensinou três feirantes a ler.'}[m.proposta],m.entrada==='ok'?'Na feira, Rosa explica a quem quiser: “tire a entrada antes de fazer a conta”.':''].filter(Boolean),
fontes:[{caso:'As duas propostas',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 54-B: o custo efetivo total deve ser informado antes.',link:CDC},{caso:'A moenda e a cooperativa',rot:'comum',txt:'Situação inventada. As taxas são só para as contas e não indicam oferta real.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:50',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',10.8,18.6,0);j.poe('rosa',9,21.2,150);
 await j.titulo('Caso 3','A moenda de Rosa','Sala dos Juros. Uma quinta de julho');
 await j.narra('A barraca de caldo de cana está muda. Rosa segura uma engrenagem quebrada como quem segura um dente.');
 await j.fala('rosa','Vinte e seis anos moendo cana. Quebrou ontem, no último copo. A feira grande é sábado.');
 await j.fala('rosa','A nova custa dois mil. Eu vendo bem, mas nunca contei direito. Anotei só o total do sábado passado.');
 await j.q('e15q5',{ok:async()=>{await j.fala('rosa','Trinta do grande! Eu jurava que ninguém pedia o grande.');},x:async()=>{await j.fala('rosa','Finja que foi tudo do pequeno e veja o que sobra.');}},{marca:'copos'});
 j.pista('As vendas de Rosa','90 copos no sábado e R$ 540,00. A moenda nova custa R$ 2.000,00 à vista.');
},
async j=>{
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);mesaJ(j);j.painel('004','Juros');
 await j.titulo('10:20','Quatro papéis','Atendimento principal');
 await j.narra('Rosa abre quatro papéis na mesa e põe a engrenagem em cima, para não voarem.');
 await j.fala('rosa','Este é da loja. Mil hoje, mil e cem no mês que vem. O vendedor disse que é “só cemzinho”.');
 await j.q('e15q1',{ok:async()=>{await j.fala('rosa','Dez por cento! Num mês! E ele falou “cemzinho” com aquela cara de neto.');},x:async()=>{await j.fala('rubens','Ela já pagou mil na hora. Sobre o que é o juro, então?');}},{marca:'entrada'});
 await j.fala('rosa','Este veio de um site. A moenda é linda. Mas o papel é estrangeiro.');
 await j.q('e15q7',{ok:async()=>{await j.fala('rosa','Então eles me deixam dormir até março e cobram o sono.');},x:async()=>{await j.fala('rubens','A letra grande é a festa. Leia a pequena.');}});
},
async j=>{
 await j.lugar('agencia','manha','11:10',{seco:true});equipe(j);mesaJ(j);j.poe('anselmo',w(-9.6),-20.9,60);j.painel('004','Juros');
 await j.titulo('11:10','As moedas não mentem','Anselmo veio ver a engrenagem');
 await j.fala('anselmo','Já vi muita gente trocar uma dívida por outra maior porque a parcela era bonita.');
 await j.fala('rosa','E se eu pegar cinco mil de uma vez? Compro a moenda, conserto o telhado da barraca e pago tudo em dois meses.');
 await j.q('e15q2',{ok:async()=>{await j.fala('anselmo','Dois reais a mais do que ela pensava. Dois reais hoje. Deixe passar uns anos e volte aqui.');},x:async()=>{await j.fala('anselmo','O segundo mês não começa do zero. Ele começa de onde o primeiro parou.');}},{marca:'dois'});
 await j.fala('anselmo','Meu cunhado teve uma dívida que subiu dez e depois vinte. Ele somou trinta e dormiu tranquilo.');
 await j.q('e15q3',{ok:async()=>{await j.fala('anselmo','Trinta e dois. Os dois que faltavam acordaram o meu cunhado.');},x:async()=>{await j.fala('anselmo','Foi essa a conta do meu cunhado. Cuidado com ela.');}});
 await j.narra('Rosa olha as pilhas de moedas no meio da sala. A primeira tem duas. A última é mais alta do que ela pensava.');
},
async j=>{
 await j.lugar('agencia','tarde','13:30',{seco:true});equipe(j);fila(j,'cl3');j.painel('016','Juros');
 j.poe('eu',w(-9),-14.9,-90);j.poe('rubens',w(-10.4),-14.7,90);j.poe('naira',w(-9.6),-13.4,170);
 await j.titulo('13:30','Por dentro da parcela','Rosa foi buscar o filho na escola');
 await j.explora('Prepare a proposta com a equipe',[
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('rubens','A nossa proposta é em parcelas iguais. Ela vai perguntar por que a dívida demora a cair no começo. Você explica ou eu explico?');
   await j.q('e15q4',{ok:async()=>{await j.fala('rubens','A parcela é a mesma. Quem muda é o recheio.');},x:async()=>{await j.fala('rubens','Pense na dívida diminuindo. O juro é filho dela.');}});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Achei a proposta da cooperativa, que a Rosa deixou na mesa. O juro deles é maior que o nosso. Ganhamos, né?');
   await j.narra('Você lê as duas até o fim. A do seu banco é a A. A da cooperativa é a B.');
   await j.q('e15q8',{ok:async()=>{await j.fala('naira','Então não ganhamos.');await j.narra('Rubens tira os óculos que ele não usa. É o jeito dele de ficar sem graça.');},x:async()=>{await j.fala('naira','Espere. Tem um segundo número embaixo. Ele junta tudo.');}},{marca:'cet'});
   j.pista('As duas propostas','A da cooperativa sai mais barata para Rosa do que a do banco.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','15:00',{seco:true});equipe(j);mesaJ(j);j.painel('022','Juros');
 await j.titulo('15:00','A caneta','Rosa está pronta para assinar');
 await j.fala('rosa','Pronto. Escolhi vocês. O juro é menor, e eu gosto daqui. Onde eu assino?');
 await j.narra('Rubens olha para você. O quadro de metas fica na sala ao lado, mas dá para sentir.');
 await j.humana('rosa','A proposta do banco é legal e está escrita. A da cooperativa sai mais barata. Rosa não reparou no segundo número. Ela confia em você.','O que você faz?',[
  {t:'Dizer com todas as letras que a da cooperativa sai mais barata.',m:'concorrente',d:'Disse a Rosa que a proposta da cooperativa era melhor para ela.',ef:{conf:8,rst:-5},faz:async()=>{await j.fala('rosa','Você está me mandando para o outro?');await j.narra('Você diz que está mandando ela para a feira de sábado. Ela ri e pega a engrenagem.');}},
  {t:'Entregar a caneta. Ela é adulta, e o papel está claro.',m:'nossa',d:'Deixei Rosa assinar sem comentar a outra proposta.',ef:{rst:6,conf:-6},faz:async()=>{await j.narra('Ela assina devagar, com o nome inteiro. Depois aperta a sua mão com as duas dela.');}},
  {t:'Pôr as duas lado a lado, mostrar o custo total e deixar que ela escolha.',m:'compare',d:'Comparei as duas propostas com Rosa e deixei a escolha com ela.',ef:{conf:5,cfm:4,rst:-2,ener:-4},faz:async()=>{await j.narra('Ela passa o dedo de um número ao outro, três vezes.');await j.fala('rosa','Ninguém nunca me mostrou o de baixo.');}}],'proposta');
},
async j=>{
 const p=j.m('proposta');
 await j.lugar('agencia','manha','09:30',{seco:true});j.painel('---','sábado de feira');
 j.poe('eu',w(5.4),5.6,60);j.poe('rosa',w(6.6),6.7,-60);j.poe('teodora',w(4.8),7.2,40);j.poe('damiao',w(-6.4),6.6,40);
 await j.titulo('Sábado','O primeiro copo','A moenda nova faz menos barulho');
 await j.narra('Na lousa da barraca há uma frase nova. Teodora parou na frente dela e não anda.');
 await j.q('e15q6',{ok:async()=>{await j.fala('teodora','Um promete, o outro cobra. Quatro letras cada. Vou usar na escola.');},x:async()=>{await j.fala('teodora','Troque por “prometo” e escute.');}});
 await j.explora('Rosa guardou um copo para você',[
  {id:'ros',npc:'rosa',rot:'Rosa',faz:async()=>{
   if(p==='nossa'){await j.fala('rosa','O homem da cooperativa passou aqui. Disse que a dele era mais barata. Eu disse que você teria me avisado.');await j.narra('O caldo está doce. Você demora a engolir.');}
   else{await j.fala('rosa','Grande. Por conta da casa. Hoje só tem grande.');await j.narra('Tem limão, gelo e um pouco de orgulho.');}
   j.ef({ener:8});}},
  {id:'dam',npc:'damiao',rot:'Damião',livre:1,faz:async()=>{await j.fala('damiao','A engrenagem velha está segurando a minha lona. Não se joga fora uma coisa que trabalhou 26 anos.');}}]);
 j.fim('A moenda nova rodou das sete ao meio-dia. Saíram 104 copos, 41 do grande.');
}]};

/* ================= Caso 4: O Cofre ================= */
EXPEDIENTES[16]={n:16,caso:4,nome:'A gaveta 212',aviso:'a morte de um pai e uma briga entre irmãos. O tom é de cuidado.',questoes:['e16q1','e16q7','e16q3','e16q4','e16q2','e16q5','e16q8','e16q6'],
resumo:'O Cofre. Dois irmãos que não se falam vêm abrir a gaveta do pai, que era relojoeiro. Cai: produtos bancários, funções da moeda, atendimento, segurança da informação, interpretação de texto e inglês.',
redacao:{tema:'A memória das coisas: o que vale a pena guardar?',apoio:['Alguns objetos têm preço, outros têm história.','Hoje guardamos quase tudo em telas.','Defenda uma ideia sobre o que uma família ou cidade deve preservar.']},
mudou:m=>[{ata:'O envelope entrou na lista da gaveta. Davi leu a lista primeiro e a carta depois.',tempo:'Nanda entregou o envelope às quatro e quarenta. Os dois desceram a rampa juntos.',chamei:'Davi leu a carta ali mesmo, de pé, de costas para todos.'}[m.envelope],m.golpe==='ok'?'Nanda desligou na cara do falso advogado. Cema pediu para ouvir a história duas vezes.':''].filter(Boolean),
fontes:[{caso:'A garantia do dinheiro',rot:'oficial',txt:'Fundo Garantidor de Créditos: até R$ 250 mil por CPF, por instituição ou conglomerado.',link:'https://www.fgc.org.br/'},{caso:'A ligação do falso advogado',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},{caso:'Seu Abel e os filhos',rot:'comum',txt:'Situação inventada. Na vida real, abrir o cofre de quem morreu depende de autorização e das regras do contrato.'}],
cenas:[
async j=>{
 if(await j.aviso('Este caso fala da morte de um pai e de dois irmãos que não se falam. Se preferir, vá direto para as questões.')){j.direto();return;}
 await j.lugar('agencia','manha','10:15',{seco:false});equipe(j);fila(j,'cl3');j.painel('006','Mesa 1');
 j.poe('eu',w(0),-.6,0);j.poe('nanda',w(-.7),1.2,170);j.poe('davi',w(1.1),1.4,-170);
 await j.titulo('Caso 4','A gaveta 212','O Cofre. Chuva de abril');
 await j.narra('Os dois entram juntos e molhados. Só há um guarda-chuva, e está com ela, fechado.');
 await j.fala('nanda','Viemos ver a gaveta do nosso pai. Abel, o relojoeiro. Ele morreu no mês passado. Este é o meu irmão.');
 await j.narra('Davi olha para o relógio da parede. Está certo. Ele parece decepcionado.');
 await j.q('e16q1',{ok:async()=>{await j.narra('Você leva os dois para um canto sem fila e explica cada passo. Nanda abre a mão. A chave deixou uma marca.');},x:async()=>{await j.narra('Nanda aperta a chave. Você respira e recomeça: oferece uma cadeira e fala mais baixo.');}},{marca:'acolhe'});
 j.pista('A chave 212','Gaveta alugada por seu Abel, relojoeiro. Os dois filhos vieram com a autorização do juiz.');
},
async j=>{
 await j.lugar('agencia','manha','10:50',{seco:false});equipe(j);j.painel('006','Cofre');
 j.poe('eu',w(8.2),-15.2,90);j.poe('nanda',w(9.6),-15.1,-90);j.poe('davi',w(12.6),-13.35,180,{alt:.55});j.poe('cema',w(8.9),-16.5,0);
 await j.titulo('10:50','A pressa dos outros','Cema confere a autorização');
 await j.narra('O celular de Nanda toca. Ela põe no viva-voz sem querer. Uma voz de homem, muito educada, dá os pêsames.');
 await j.q('e16q7',{ok:async()=>{await j.narra('Nanda desliga no meio da frase dele. A voz ainda dizia “hoje”.');await j.fala('cema','Eles leem os avisos de falecimento. Eu também leio, para saber quem vai receber a ligação.');},x:async()=>{await j.fala('cema','Ninguém mexeu no celular. Mexeram foi com ela. Isso tem nome.');await j.narra('Nanda desliga. As mãos dela demoram a parar.');}},{marca:'golpe'});
 await j.narra('Cema devolve os papéis. Tudo certo. São precisas duas chaves: a do banco e a do dono.');
},
async j=>{
 await j.lugar('agencia','manha','11:20',{seco:false});equipe(j);j.painel('006','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('nanda',w(9.6),-14.3,-120);j.poe('davi',w(9.4),-15.8,-40);j.poe('anselmo',w(7.6),-16,40);
 await j.titulo('11:20','Duas chaves','A gaveta abre sem barulho');
 await j.narra('Dentro há um caderno, um maço de papéis, três relógios de bolso e uma nota de mil que não vale mais nada.');
 await j.fala('davi','Ele guardava recibo de tudo. Nunca guardou um desenho meu.');
 await j.narra('É a primeira frase dele. Nanda abre o caderno e lê em voz alta, para não responder.');
 await j.q('e16q3',{ok:async()=>{await j.fala('anselmo','Eu me lembro do queijo. Ele trouxe para eu guardar no cofre. Expliquei que não era esse tipo de reserva.');},x:async()=>{await j.fala('anselmo','O que ele queria era trocar. Só que ninguém queria o queijo.');}});
 j.pista('O caderno','Seu Abel anotava cada conserto e como foi pago. Muitos não foram pagos.');
 await j.explora('Ajude os irmãos com os papéis',[
  {id:'nan',npc:'nanda',rot:'Nanda',faz:async()=>{
   await j.fala('nanda','Este CDB paga “100% do CDI”. Cem por cento é tudo, não é? Ele dobrou o dinheiro?');
   await j.q('e16q4',{ok:async()=>{await j.fala('nanda','Ah. Cem por cento de uma coisa que muda. Isso parece o meu pai.');},x:async()=>{await j.fala('nanda','Então eu ainda não entendi. O cem é de quê?');}});}},
  {id:'dav',npc:'davi',rot:'Davi',faz:async()=>{
   await j.fala('davi','E se o banco quebrar antes de resolverem tudo? Perde-se?');
   await j.q('e16q2',{ok:async()=>{await j.fala('davi','Duzentos e cinquenta. Ele sabia. Está anotado aqui: “não passar disso”. E passou.');},x:async()=>{await j.fala('davi','Os dois estão no mesmo banco. Some e veja se cabe.');}},{marca:'fundo'});}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','tarde','13:40',{seco:false});equipe(j);j.painel('015','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('nanda',w(9.6),-14.4,-90);j.poe('davi',8.4,2.7,90,{senta:1});
 await j.titulo('13:40','No fundo da gaveta','Davi foi buscar água');
 await j.narra('Nanda passa a mão no fundo, para ter certeza. Há mais um envelope, colado embaixo. Está escrito: “Para Davi. Sozinho.”');
 await j.fala('nanda','Não tem um para mim.');
 await j.narra('Ela diz isso sem raiva. Parece mais uma conta que ela já tinha feito.');
 await j.fala('nanda','Não conte a ele ainda. Eu entrego. Só me dê um tempo.');
 await j.humana('nanda','Tudo o que sai da gaveta vai para uma lista, que os dois assinam. Davi volta logo. Ele não sabe que o envelope existe.','O que você faz?',[
  {t:'Pôr o envelope na lista agora, como todo o resto.',m:'ata',d:'Registrei o envelope de Davi na lista da gaveta.',ef:{cfm:6,conf:-2},faz:async()=>{await j.narra('Você escreve: “um envelope fechado, para Davi”. Nanda lê a linha e assina em cima do próprio nome, torto.');}},
  {t:'Deixar que ela entregue, desde que seja antes de fechar a lista.',m:'tempo',d:'Dei a Nanda até o fim da tarde para entregar o envelope.',ef:{conf:5,cfm:-2},faz:async()=>{await j.fala('nanda','Até as cinco. Prometo pelo relógio que você quiser.');}},
  {t:'Chamar Davi e deixar que os dois resolvam, com você ao lado.',m:'chamei',d:'Chamei Davi e contei do envelope na frente de Nanda.',ef:{cfm:3,conf:1,ener:-4},faz:async()=>{await j.anda('davi',w(9.2),-15.8);await j.fala('davi','Para mim?');await j.narra('Ele olha primeiro para a irmã. Só depois para o envelope.');}}],'envelope');
},
async j=>{
 const e=j.m('envelope');
 await j.lugar('agencia','tarde','15:30',{seco:true});equipe(j);j.painel('023','Cofre');
 j.poe('eu',w(8.4),-20.6,90);j.poe('nanda',w(9.8),-20.4,-90);j.poe('davi',w(9.6),-21.8,-50);j.poe('teodora',w(8),-21.9,40);
 await j.titulo('15:30','Três relógios','A chuva parou');
 await j.narra('Um relógio tem um cartão em inglês. Foi de um cliente de navio, que nunca voltou para buscar.');
 await j.q('e16q5',{ok:async()=>{await j.fala('davi','Ele parou o relógio na hora em que a filha nasceu. E o pai guardou por trinta anos, parado.');},x:async()=>{await j.fala('davi','Ele não quebrou. Leia o “on purpose”.');}});
 await j.fala('nanda','O segundo está parado também. Sete e dez.');
 await j.narra('Ninguém diz nada por um tempo. Davi nasceu às sete e dez. O terceiro marca quatro e vinte. Nanda se senta.');
 await j.fala('nanda','Quatro e vinte sou eu.');
 j.pista('Os relógios parados','Um marca sete e dez, a hora de Davi. O outro, quatro e vinte, a hora de Nanda.');
 await j.fala('teodora','Vocês vão querer etiquetas. Deixem que eu ajudo. Etiqueta mal escrita dura mais do que gente.');
 await j.q('e16q8',{ok:async()=>{await j.fala('teodora','“Cujo dono.” Sem enfeite no meio.');},x:async()=>{await j.fala('teodora','Há uma posse aí, e há um artigo sobrando.');}});
 if(e!=='ata'&&e!=='chamei')await j.narra('Às quatro e quarenta, Nanda tira o envelope da bolsa e o entrega a Davi. Não diz nada. Ele também não. Mas ele se senta ao lado dela.');
},
async j=>{
 await j.lugar('agencia','fim','17:20',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('nanda',8.4,22.12,0,{senta:1});j.poe('davi',9.8,21.2,-40);j.poe('anselmo',14,22.12,0,{senta:1});
 await j.titulo('17:20','Voltar a andar','A praça ainda pinga');
 await j.narra('Davi abre a carta. Dentro há um desenho de criança, um relógio com braços e pernas. E um bilhete, que ele estende para a irmã ler.');
 await j.q('e16q6',{ok:async()=>{await j.fala('nanda','Ele escreveu “vocês dois”. A carta era sua, mas ele escreveu “vocês dois”.');},x:async()=>{await j.fala('nanda','Não é do relógio que ele está falando.');}},{marca:'bilhete'});
 await j.explora('Eles ainda não foram embora',[
  {id:'dav',npc:'davi',rot:'Davi',faz:async()=>{
   await j.fala('davi','Ele guardou o desenho. Trinta anos numa gaveta de banco. Podia ter me dito. Mas era relojoeiro. Só sabia mexer no que cabia na mão.');
   await j.narra('Ele dá corda no relógio das sete e dez. Nanda dá corda no das quatro e vinte. Levam um tempo para acertar os dois na mesma hora.');j.ef({conf:4,ener:5});}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',livre:1,faz:async()=>{await j.fala('anselmo','Ele consertou o meu quando me casei. Disse: “atrasa dois minutos por ano, igual ao dono”. Nunca acertei. Não quis.');}}]);
 j.fim('A gaveta 212 está vazia e volta para a lista das gavetas livres. Os relógios foram embora andando.');
}]};
})();
