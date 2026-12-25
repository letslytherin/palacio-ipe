/* Missões do Edital 1 a 8 (25 a 32): duas em cada sala, uma escolha de conduta em cada uma. */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/',CDC=PL+'leis/l8078compilado.htm';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 cena=async(j,h,hora,a,b)=>{await j.lugar('agencia',h,hora,{seco:true});equipe(j);j.painel(a,b);},
 maq=(j,...l)=>{j.poe('eu',w(-8.6),-3.9,-90);[[-10,-3.7,80],[-9.3,-5,0]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
 jur=(j,...l)=>{j.poe('eu',w(-9),-14.9,-90);[[-10.4,-14.7,90],[-9.6,-13.4,170]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
 sal=(j,...l)=>{j.poe('eu',w(8.6),-5.2,90);[[10,-5.1,-90],[9.4,-3.9,180]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
 cof=(j,...l)=>{j.poe('eu',w(8.2),-14.6,90);[[9.6,-14.4,-90],[9.2,-15.9,-30]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));};
const M=(n,mis,nome,sala,cai,resumo,fontes,mudou,cenas)=>EXPEDIENTES[n]={n,mis,nome,questoes:[1,2,3,4].map(i=>`e${n}q${i}`),resumo:`${sala}. ${resumo} Cai: ${cai}.`,fontes,mudou,cenas};
const inv=(caso,txt)=>({caso,rot:'comum',txt:'Situação inventada. '+(txt||'')});

M(25,1,'O banco no bolso de Celeste','Sala das Máquinas','bancos na era digital, internet e mobile banking, transformação digital e novos modelos de negócio','Dona Celeste ganhou um celular do neto e um conselho ruim do vizinho.',
 [{caso:'Quem autoriza um banco a funcionar',rot:'oficial',txt:'Lei 4.595/1964.',link:PL+'leis/l4595.htm'},inv('Celeste e o celular novo')],
 ()=>['Celeste agora manda fotos do gato para a agência inteira, pelo celular. O saldo, ela olha sozinha.'],[
 async j=>{await cena(j,'manha','09:10','001','Máquinas');maq(j,'celeste','naira');await j.titulo('Missão 1','O banco no bolso de Celeste','Sala das Máquinas. Uma segunda');
  await j.narra('Dona Celeste põe na mesa um celular ainda com a película da fábrica. Embaixo dele, um caderninho.');
  await j.fala('celeste','Meu neto disse que agora o banco mora aqui dentro. O vizinho disse que banco sem porta não é banco.');
  await j.q('e25q3',{ok:async()=>{await j.fala('celeste','Então tem fiscal. Vou contar ao vizinho. Devagar, para durar.');},x:async()=>{await j.fala('naira','O canal muda. A autorização e o fiscal são os mesmos.');}});
  await j.fala('celeste','E no computador da minha neta? É o mesmo banco?');
  await j.q('e25q2',{ok:async()=>{await j.fala('celeste','Um no navegador, outro no bolso. Entendi.');},x:async()=>{await j.fala('naira','O do celular é o mobile. Mobile é o que anda com você.');}});
  j.pista('O caderninho','Celeste anota tudo nele. Até o que não devia.');},
 async j=>{await cena(j,'manha','09:40','001','Máquinas');maq(j,'celeste','naira');await j.titulo('09:40','A página da senha','O caderninho está aberto');
  await j.fala('celeste','A senha está aqui, na letra C, de “cofre”. Digite você, que tem o dedo mais fino.');
  await j.conduta('b25');
  await j.narra('Naíra ajuda Celeste a trocar a senha por uma nova, só dela. A página da letra C vai para o picador de papel.');},
 async j=>{await cena(j,'tarde','14:00','012','Máquinas');maq(j,'rubens','naira');await j.titulo('14:00','Dois jeitos de mudar','Rubens trouxe um relatório');
  await j.fala('rubens','A direção quer saber se o Umbuzeiro já se transformou. Eu respondo com um exemplo.');
  await j.q('e25q1',{ok:async()=>{await j.fala('rubens','Mudar o papel é fácil. Difícil é mudar o caminho.');},x:async()=>{await j.fala('rubens','Trocar papel por PDF ajuda. Mas a pessoa continua andando o mesmo tanto.');}});
  await j.fala('naira','A loja de tecidos da praça agora tem conta e cartão. Virou banco?');
  await j.q('e25q4',{ok:async()=>{await j.fala('naira','A loja põe o nome. O banco põe o banco.');},x:async()=>{await j.fala('rubens','É banco como serviço. A estrutura é alugada.');}});
  await j.narra('No fim da tarde chega uma mensagem de um número novo. É uma foto do gato de Celeste, muito tremida.');
  j.fim('Celeste usa o aplicativo sozinha, com uma senha que só ela sabe.');}]);

M(26,2,'A planilha da festa','Sala das Máquinas','análise de dados, Excel, correio eletrônico e inteligência artificial (tema provável)','A festa da praça precisa de números. Naíra precisa de calma.',
 [{caso:'O cuidado com dados pessoais',rot:'oficial',txt:'Lei Geral de Proteção de Dados, Lei 13.709/2018, art. 6º.',link:PL+'_ato2015-2018/2018/lei/L13709compilado.htm'},inv('A festa e a planilha')],
 ()=>['A festa teve copo para todo mundo. Sobraram sete.'],[
 async j=>{await cena(j,'manha','10:00','004','Máquinas');maq(j,'naira','cema');await j.titulo('Missão 2','A planilha da festa','Sala das Máquinas. Faltam nove dias');
  await j.fala('naira','Tenho o público de cinco festas. Quero saber quanta gente vem na sexta edição.');
  await j.q('e26q1',{ok:async()=>{await j.fala('naira','Preditiva! Parece nome de cartomante.');},x:async()=>{await j.fala('cema','Você quer olhar para a frente. É a preditiva.');}});
  await j.fala('naira','Agora o preço dos copos. Copiei a fórmula e quero ver no que deu.');
  await j.q('e26q2',{ok:async()=>{await j.fala('cema','O cifrão segurou o preço. Bom rapaz, o cifrão.');},x:async()=>{await j.fala('naira','O que tem cifrão fica. O resto desce comigo.');}});
  j.pista('Cinco festas','Os números do passado ajudam a calcular os copos deste ano.');},
 async j=>{await cena(j,'manha','11:00','004','Máquinas');maq(j,'naira','cema');await j.titulo('11:00','O atalho','Naíra achou um site gratuito');
  await j.fala('naira','Este programa de inteligência artificial faz gráfico sozinho. É só colar a planilha.');
  await j.conduta('b26');
  await j.fala('cema','O texto do convite também saiu desse programa. Leu o ano da fundação?');
  await j.q('e26q4',{ok:async()=>{await j.fala('naira','Ele inventou um ano. Com data e tudo. Que coragem.');},x:async()=>{await j.fala('cema','Ele escreve o que parece certo. Quem confere é você.');}});},
 async j=>{await cena(j,'tarde','15:20','019','Máquinas');maq(j,'cema','naira');await j.titulo('15:20','O e-mail','Falta avisar uma pessoa');
  await j.fala('cema','Dalva não recebeu a planilha. A sua mensagem está aí, com o anexo.');
  await j.q('e26q3',{ok:async()=>{await j.fala('cema','Encaminhar. E o anexo foi junto. Obrigada.');},x:async()=>{await j.fala('naira','Se eu respondo, volta para quem me mandou. Tenho de encaminhar.');}});
  await j.narra('Dalva responde em um minuto: “Peçam copos para mais quarenta. Conheço essa praça.”');
  j.fim('A planilha ficou pronta, sem nenhum dado de cliente fora do banco.');}]);

M(27,3,'O papel que o governo assina','O Cofre','títulos do Tesouro, dívida pública, orçamento e preço dos títulos','Lourdes achou um papel antigo dentro de uma máquina de costura e quer entender o que é dívida pública.',
 [{caso:'Quem emite os títulos',rot:'oficial',txt:'Lei Complementar 101/2000, art. 34.',link:PL+'leis/lcp/lcp101.htm'},{caso:'O sigilo da conta de Lourdes',rot:'oficial',txt:'Lei Complementar 105/2001, art. 10.',link:PL+'leis/lcp/lcp105.htm'},inv('O papel na máquina de costura','O jogo não recomenda investimento.')],
 ()=>['O papel antigo está emoldurado na sala de costura. Não vale nada, e é o mais elogiado da casa.'],[
 async j=>{await cena(j,'manha','10:20','003','Cofre');cof(j,'lourdes','anselmo');await j.titulo('Missão 3','O papel que o governo assina','O Cofre. Uma quinta');
  await j.narra('Lourdes desdobra um papel amarelo, com moldura de arabescos. Estava na gaveta de uma máquina de costura comprada em leilão.');
  await j.fala('anselmo','Título público, dos antigos. O governo pegava dinheiro e dava um papel. Hoje é tudo no computador.');
  await j.q('e27q1',{ok:async()=>{await j.fala('lourdes','O Tesouro assina. Bonito nome para quem deve.');},x:async()=>{await j.fala('anselmo','O Banco Central negocia. Quem emite é o Tesouro.');}});
  await j.fala('lourdes','E por que o governo precisa do meu dinheiro?');
  await j.q('e27q3',{ok:async()=>{await j.fala('anselmo','Quando falta, ele pede emprestado. A dívida nasce aí.');},x:async()=>{await j.fala('anselmo','Sem os juros, primário. Com os juros, nominal. Anote no avesso do tecido.');}});
  j.pista('O papel amarelo','Um título antigo do governo. Hoje vale como história.');},
 async j=>{await cena(j,'manha','11:10','003','Cofre');cof(j,'norma','anselmo');await j.titulo('11:10','A vizinha','Lourdes foi ao banheiro. Norma se aproximou');
  await j.fala('norma','Vi que Lourdes guardou o papel com muito cuidado. Ela tem quanto aqui? É só curiosidade. Somos quase irmãs.');
  await j.conduta('b27');},
 async j=>{await cena(j,'tarde','14:10','015','Cofre');cof(j,'lourdes','anselmo');await j.titulo('14:10','Três nomes em uma folha','Ela voltou com um lápis');
  await j.fala('lourdes','Quero saber o que cada nome quer dizer. Comprar, eu decido em casa.');
  await j.q('e27q2',{ok:async()=>{await j.fala('lourdes','O nome já conta o que faz. Devia ser assim com gente.');},x:async()=>{await j.fala('anselmo','IPCA é a inflação. O sinal de mais é a taxa por cima dela.');}});
  await j.fala('lourdes','E se eu precisar vender antes da hora?');
  await j.q('e27q4',{ok:async()=>{await j.fala('anselmo','É uma gangorra. Sobe o juro, desce o preço.');},x:async()=>{await j.fala('anselmo','Ninguém paga o mesmo por um papel que rende menos.');}});
  j.fim('Lourdes saiu com a folha explicada e nenhuma compra. Era o que ela queria.');}]);

M(28,4,'A noite dos bancos','O Cofre','mercado interbancário, câmbio, juros e capital estrangeiro, depósitos no Banco Central','O caixa fecha, e Anselmo conta o que os bancos fazem quando ninguém vê.',
 [{caso:'Quem pode operar câmbio',rot:'oficial',txt:'Lei 14.286/2021, arts. 3º e 19.',link:PL+'_ato2019-2022/2021/lei/l14286.htm'},{caso:'Os depósitos no Banco Central',rot:'oficial',txt:'Lei 14.185/2021.',link:PL+'_ato2019-2022/2021/lei/l14185.htm'},inv('Hannah e os dólares')],
 ()=>['Hannah mandou um cartão-postal. Atrás, escreveu a taxa de câmbio do dia, de brincadeira.'],[
 async j=>{await cena(j,'tarde','15:30','020','Cofre');cof(j,'hannah','cema');await j.titulo('Missão 4','A noite dos bancos','O Cofre. Uma sexta');
  await j.fala('hannah','Oi! Eu tenho mil dólares. Preciso de reais para a festa. Na feira, um homem quis comprar.');
  await j.q('e28q3',{ok:async()=>{await j.fala('hannah','Instituição autorizada. Certo. O homem da feira ficou triste.');},x:async()=>{await j.fala('cema','Mil dólares, só com quem tem autorização do Banco Central.');}});
  await j.fala('hannah','E você? Não quer comprar? Você tem cara de gente séria.');
  await j.conduta('b28');},
 async j=>{await cena(j,'fim','17:10','---','Cofre');cof(j,'rubens','anselmo');await j.titulo('17:10','O dinheiro que viaja','A porta já fechou');
  await j.fala('rubens','Li que os juros subiram e o dólar caiu. O jornal não explicou o porquê.');
  await j.q('e28q2',{ok:async()=>{await j.fala('rubens','Entrou dólar demais, e dólar demais fica barato.');},x:async()=>{await j.fala('anselmo','Quem vem investir vende dólar para comprar real. Siga o dinheiro.');}});
  await j.fala('anselmo','E hoje sobrou no nosso caixa. Vamos emprestar a outro banco até amanhã.');
  await j.q('e28q1',{ok:async()=>{await j.fala('anselmo','CDI. Banco também tem vizinho que pede açúcar.');},x:async()=>{await j.fala('anselmo','Entre bancos, interbancário. Está no nome.');}});},
 async j=>{await cena(j,'fim','17:50','---','até amanhã');cof(j,'anselmo','rubens');await j.titulo('17:50','O cofre maior','Anselmo apaga a luz do corredor');
  await j.fala('anselmo','E se nenhum banco quiser o dinheiro? Existe um cofre maior.');
  await j.q('e28q4',{ok:async()=>{await j.fala('rubens','O Banco Central guarda, paga juros, e a rua fica com menos dinheiro.');},x:async()=>{await j.fala('anselmo','Se está no cofre, não está na rua. É assim que se enxuga.');}});
  j.fim('O caixa fechou certo. O dinheiro que sobrou passou a noite fora e volta amanhã.');}]);

M(29,5,'A dívida da oficina','Sala dos Juros','recuperação de crédito, superendividamento, valor presente e cadastro de devedores','Marcos conserta tudo na cidade, menos a própria conta.',
 [{caso:'A cobrança sem humilhação',rot:'oficial',txt:'Código de Defesa do Consumidor, arts. 42, 43 e 54-A.',link:CDC},inv('Marcos e a oficina','As taxas são só para as contas.')],
 ()=>['Marcos paga o acordo em dia. Na parede da oficina, há um calendário com os meses riscados.'],[
 async j=>{await cena(j,'manha','09:30','002','Juros');jur(j,'marcos','rubens');await j.titulo('Missão 5','A dívida da oficina','Sala dos Juros. Uma terça');
  await j.narra('Marcos põe seis envelopes na mesa. Todos fechados. Um tem marca de graxa.');
  await j.fala('marcos','Eu sei o que está escrito. Por isso não abri.');
  await j.q('e29q2',{ok:async()=>{await j.fala('marcos','Tem nome? Eu achava que era só vergonha.');},x:async()=>{await j.fala('rubens','É superendividamento. Tem nome na lei e tem saída.');}});
  await j.fala('marcos','E quem liga para mim é quem? O gerente?');
  await j.q('e29q1',{ok:async()=>{await j.fala('rubens','A equipe quer receber. E receber é mais fácil quando a conta cabe.');},x:async()=>{await j.fala('rubens','É a recuperação de crédito. A tesouraria nem sabe o seu nome.');}});
  j.pista('Seis envelopes','Marcos não abriu nenhum. Deve mais do que consegue pagar por mês.');},
 async j=>{await cena(j,'manha','10:30','002','Juros');jur(j,'rubens','marcos');await j.titulo('10:30','O telefonema','Rubens deixou uma lista na mesa');
  await j.fala('rubens','Há outro cliente da oficina na lista. É o ajudante de Marcos. Não atende há um mês. Pode cuidar disso?');
  await j.conduta('b29');},
 async j=>{await cena(j,'tarde','14:30','011','Juros');jur(j,'marcos','rubens');await j.titulo('14:30','Pagar antes','Marcos vendeu uma moto parada');
  await j.fala('marcos','Tenho uma parte hoje. Se eu pagar antes, muda alguma coisa?');
  await j.q('e29q3',{ok:async()=>{await j.fala('marcos','Mil certinhos. Os duzentos e dez eram o tempo.');},x:async()=>{await j.fala('rubens','Para voltar no tempo, divida. Tirar dez por cento dá outro número.');}});
  await j.fala('marcos','E o meu nome? Fica sujo para sempre?');
  await j.q('e29q4',{ok:async()=>{await j.fala('marcos','Cinco anos. Prefiro resolver em cinco meses.');},x:async()=>{await j.fala('rubens','No máximo cinco anos no cadastro. Para sempre, não.');}});
  await j.narra('Ele abre os seis envelopes, um por um. Um era propaganda de pneu.');
  j.fim('Marcos saiu com um acordo que cabe no mês e com os envelopes abertos.');}]);

M(30,6,'A van de Josué','Sala dos Juros','juros simples, regra de três, funções e crédito consignado (tema provável)','Josué vai deixar o ônibus e comprar a própria van. As contas vêm primeiro.',
 [{caso:'A venda casada',rot:'oficial',txt:'Código de Defesa do Consumidor, art. 39, I.',link:CDC},inv('A van de Josué','As taxas são só para as contas e não indicam oferta real.')],
 ()=>['A van é azul e se chama “Demorou”. Josué diz que é nome de gente pontual.'],[
 async j=>{await cena(j,'manha','10:10','005','Juros');jur(j,'josue','rubens');await j.titulo('Missão 6','A van de Josué','Sala dos Juros. Uma quarta');
  await j.fala('josue','Dirigi ônibus trinta anos. Agora quero dirigir o que é meu. Primeiro, tenho de pagar meu cunhado.');
  await j.q('e30q1',{ok:async()=>{await j.fala('josue','Duzentos e oitenta e oito. E um almoço, que cunhado cobra por fora.');},x:async()=>{await j.fala('rubens','Ache o juro de um mês. Depois, multiplique por oito.');}});
  await j.fala('josue','A van velha precisa de bancos novos. Prometeram seis pessoas. Vieram quatro.');
  await j.q('e30q2',{ok:async()=>{await j.fala('josue','Quinze dias. Aviso à mulher que são vinte.');},x:async()=>{await j.fala('rubens','Menos gente, mais dias. A conta anda ao contrário.');}});
  j.pista('Trinta anos de ônibus','Josué nunca atrasou uma viagem. Quer começar sem dívida escondida.');},
 async j=>{await cena(j,'manha','11:20','005','Juros');jur(j,'josue','rubens');await j.titulo('11:20','A meta','Falta um seguro para a meta da semana');
  await j.fala('josue','Este papel do empréstimo está bom. Só isso, não é? Não quero mais nada.');
  await j.conduta('b30');},
 async j=>{await cena(j,'tarde','15:00','017','Juros');jur(j,'josue','rubens');await j.titulo('15:00','Duas vans','Enquanto a dele não fica pronta');
  await j.fala('josue','Vou alugar uma por uns dias. Tem duas. Qual é a mais barata?');
  await j.q('e30q3',{ok:async()=>{await j.fala('josue','Passou de quarenta, a primeira. Eu rodo sessenta. Resolvido.');},x:async()=>{await j.fala('rubens','Ache onde as duas empatam. Depois, veja quem cobra menos por quilômetro.');}});
  await j.fala('josue','Meu filho tem carteira assinada. Falaram para ele de um empréstimo que já sai do salário.');
  await j.q('e30q4',{ok:async()=>{await j.fala('josue','Sai antes de ele ver. Vou dizer que pense duas vezes.');},x:async()=>{await j.fala('rubens','Consignado: a parcela sai do salário, com autorização dele.');}});
  j.fim('Josué levou só o que pediu, e entendeu tudo o que assinou.');}]);

M(31,7,'A rampa e o cartaz','Salão do Atendimento','Lei Brasileira de Inclusão, marketing digital, gatilhos mentais e técnicas de vendas','A entrada nova abre hoje, e Naíra escreveu os anúncios.',
 [{caso:'A entrada sem degrau e o atendimento prioritário',rot:'oficial',txt:'Lei 13.146/2015, arts. 3º, 9º e 88.',link:PL+'_ato2015-2018/2015/lei/l13146.htm'},inv('A rampa e os anúncios')],
 ()=>['Pela rampa já passaram três cadeiras de rodas, nove carrinhos de bebê e um piano.'],[
 async j=>{await cena(j,'manha','09:50','---','abre às 10h');sal(j,'dalva','naira');await j.titulo('Missão 7','A rampa e o cartaz','Salão do Atendimento. Inauguração');
  await j.fala('dalva','Tiramos o degrau inteiro. Não foi um remendo. O arquiteto pensou em todo mundo desde o desenho.');
  await j.q('e31q1',{ok:async()=>{await j.fala('dalva','Desenho universal. Demorou cento e dez anos, mas chegou.');},x:async()=>{await j.fala('dalva','Universal: já nasce para todos. Remendo depois é outra coisa.');}});
  await j.fala('naira','E eu fiz vídeos ensinando a montar um orçamento. Duzentas pessoas pediram mais.');
  await j.q('e31q2',{ok:async()=>{await j.fala('naira','Elas vieram sozinhas! Eu só deixei a porta aberta.');},x:async()=>{await j.fala('naira','Inbound. Para dentro. Quem vem é a pessoa.');}});},
 async j=>{await cena(j,'manha','10:25','006','Mesa 1');sal(j,'olga','jussara');await j.titulo('10:25','A primeira a subir','A fila está comprida');
  await j.narra('Jussara chega com uma paciente em cadeira de rodas, que estuda o teto do salão. A paciente se chama Olga e quer abrir uma conta.');
  await j.fala('jussara','Ela fala por ela. Eu só empurro na subida.');await j.fala('olga','E hoje nem isso. Subi sozinha.');
  await j.conduta('b31');},
 async j=>{await cena(j,'tarde','14:40','022','Mesa 1');sal(j,'naira','rubens');await j.titulo('14:40','O cartaz','Naíra quer uma opinião sincera');
  await j.fala('naira','Escrevi “restam três vagas”. São três mesmo. Posso?');
  await j.q('e31q3',{ok:async()=>{await j.fala('naira','Escassez, mas verdadeira. Quando acabar, tiro o cartaz.');},x:async()=>{await j.fala('rubens','Pouco e acabando: é escassez. Só vale se for verdade.');}});
  await j.fala('rubens','Eu também tive um dia bom. Uma cliente trocou o cartão simples por um melhor para ela.');
  await j.q('e31q4',{ok:async()=>{await j.fala('rubens','Up. Um degrau acima. No dia da rampa, veja só.');},x:async()=>{await j.fala('rubens','Trocou por uma versão maior: up. Se levasse outro produto junto, seria cross.');}});
  j.fim('Olga abriu a conta e elogiou o teto. A oficina encheu.');}]);

M(32,8,'A carta sem remetente','Salão do Atendimento','ética e moral, crase, texto em inglês e Pix Automático (tema provável)','Chegou uma caixa com fita dourada, uma carta e nenhuma assinatura.',
 [{caso:'As faltas que levam à justa causa',rot:'oficial',txt:'Consolidação das Leis do Trabalho, art. 482.',link:PL+'decreto-lei/del5452compilado.htm'},{caso:'O Pix Automático',rot:'oficial',txt:'Página do Pix no Banco Central.',link:'https://www.bcb.gov.br/estabilidadefinanceira/pix'},inv('A caixa com fita dourada')],
 ()=>['A caixa voltou para quem mandou, com recibo. A fita ficou. Naíra usou no cabelo por uma semana.'],[
 async j=>{await cena(j,'manha','09:20','---','abre às 10h');sal(j,'teodora','naira');await j.titulo('Missão 8','A carta sem remetente','Salão do Atendimento. Semana da escolha do fornecedor');
  await j.narra('A caixa estava na sua mesa. Tem uma carta por cima, com cinco frases sublinhadas. Teodora já leu. Teodora sempre já leu.');
  await j.fala('teodora','Quem escreveu tem pressa. Acertou uma crase em cinco.');
  await j.q('e32q2',{ok:async()=>{await j.fala('teodora','À diretora. As outras quatro eu risco com prazer.');},x:async()=>{await j.fala('teodora','Troque por “diretor”. “Ao diretor”. Aí cabe o acento.');}});
  await j.fala('naira','Tem um bilhete dentro, em inglês.');
  await j.q('e32q3',{ok:async()=>{await j.fala('naira','Um presente com pedido dentro. Que feio.');},x:async()=>{await j.fala('naira','“Supplier” é fornecedor. Querem ser escolhidos.');}});
  j.pista('A caixa','Um celular novo. Veio de uma empresa que disputa o contrato dos cartazes do banco.');},
 async j=>{await cena(j,'manha','09:50','---','abre às 10h');sal(j,'naira','teodora');await j.titulo('09:50','A fita dourada','Você ajuda a escolher o fornecedor');
  await j.fala('naira','É um celular. Dos caros. Ninguém viu chegar, só nós três.');
  await j.conduta('b32');},
 async j=>{await cena(j,'tarde','14:00','018','Mesa 1');sal(j,'helena','zuleide');await j.titulo('14:00','A conversa com Helena','Ela veio da ouvidoria para um curso');
  await j.fala('helena','“Todo mundo aceita um brinde” é um costume. A minha pergunta é outra: e está certo?');
  await j.q('e32q1',{ok:async()=>{await j.fala('helena','Isso. O costume responde. A ética pergunta.');},x:async()=>{await j.fala('helena','A moral é o costume. A ética é a pergunta sobre ele.');}});
  await j.fala('zuleide','Aproveito a senha: a escola vai receber a mensalidade pelo Pix Automático. As mães querem saber como é.');
  await j.q('e32q4',{ok:async()=>{await j.fala('zuleide','Autoriza uma vez e pode cancelar. Vou pôr no mural.');},x:async()=>{await j.fala('helena','Uma autorização só. A senha nunca sai da mão da mãe.');}});
  j.fim('O fornecedor foi escolhido pelo preço e pela qualidade. Não foi o da fita dourada.');}]);

/* al: alínea do art. 482 da CLT mais próxima; g: 0 leve, 1 grave, 2 gravíssima; q: a falta; x: o que mais a lei diz */
window.CONDUTAS={
b25:{de:'celeste',ctx:'O caderninho está aberto na sua frente, com a senha de Celeste escrita em letra bem redonda.',per:'O que você faz?',certo:'Não olhar, devolver o caderno e deixar que ela digite. Senha é só do cliente.',ops:[
 {ok:1,t:'Fecho o caderno, viro o rosto e peço que ela mesma digite.',r:'Celeste digita com um dedo só. Leva quarenta segundos e termina orgulhosa.'},
 {al:'h',g:0,q:'Usar a senha de um cliente, contra a regra de segurança do banco',t:'Digito a senha para ela, só desta vez, para adiantar a fila.',r:'Funciona. Na semana seguinte, Celeste pede o mesmo a um desconhecido no caixa eletrônico. Achou que podia.'},
 {al:'a',g:2,q:'Tirar dinheiro da conta de um cliente',t:'Digito a senha e faço um Pix de R$ 30 para mim, pela ajuda.',x:'Além de perder o emprego, a pessoa pode responder por crime e tem de devolver o dinheiro.',r:'O extrato de Celeste tem uma linha a mais. Ela lê o extrato todos os dias, com lupa.'}]},
b26:{de:'naira',ctx:'A planilha que Naíra vai colar no site tem uma aba esquecida: nome, CPF e saldo de duzentos clientes.',per:'O que você faz?',certo:'Não pôr dado de cliente em programa de fora. Usar só os números da festa, na ferramenta autorizada.',ops:[
 {ok:1,t:'Paro tudo, tiro a aba dos clientes e faço o gráfico no programa do banco.',r:'O gráfico sai em cinco minutos. Naíra fica olhando a aba, pálida, e agradece.'},
 {al:'h',g:1,q:'Expor dados e saldos de clientes em um programa sem autorização',t:'Deixo colar tudo. É só um gráfico.',x:'O saldo é protegido pela Lei Complementar 105/2001. Quebrar esse sigilo fora dos casos da lei é crime, com reclusão de 1 a 4 anos e multa (art. 10). A LGPD também manda usar só os dados necessários.',r:'O gráfico fica bonito. A lista de duzentas pessoas fica em um computador que ninguém sabe onde é.'},
 {al:'e',g:0,q:'Descuidar dos dados de clientes: a desídia, que é a falta de cuidado no trabalho',t:'Digo “depois a gente vê isso” e vou tomar café, com a planilha aberta.',r:'Quando você volta, um cliente está lendo a tela com muito interesse.'}]},
b27:{de:'norma',ctx:'Norma sorri e chega mais perto do balcão. Diz que não vai contar a ninguém.',per:'O que você responde?',certo:'Não dizer nada sobre a conta, nem confirmar que ela existe, e fazer isso com gentileza.',ops:[
 {ok:1,t:'“Não posso falar da conta de ninguém. Nem da sua eu falaria.”',r:'Norma pensa um pouco. Pela cara dela, a segunda frase foi a que mais agradou.'},
 {al:'h',g:1,q:'Revelar o saldo de um cliente a outra pessoa',t:'Digo o valor baixinho, já que são quase irmãs.',x:'Isso é quebra de sigilo bancário: crime, com reclusão de 1 a 4 anos e multa (Lei Complementar 105/2001, art. 10).',r:'Às duas da tarde, a praça inteira sabe quanto Lourdes tem. Ela fica sabendo pela moça do pão.'},
 {al:'j',g:0,q:'Tratar uma cliente com desrespeito',t:'Digo alto que ela é fofoqueira e que vá cuidar da vida dela.',r:'O sigilo ficou guardado, mas Norma ficou vermelha na frente de todos. As duas coisas importam.'}]},
b28:{de:'hannah',ctx:'Hannah estende o envelope com os mil dólares. Ninguém está olhando.',per:'O que você faz?',certo:'Não negociar por conta própria e levar a cliente à mesa autorizada a operar câmbio.',ops:[
 {ok:1,t:'Recuso e levo Hannah à mesa de câmbio, com a taxa e o recibo.',r:'Ela confere o recibo duas vezes e guarda como lembrança. Diz que é o mais bonito da viagem.'},
 {al:'c',g:1,q:'Fazer negócio por conta própria, em concorrência com o banco',t:'Compro para mim. Já faço isso toda semana, com outros turistas.',x:'Pela Lei 14.286/2021, câmbio é com instituição autorizada. A exceção é a troca eventual, sem ser profissão, de até 500 dólares em espécie, entre pessoas físicas. Mil dólares, toda semana, não cabem nela.',r:'Hannah comenta com a guia, que comenta com o hotel. Na segunda, a auditoria quer ver a sua gaveta.'},
 {al:'e',g:0,q:'Deixar de orientar a cliente, por descaso',t:'Digo que não é comigo e volto a olhar o celular.',r:'Ela vai embora com o envelope na mão, na direção do homem da feira.'}]},
b29:{de:'rubens',ctx:'A lista tem o telefone do ajudante e também o da oficina. Marcos ainda está na sala.',per:'Como você faz a cobrança?',certo:'Falar só com o devedor, em particular, com respeito e com uma proposta.',ops:[
 {ok:1,t:'Ligo para o número dele, falo só com ele e ofereço um acordo.',r:'Ele atende no terceiro toque. Estava esperando que alguém falasse baixo.'},
 {al:'j',g:1,q:'Expor um devedor ao ridículo diante dos colegas de trabalho',t:'Ligo para a oficina e conto a dívida a quem atender, para ele criar vergonha.',x:'O Código de Defesa do Consumidor proíbe expor o devedor ao ridículo ou ameaçá-lo (art. 42). A dívida dele no banco também é coberta pelo sigilo.',r:'Quem atende é o patrão. O ajudante perde a tarde, a paz e quase o emprego.'},
 {al:'e',g:0,q:'Deixar de cumprir uma tarefa e não avisar: a desídia',t:'Guardo a lista na gaveta e não digo nada a Rubens.',r:'A dívida cresce um mês inteiro. A gaveta também não resolveu a de Otílio.'}]},
b30:{de:'josue',ctx:'Falta um seguro para você bater a meta. Josué já está com a caneta na mão e confia em você.',per:'O que você faz?',certo:'Entregar só o que ele pediu. Se oferecer algo, dizer que é opcional e quanto custa.',ops:[
 {ok:1,t:'Confirmo: “É só o empréstimo”. Leio com ele cada valor antes da assinatura.',r:'Josué lê tudo de novo, em voz alta, como quem confere passagem. Depois assina.'},
 {al:'h',g:1,q:'Condicionar o empréstimo à compra de outro produto: a venda casada',t:'Digo que o empréstimo só sai se ele levar o seguro.',x:'O Código de Defesa do Consumidor proíbe a venda casada (art. 39, I).',r:'Ele leva o seguro. Três dias depois, volta com a filha, que estuda para concurso.'},
 {al:'a',g:2,q:'Incluir um produto no contrato sem contar ao cliente: uma fraude',t:'Ponho o seguro no meio das folhas e não falo nada.',x:'Enganar para tirar vantagem é improbidade, que quer dizer desonestidade. Conforme o caso, também pode ser crime.',r:'Josué descobre na primeira parcela. Vinha dizendo a todos que você era de confiança.'}]},
b31:{de:'olga',ctx:'Olga espera ao seu lado. Há doze pessoas na fila, e uma delas suspira alto.',per:'Como você atende?',certo:'Atender com prioridade, falando diretamente com Olga.',ops:[
 {ok:1,t:'Chamo Olga na prioridade e falo com ela, olhando para ela.',r:'“Gostei do teto”, diz Olga. “Agora, a conta.” Jussara vai tomar um café.'},
 {al:'h',g:0,q:'Descumprir a regra do atendimento prioritário',t:'Peço que ela espere a fila andar, para ninguém reclamar.',x:'O atendimento prioritário é direito da pessoa com deficiência (Lei 13.146/2015, art. 9º).',r:'Olga espera quarenta minutos. Decora o teto inteiro. A conta, abre em outro banco.'},
 {al:'b',g:1,q:'Discriminar uma cliente por causa da deficiência',t:'Digo a Jussara que gente assim dá trabalho e que volte com um parente.',x:'Discriminar alguém em razão da deficiência é crime, com reclusão de 1 a 3 anos e multa (Lei 13.146/2015, art. 88).',r:'O salão fica em silêncio. Olga responde por ela mesma, com calma. A resposta sai no jornal.'}]},
b32:{de:'naira',ctx:'A empresa da fita dourada disputa o contrato dos cartazes. Você participa da escolha na sexta.',per:'O que você faz com o celular?',certo:'Recusar, devolver com recibo e contar logo à chefia.',ops:[
 {ok:1,t:'Aviso Dalva, registro e devolvo a caixa com recibo.',r:'Dalva lê o bilhete e tira a empresa da disputa até tudo ser esclarecido. A caixa volta no mesmo dia.'},
 {al:'a',g:2,q:'Aceitar presente de quem disputa um contrato com o banco',t:'Fico com o celular. Um presente não muda o meu voto.',x:'Receber vantagem por causa do trabalho é improbidade. Mesmo que o voto não mude, ninguém mais pode confiar nele.',r:'Na sexta, a empresa ganha por um voto. Na segunda, alguém pergunta de onde veio o seu celular novo.'},
 {al:'e',g:0,q:'Não comunicar à chefia uma tentativa de influência',t:'Devolvo a caixa e não conto a ninguém, para evitar confusão.',r:'A devolução foi certa. O silêncio, não: a mesma caixa aparece na mesa de Rubens no dia seguinte.'}]}
};
})();
