/* Setor de Vendas, parte 2 (43 a 48): missões 7 a 12, todas no Salão do Atendimento. */
(function(){
const w=x=>x+1000,
equipe=(j,fora)=>{Object.entries({dalva:[3.4,.95],cema:[18.6,.95],anselmo:[17,6.3],naira:[9.4,6.35]}).forEach(([i,p])=>fora.includes(i)||j.poe(i,p[0],p[1],0,{senta:1}));},
cena=async(j,h,hora,a,...l)=>{await j.lugar('agencia',h,hora,{seco:true});equipe(j,l);j.painel(a,'Vendas');j.poe('eu',w(8.6),-5.2,90);[[10,-5.1,-90],[9.4,-3.9,180]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
diz=(j,id,t)=>async()=>{await j.fala(id,t);};
const V=(n,ven,nome,cai,resumo,mudou,cenas)=>EXPEDIENTES[n]={n,ven,nome,questoes:[1,2,3,4,5].map(i=>`e${n}q${i}`),resumo:`${resumo} Cai: ${cai}.`,fontes:[{caso:'De onde veio a história',rot:'comum',txt:'Situação inventada. Os conceitos são os que os autores de marketing e de negociação usam e que as bancas cobram.'}],mudou,cenas};

V(43,7,'O bolo de Neide','segmentação, mercado-alvo e posicionamento','Neide quer vender para todo mundo. Rubens pergunta quem é todo mundo.',
 m=>[m.v43==='falta'?'O caderno de Neide ganhou uma folha: “Quem ainda não vem, e por quê”.':'Neide faz dois bolos por semana para o abrigo, com os ovos que sobram da festa.'],[
 async j=>{await cena(j,'manha','09:10','131','neide','naira');await j.titulo('Vendas 7','O bolo de Neide','Setor de Vendas. Uma terça');
  await j.narra('Neide abre um caderno de capa engordurada. Na primeira página está escrito “clientes: todo mundo”.');
  await j.fala('naira','Dona Neide, eu passei a limpo. Pus idade, renda e quantos filhos cada um tem.');
  await j.q('e43q1',{ok:diz(j,'naira','Demográfica. Coube tudo no cadastro.'),x:diz(j,'naira','Idade, renda e filhos são dados demográficos.')});
  await j.fala('neide','Não me serve. A de quarenta anos compra igual à de vinte. O que muda é que uma vem toda sexta.');
  await j.q('e43q2',{ok:diz(j,'neide','Comportamental. Então o meu caderno sabia mais do que eu.'),x:diz(j,'naira','Separar por frequência é olhar o comportamento de compra.')});
  j.pista('O caderno de Neide','“Clientes: todo mundo.” A frase foi riscada hoje.');},
 async j=>{await cena(j,'manha','10:30','137','neide','rubens');await j.titulo('10:30','Três caixas','Rubens trouxe papel de embrulho para desenhar');
  await j.fala('rubens','A doceria da outra rua só faz bolo sem glúten, para quem não pode comer. Mais nada.');
  await j.q('e43q3',{ok:diz(j,'rubens','Concentrada. Todos os ovos na mesma receita.'),x:diz(j,'rubens','Um grupo só: estratégia concentrada.')});
  await j.fala('neide','Eu não. Faço o pequeno para quem mora só, o grande para festa e o simples para quem revende.');
  await j.q('e43q4',{ok:diz(j,'rubens','Diferenciada. Três grupos, três caixas.'),x:diz(j,'rubens','Uma oferta para cada grupo: diferenciada.')});
  await j.humana('neide','Neide olha a lista dos três grupos. Falta gente ali: quem passa na calçada, olha a vitrine e nunca entra.','O que você sugere?',[
   {t:'“Pergunte a eles por que não entram.”',m:'falta',d:'Sugeri a Neide ouvir quem ainda não compra.',ef:{conf:3},faz:diz(j,'neide','Vou perguntar da porta, com um pedaço na mão. Ninguém mente de boca cheia.')},
   {t:'“Cuide bem dos três. E, se sobrar, há quem precise.”',m:'abrigo',d:'Sugeri a Neide focar nos três grupos e doar o que sobrar.',ef:{conf:3},faz:diz(j,'neide','Para o abrigo, eu faço fresco. Sobra é para mim.')}],'v43');},
 async j=>{await cena(j,'tarde','15:20','149','neide','rubens');await j.titulo('15:20','O que dizem dela','Neide lavou as mãos antes de sentar');
  await j.fala('neide','Já sei quem eu atendo. Agora quero que pensem em mim quando a festa é às quatro e o bolo tem de chegar às três.');
  await j.q('e43q5',{ok:diz(j,'neide','Posicionamento. Um lugar na cabeça dos outros. O aluguel é chegar na hora.'),x:diz(j,'rubens','Dividir e escolher você já fez. Ser lembrada por algo é posicionamento.')});
  j.fim('Neide escreveu na caixa nova: “Chega antes da vela.” Chegou.');}]);

V(44,8,'O que não cabe na caixa','características dos serviços, valor percebido e SERVQUAL','Marcos quer pegar um seguro na mão. Naíra traz a pesquisa da semana.',
 m=>[m.v44==='conta'?'A colega de quinta agora troca de lugar com alguém às onze. Ninguém precisou perguntar por quê.':'No quadro da copa há um combinado novo, escrito por todos: olhar, ouvir, explicar.'],[
 async j=>{await cena(j,'manha','09:30','132','marcos','rubens');await j.titulo('Vendas 8','O que não cabe na caixa','Setor de Vendas. Uma sexta');
  await j.fala('marcos','Peça de carro eu ponho na bancada e olho. Esse seguro eu olho onde?');
  await j.q('e44q1',{ok:diz(j,'rubens','Intangível. Por isso eu trouxe a folha, com um exemplo de conserto.'),x:diz(j,'rubens','Não dá para tocar nem provar. É a intangibilidade.')});
  await j.narra('Marcos passa a mão no cabelo, recém-cortado e torto de um lado.');
  await j.fala('marcos','Cortei hoje cedo. Mexi a cabeça na hora errada. A culpa foi metade minha.');
  await j.q('e44q2',{ok:diz(j,'marcos','Inseparável. Eu e o barbeiro fizemos esse corte juntos.'),x:diz(j,'rubens','É feito e consumido na mesma hora, com você ali. É a inseparabilidade.')});
  j.pista('O corte de Marcos','Torto de um lado. Ele também participou.');},
 async j=>{await cena(j,'manha','11:00','140','naira','dalva');await j.titulo('11:00','Segunda e quinta','A pesquisa cabe em duas folhas');
  await j.fala('naira','O mesmo cliente, o mesmo serviço. Na segunda, nota dez. Na quinta, nota quatro.');
  await j.q('e44q3',{ok:diz(j,'dalva','Variabilidade. A nota é de um serviço, mas o dia é de uma pessoa.'),x:diz(j,'dalva','Mudou quem atendeu e mudou o resultado. É a variabilidade.')});
  await j.humana('dalva','A nota quatro foi para uma colega que está com o pai no hospital. Dalva sabe. O cliente, não.','O que você propõe?',[
   {t:'Conversar com ela em particular e dividir as horas mais cheias.',m:'conta',d:'Propus dividir o horário mais cheio com a colega.',ef:{conf:3,ener:-3},faz:diz(j,'dalva','Eu fico das onze ao meio-dia. Depois, é a sua vez.')},
   {t:'Fazer com toda a equipe um combinado simples de atendimento.',m:'todos',d:'Propus um combinado de atendimento, sem expor ninguém.',ef:{cfm:3},faz:diz(j,'dalva','Sem nomes e sem notas na parede. Três palavras bastam.')}],'v44');},
 async j=>{await cena(j,'tarde','14:50','152','naira','dalva');await j.titulo('14:50','A segunda folha','Restam dois comentários');
  await j.fala('naira','Este diz que o banco é mais caro que o outro. A tarifa é igual. Ele ficou uma hora na fila.');
  await j.q('e44q4',{ok:diz(j,'dalva','Tempo. Uma hora dele também é preço.'),x:diz(j,'dalva','O dinheiro foi igual. O que ele gastou a mais foi tempo.')});
  await j.fala('naira','E este fala de Anselmo. “Conhece o assunto e é gentil. Saí confiando.”');
  await j.q('e44q5',{ok:diz(j,'naira','Segurança. Vou ler para ele bem alto, para ele fingir que não ouviu.'),x:diz(j,'dalva','Conhecimento e cortesia que passam confiança: segurança.')});
  j.fim('Anselmo pediu a folha para “conferir a ortografia”. Não devolveu.');}]);

V(45,9,'Da porta ao café','as etapas da venda e o método SPIN','Rubens leva você em uma venda do começo ao fim. Breno tem uma máquina que trava.',
 m=>[m.v45==='nao'?'A cliente do “preciso pensar” voltou por conta própria, com três perguntas anotadas.':'A cliente do “preciso pensar” guardou o seu cartão na carteira, atrás da foto do gato.'],[
 async j=>{await cena(j,'manha','08:50','133','rubens','dalva');await j.titulo('Vendas 9','Da porta ao café','Setor de Vendas. Uma segunda');
  await j.fala('rubens','Hoje vou falar com Breno, da oficina de motos. Já sei o que ele usa, quanto movimenta e que de manhã ele não gosta de conversa.');
  await j.q('e45q1',{ok:diz(j,'rubens','Pré-abordagem. Metade da venda é saber a hora de não ir.'),x:diz(j,'rubens','Já sei quem é o cliente e estou estudando. É a pré-abordagem.')});
  await j.fala('dalva','E, quando ele chegar, nada de folheto na mão. Primeiro, bom dia.');
  await j.q('e45q2',{ok:diz(j,'dalva','Abordagem. O bom dia é de graça e abre a porta.'),x:diz(j,'dalva','O primeiro contato, sem falar de produto: abordagem.')});
  j.pista('A folha de Rubens','No alto, uma anotação: “Breno. Depois das duas. Café sem açúcar.”');},
 async j=>{await cena(j,'tarde','14:10','144','breno','rubens');await j.titulo('14:10','Depois das duas','Breno chegou com graxa até o cotovelo');
  await j.fala('breno','A máquina de cartão trava. Quando trava, o cliente diz que volta amanhã. Amanhã ele não volta.');
  await j.q('e45q3',{ok:diz(j,'breno','Nunca tinha feito essa conta. Agora queria não ter feito.'),x:diz(j,'rubens','Perguntei o que o problema causa. É a implicação.')});
  await j.fala('breno','Está bem, eu troco. Mas, se travar, venho aqui com ela debaixo do braço.');
  await j.q('e45q4',{ok:diz(j,'rubens','Pós-venda. Na sexta eu ligo, antes de você precisar vir.'),x:diz(j,'rubens','Ligar depois de fechar, para ver se está tudo bem, é pós-venda.')});},
 async j=>{await cena(j,'tarde','15:40','151','valdete','rubens');await j.titulo('15:40','Preciso pensar','Valdete segura a bolsa no colo');
  await j.fala('valdete','Gostei do plano. Mas tenho medo de pagar e não usar.');
  await j.q('e45q5',{ok:diz(j,'rubens','Objeção. Ela está me dizendo o que falta explicar.'),x:diz(j,'rubens','É uma dúvida, e não um não. A etapa é a de superar objeções.')});
  await j.humana('valdete','Você explicou tudo. Valdete entendeu, agradeceu e continua em dúvida. A meta do mês está a uma venda de distância.','O que você faz?',[
   {t:'“Leve a folha e pense com calma. O plano continua aqui.”',m:'nao',d:'Deixei Valdete decidir sem pressa.',ef:{conf:4,rst:-2},faz:diz(j,'valdete','É a primeira vez que saio de um banco com menos papel do que esperava.')},
   {t:'“Pelo que me contou, talvez a senhora não precise dele agora.”',m:'sincero',d:'Disse a Valdete que o plano talvez não servisse para ela.',ef:{cfm:3,conf:3},faz:diz(j,'valdete','Então me dê o seu cartão. No dia em que eu precisar, quero falar com quem me disse isso.')}],'v45');
  j.fim('A meta ficou a uma venda de distância. Rubens anotou na folha: “Valdete. Sem pressa.”');}]);

V(46,10,'A sanfona na internet','remarketing, SEO, gatilhos, leads e chamada para ação','Tonho abriu um site para dar aulas de sanfona. Naíra virou a equipe inteira.',
 m=>[m.v46==='exato'?'A página de Tonho diz “23 alunos, contados um a um”. A turma de sábado encheu.':'Na página de Tonho não há número nenhum. Há um vídeo de Vitor errando e rindo.'],[
 async j=>{await cena(j,'manha','10:00','134','tonho','naira');await j.titulo('Vendas 10','A sanfona na internet','Setor de Vendas. Uma quarta');
  await j.fala('tonho','Vitor diz que a minha sanfona está perseguindo ele. Olhou uma vez, e agora ela aparece até na página do futebol.');
  await j.q('e46q1',{ok:diz(j,'naira','Remarketing. Fui eu. Vou diminuir, para não assustar.'),x:diz(j,'naira','É anúncio para quem já visitou: remarketing.')});
  await j.fala('naira','E mexi nos títulos e na velocidade do site. Já aparece na primeira página da busca, sem pagar nada.');
  await j.q('e46q2',{ok:diz(j,'tonho','SEO. Parece nota musical.'),x:diz(j,'naira','Subir nos resultados não pagos é SEO.')});
  j.pista('A sanfona perseguidora','Vitor já viu o anúncio onze vezes.');},
 async j=>{await cena(j,'manha','11:20','143','tonho','naira');await j.titulo('11:20','Duzentas pessoas','Naíra lê a página em voz alta');
  await j.fala('naira','“Mais de duzentas pessoas já aprenderam aqui.” E tem os depoimentos.');
  await j.q('e46q3',{ok:diz(j,'naira','Prova social. Se os outros gostaram, eu quero ver.'),x:diz(j,'naira','É gente comum mostrando que aprovou: prova social.')});
  await j.narra('Tonho olha para o teto e conta nos dedos. Acaba os dedos e começa de novo.');
  await j.humana('tonho','“Duzentas, não. Foram vinte e três. Os outros só ouviram.” A página já está no ar.','O que vocês fazem?',[
   {t:'Trocar agora pelo número certo: vinte e três.',m:'exato',d:'Pedi que a página mostrasse o número verdadeiro.',ef:{cfm:4},faz:diz(j,'tonho','Vinte e três. E um deles toca melhor do que eu. Ponha isso também.')},
   {t:'Tirar o número e deixar só o vídeo de um aluno que concordou.',m:'video',d:'Sugeri tirar o número errado e mostrar um aluno, com autorização dele.',ef:{cfm:3,conf:2},faz:diz(j,'naira','Vitor autorizou. Só pediu para não cortarem o erro do final.')}],'v46');},
 async j=>{await cena(j,'tarde','16:10','155','vitor','naira');await j.titulo('16:10','Quarenta nomes','Vitor veio devolver o boné de Naíra');
  await j.fala('naira','Quarenta pessoas deixaram o e-mail para baixar a partitura. Tonho já quer chamar todas de alunas.');
  await j.q('e46q4',{ok:diz(j,'vitor','Leads. Eu era um. Aí a sanfona me achou na página do futebol.'),x:diz(j,'naira','Mostraram interesse, mas não compraram. São leads.')});
  await j.fala('vitor','E como é que eu marco a aula? Li a página inteira e não achei onde.');
  await j.q('e46q5',{ok:diz(j,'naira','Chamada para ação. Amarelo e grande. Faltava só isso.'),x:diz(j,'naira','É o botão que diz o próximo passo: a chamada para ação.')});
  j.fim('O botão foi ao ar às quatro e meia. O primeiro clique foi da mãe de Vitor, sem querer. Ela marcou mesmo assim.');}]);

V(47,11,'Quem comprou a bicicleta','papéis de compra, fatores do consumidor e etapas da decisão','Seu Otílio quer comprar uma bicicleta para a neta. Todo mundo tem opinião.',
 m=>[m.v47==='duda'?'A bicicleta de Duda é verde. Ninguém na loja teria escolhido o verde.':'A bicicleta chegou com um laço. Duda diz que já sabia desde terça.'],[
 async j=>{await cena(j,'manha','09:40','135','otilio','rubens');await j.titulo('Vendas 11','Quem comprou a bicicleta','Setor de Vendas. Uma quinta');
  await j.fala('otilio','Vim ver se cabe no orçamento. O mecânico falou que a de marcha simples dá menos conserto. Fiquei com isso na cabeça.');
  await j.q('e47q1',{ok:diz(j,'rubens','Influenciador. Não paga, não pedala, e a palavra dele pesa.'),x:diz(j,'rubens','Ele só deu a opinião, e ela pesou. É influenciador.')});
  await j.fala('otilio','E sabe quem começou? A professora. “Duda mora longe. Já pensaram em uma bicicleta?”');
  await j.q('e47q5',{ok:diz(j,'otilio','Iniciadora. Ela começa, e eu pago. A escola sempre foi assim.'),x:diz(j,'rubens','Quem dá a ideia primeiro é o iniciador.')});
  j.pista('Três folhetos','Três bicicletas, uma dobra em cada canto.');},
 async j=>{await cena(j,'manha','10:50','142','otilio','vitor');await j.titulo('10:50','Os tênis de Vitor','Vitor esperava a vez e ouviu tudo');
  await j.fala('vitor','Eu entendo. Este tênis aqui aperta. Comprei porque a turma toda tem.');
  await j.q('e47q2',{ok:diz(j,'vitor','Fator social. E calo pessoal.'),x:diz(j,'otilio','A turma pesou na escolha. Isso é fator social, rapaz.')});
  await j.narra('Otílio abre os três folhetos na mesa. Põe uma moeda em cima do preço, outra do peso e outra da garantia.');
  await j.q('e47q3',{ok:diz(j,'otilio','Avaliação das alternativas. Com moeda, que não voa.'),x:diz(j,'vitor','O senhor já achou as três. Agora está avaliando as alternativas.')});
  await j.humana('otilio','Falta escolher a cor. Otílio quer fazer surpresa, mas não sabe de que cor Duda gosta.','O que você diz?',[
   {t:'“Conte a ela e deixe que escolha. A bicicleta é dela.”',m:'duda',d:'Sugeri que a neta escolhesse a cor.',ef:{conf:3},faz:diz(j,'otilio','Perco a surpresa e ganho a cara dela escolhendo. É um bom negócio.')},
   {t:'“Repare nas coisas de que ela gosta e guarde a surpresa.”',m:'laco',d:'Sugeri que ele observasse a neta e mantivesse a surpresa.',ef:{conf:3},faz:diz(j,'otilio','Ela pintou o meu carrossel inteiro. Se eu não souber a cor, é porque só olhei para os cavalos.')}],'v47');},
 async j=>{await cena(j,'tarde','15:00','150','dalva','otilio');await j.titulo('15:00','O cartaz','Dalva tirou um cartaz da parede');
  await j.fala('dalva','“Crédito fácil.” Um cliente leu e respirou aliviado. A outra leu e segurou a bolsa. O mesmo cartaz.');
  await j.q('e47q4',{ok:diz(j,'dalva','Percepção. Vou trocar “fácil” pelas condições, por escrito.'),x:diz(j,'dalva','Cada um interpretou de um jeito. Isso é percepção.')});
  await j.fala('otilio','Eu li e pensei no meu primeiro carrossel. Paguei em seis anos. Fácil não foi.');
  j.fim('Otílio comprou à vista, com o dinheiro dos feriados. Levou o cartaz velho para forrar a oficina.');}]);

V(48,12,'O preço do carrossel','negociação integrativa, BATNA, ZOPA, ancoragem e interesses','A prefeitura quer o carrossel na praça. Otílio quer um teto para os cavalos.',
 m=>[m.v48==='calar'?'Murilo ainda conta que foi o silêncio mais caro da vida dele. Conta rindo.':'O contrato do carrossel cabe em uma página, e as duas partes sabem ler tudo.'],[
 async j=>{await cena(j,'manha','09:00','136','otilio','rubens');await j.titulo('Vendas 12','O preço do carrossel','Setor de Vendas. Uma segunda, antes da reunião');
  await j.fala('otilio','Se a prefeitura não quiser, a cidade vizinha quer. Já me ligaram duas vezes.');
  await j.q('e48q2',{ok:diz(j,'rubens','A sua BATNA. Não precisa mostrar. Basta saber que tem.'),x:diz(j,'rubens','É o plano para o caso de não haver acordo: a BATNA.')});
  await j.fala('otilio','Por menos de oitocentos eu não monto. E sei que eles pagam até mil, porque saiu no edital da festa.');
  await j.q('e48q3',{ok:diz(j,'rubens','ZOPA. De oitocentos a mil, tem conversa.'),x:diz(j,'rubens','A faixa em que os dois aceitam é a ZOPA.')});
  j.pista('O número de Otílio','Oitocentos. Ele escreveu na palma da mão.');},
 async j=>{await cena(j,'manha','10:15','141','murilo','otilio');await j.titulo('10:15','A reunião','Murilo pôs a pasta da prefeitura na mesa');
  await j.fala('otilio','Mil e duzentos.');
  await j.narra('Ninguém disse bom dia ainda. Murilo faz uma conta e responde novecentos e cinquenta. Não era o número que ele trazia.');
  await j.q('e48q4',{ok:diz(j,'murilo','Ancoragem. O senhor jogou a âncora, e eu amarrei o barco.'),x:diz(j,'murilo','O primeiro número puxou o meu. É a ancoragem.')});
  await j.fala('murilo','Novecentos e cinquenta. Mas a prefeitura não paga adiantado. Já tivemos atração que não apareceu.');
  await j.q('e48q5',{ok:diz(j,'otilio','Então o problema não é o dinheiro. É o medo de eu não vir.'),x:diz(j,'murilo','A regra é a posição. O medo é o interesse.')});
  await j.humana('murilo','Silêncio na mesa. Otílio olha para você. Os dois já disseram o que temem.','O que você faz?',[
   {t:'Espero. Às vezes, o acordo precisa de um minuto quieto.',m:'calar',d:'Deixei o silêncio trabalhar.',ef:{conf:3},faz:diz(j,'murilo','E se metade for paga no dia da montagem, com o carrossel já na praça?')},
   {t:'Proponho escrever em uma folha o que cada um precisa.',m:'folha',d:'Propus anotar os interesses dos dois lados.',ef:{cfm:3},faz:diz(j,'otilio','Eu preciso de um teto. Ele precisa que eu venha. Escreva aí, com letra grande.')}],'v48');},
 async j=>{await cena(j,'tarde','14:30','153','otilio','murilo');await j.titulo('14:30','O galpão','Murilo voltou com uma chave');
  await j.fala('murilo','Há um galpão vazio atrás da biblioteca. O senhor guarda os cavalos lá e abre o carrossel nos feriados.');
  await j.q('e48q1',{ok:diz(j,'otilio','Integrativa. Eu ganhei um teto, ele ganhou os feriados, e os cavalos param de tossir.'),x:diz(j,'murilo','Os dois ganharam. É a integrativa.')});
  await j.narra('Otílio aperta a mão de Murilo. O oitocentos, escrito na palma, passa um pouco para a mão dele.');
  j.fim('Murilo só viu à noite, lavando as mãos. Riu sozinho na pia.');}]);
EXPEDIENTES[47].questoes=['e47q1','e47q5','e47q2','e47q3','e47q4'];EXPEDIENTES[48].questoes=['e48q2','e48q3','e48q4','e48q5','e48q1'];
})();
