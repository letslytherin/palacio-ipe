/* Missões do Edital 9 a 20 (49 a 60). Cada uma trata de uma matéria só, com uma escolha de conduta. */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/',
SALA={Atendimento:['Salão do Atendimento',[8.6,-5.2,90],[10,-5.1,-90],[9.4,-3.9,180]],Juros:['Sala dos Juros',[-9,-14.9,-90],[-10.4,-14.7,90],[-9.6,-13.4,170]],Máquinas:['Sala das Máquinas',[-8.6,-3.9,-90],[-10,-3.7,80],[-9.3,-5,0]],Cofre:['O Cofre',[8.2,-14.6,90],[9.6,-14.4,-90],[9.2,-15.9,-30]]},
/* c = [hora, senha, quem chega, quem ajuda, título, subtítulo] */
cena=async(j,s,n,nome,c,k)=>{await j.lugar('agencia',+c[0].slice(0,2)<12?'manha':'tarde',c[0],{seco:true});Object.entries({dalva:[3.4,.95],cema:[18.6,.95],anselmo:[17,6.3],rubens:[6,6.35],naira:[9.4,6.35]}).forEach(([i,p])=>i===c[2]||i===c[3]||j.poe(i,p[0],p[1],0,i==='rubens'?{}:{senta:1}));j.painel(c[1],s);const P=SALA[s].slice(1);['eu',c[2],c[3]].forEach((q,i)=>j.poe(q,w(P[i][0]),P[i][1],P[i][2]));await (k?j.titulo(c[0],c[4],c[5]):j.titulo('Missão '+(n-40),nome,SALA[s][0]+'. '+c[5]));};
/* passos: ['quem','fala'] | ['.','narração'] | [questão,[quem,ok],[quem,x]] | ['cdt'] | ['pista',nome,texto] */
const M=(n,s,nome,cai,resumo,mudou,fim,cenas,fontes=[])=>EXPEDIENTES[n]={n,mis:n-40,nome,questoes:[1,2,3,4].map(i=>`e${n}q${i}`),resumo:`${SALA[s][0]}. ${resumo} Cai: ${cai}.`,fontes:[...fontes,{caso:'De onde veio a história',rot:'comum',txt:'Situação inventada, com personagens do jogo.'}],mudou:()=>[mudou],
 cenas:cenas.map(([c,...L],k)=>async j=>{await cena(j,s,n,nome,c,k);for(const p of L){if(p[0]==='.')await j.narra(p[1]);else if(p[0]==='cdt')await j.conduta('b'+n);else if(p[0]==='pista')j.pista(p[1],p[2]);else if(typeof p[0]==='number')await j.q(`e${n}q${p[0]}`,{ok:async()=>{await j.fala(...p[1]);},x:async()=>{await j.fala(...p[2]);}});else await j.fala(p[0],p[1]);}if(k===cenas.length-1)j.fim(fim);})};

M(49,'Atendimento','A placa da feira','concordância, crase, “mal” e “mau” e regência','Damião perdeu uma cliente por causa de uma placa. Teodora trouxe uma caneta vermelha.','A placa nova tem três cores e nenhum erro. A cliente voltou só para conferir.','Damião saiu com a placa certa, escrita no papel da mercearia.',[
 [['09:10','004','damiao','teodora','','Uma terça'],['.','Damião põe na mesa uma tábua pintada à mão. Alguém corrigiu a tábua a lápis, com raiva.'],['damiao','Uma cliente leu, riu e comprou na barraca da frente. Fruta minha não é erro de ninguém.'],
  [1,['teodora','As frutas são vendidas. São muitas, então o verbo também vai para o plural.'],['teodora','Troque por “são vendidas”. O plural aparece sozinho.']],['damiao','E o horário? Botei risquinho em tudo, para garantir.'],
  [2,['damiao','Um risquinho só. O resto eu pinto de folha.'],['teodora','“De” pede “a”. “Das” pede “às”. Um puxa o outro.']],['pista','A tábua corrigida','Os riscos a lápis são de Teodora. Ela não aguentou.']],
 [['10:00','009','damiao','naira','A impressora','Naíra teve uma ideia'],['naira','E se a gente imprimisse? Fica mais bonito do que tinta.'],['cdt']],
 [['11:20','012','damiao','teodora','A segunda placa','Damião comprou outra tábua'],['damiao','Quero contar da barraca que caiu. O povo gosta de sofrimento.'],
  [3,['damiao','Mal montada, mas bom feirante. Isso eu assino.'],['teodora','Bem montada, bom feirante. Agora ponha o contrário de cada um.']],['damiao','E uma frase da freguesa mais antiga. Ela disse assim mesmo, mas quero escrito direito.'],
  [4,['teodora','Preferir isto a aquilo. É curto e não tem “do que”.'],['teodora','O “mais” já mora dentro do verbo. Não precisa de outro.']],['.','Damião lê a tábua em voz alta, devagar. No fim, passa a mão por cima, para ver se secou.']]]);

M(50,'Atendimento','A bancada de cedro','compreensão de texto, conjunções, vírgula e sujeito','Seu Otávio recebeu uma carta de um colega de oficina e não sabe se é um presente ou uma despedida.','A bancada está na sala de Otávio. Ele diz que é provisório. Já pôs um vaso em cima.','Otávio respondeu à carta no mesmo dia. Com a vírgula no lugar.',[
 [['09:30','006','otavio','teodora','','Uma quarta'],['.','Seu Otávio desdobra uma folha de papel de embrulho. A letra é grande, e o lápis era de marceneiro.'],['otavio','Trabalhamos juntos vinte e dois anos. Ele nunca me escreveu nem bilhete.'],
  [1,['otavio','Ele nunca soube mentir. Nem por carta.'],['teodora','“Ninguém a reservou.” Ele mesmo desmente a desculpa.']],['otavio','E aqui, quando fala que me dá a bancada?'],
  [2,['otavio','Uma condição. Ele sabe que eu parei de trabalhar.'],['teodora','Dá para trocar por “contanto que”. É uma condição.']],['pista','Papel de embrulho','A carta tem uma mancha de cola no canto.']],
 [['10:15','010','otavio','naira','A folha esquecida','Otávio foi beber água'],['naira','Ele deixou a carta aqui, aberta. Que letra bonita.'],['cdt']],
 [['14:10','021','otavio','teodora','A resposta','Ele voltou com uma folha em branco'],['otavio','Vou copiar a última linha dele, para mostrar que li. Quero a vírgula certa.'],
  [3,['otavio','Uma vírgula depois do meu nome. É como se ele me chamasse da porta.'],['teodora','Ele chama você. Quem é chamado fica separado por vírgula.']],['.','Três dias depois, Otávio aparece com serragem na camisa e um papel na mão.'],['otavio','Escrevi assim: “Chegou ontem, com a chuva, a bancada de Otávio”.'],
  [4,['teodora','Primeiro o verbo, por último a bancada. Você guardou o melhor para o fim.'],['teodora','Pergunte ao verbo o que chegou. Não foi a chuva.']]]]);

M(51,'Atendimento','O aviso no rádio','pronomes, colocação do pronome, concordância e “onde” ou “aonde”','Gilda vai ler no rádio os recados dos ouvintes sobre a agência. Ao vivo, sem borracha.','Gilda agora lê os recados antes de entrar no ar. A audiência reclamou: era mais engraçado antes.','O programa terminou sem erro e sem segredo de cliente no ar.',[
 [['09:40','003','gilda','naira','','Uma quinta'],['.','Gilda espalha papéis na mesa. São recados de ouvintes, escritos em guardanapo, recibo e casca de caixa.'],['gilda','Entro no ar às dez. Se eu errar um pronome, meu primeiro professor me liga.'],
  [1,['gilda','Entregou-lhe. Parece novela de época, e está certo.'],['naira','“À cliente” quer dizer “a ela”. Isso é “lhe”.']],['gilda','Agora os recados. Só um está escrito como manda a norma.'],
  [2,['gilda','Quem, não, já. Vou colar um papel no microfone.'],['naira','“Quem” puxa o “me” para perto. “Não” e “já” também.']],['pista','Os guardanapos','Três recados elogiam Ivo. Dois têm a mesma letra.']],
 [['10:05','003','gilda','naira','No ar','A luz vermelha acendeu'],['gilda','E agora, direto da agência! Dizem que um cliente daqui ganhou um prêmio grande. Quem foi?'],['cdt']],
 [['10:50','008','gilda','teodora','Fora do ar','Teodora ouviu tudo pelo rádio'],['teodora','O programa foi bom. O aviso da porta é que está doendo.'],
  [3,['teodora','Com o artigo, proibida. O cachorro vai ficar de fora com gramática.'],['teodora','Ache o “a” antes de “entrada”. É ele que decide.']],['gilda','Falta a chamada de amanhã. Quero uma pergunta, para prender o ouvinte.'],
  [4,['gilda','Onde fica, aonde vai. Já estou ouvindo a musiquinha.'],['teodora','Ficar é parado. Ir é para algum lugar: aonde.']]]]);

M(52,'Atendimento','O guarda-chuva amarelo','leitura em inglês: motivo, contraste, dedução e verbos com “up”','Hannah perdeu um guarda-chuva e colou um aviso em inglês na porta. Ninguém leu.','O outro guarda-chuva amarelo ainda está no suporte. Cema rega a planta ao lado e cuida dos dois.','O guarda-chuva da avó apareceu, e o aviso ganhou uma versão em português.',[
 [['09:20','005','hannah','naira','','Uma segunda, com sol'],['.','Há um aviso colado na porta, com um desenho de guarda-chuva. O desenho parece um cogumelo.'],['hannah','Perguntaram se eu vendo cogumelos. Naíra, me ajuda a explicar?'],
  [1,['hannah','Minha avó o usava até em dia de sol. Principalmente em dia de sol.'],['naira','“Belonged to my grandmother.” Era da avó dela.']],['hannah','Procurei em todo canto. Escrevi isso também.'],
  [2,['naira','However, nevertheless, but. A família do “mas”.'],['naira','Ela procurou, e ninguém viu. É um contraste.']],['pista','O cogumelo','O desenho do aviso virou figurinha no grupo da agência.']],
 [['11:10','013','cema','naira','Achados e perdidos','Cema abriu o armário'],['cema','Olhe os bolsos do casaco esquecido aí dentro. Às vezes há um nome.'],['cdt']],
 [['15:00','024','hannah','cema','O bilhete de Cema','Ele treinou inglês à noite'],['cema','Escrevi para a senhora. Meu filho corrigiu uma palavra. Só uma.'],
  [3,['hannah','Então alguém está com o meu e não sabe. Isso me consola.'],['cema','“By mistake.” Foi por engano, senhora.']],['.','Na quinta, Hannah entra rindo, com um guarda-chuva amarelo aberto dentro da agência.'],
  [4,['hannah','Atrás da planta! Ele cresceu com ela.'],['cema','“Turn up” é aparecer. E ele apareceu.']]]]);

M(53,'Atendimento','As cartas do outro banco','leitura em inglês: “unless”, comparação, falsos amigos e avisos','Hannah recebeu quatro cartas do banco do país dela e só entendeu a assinatura.','Hannah respondeu às quatro cartas. O banco dela mandou uma quinta, agradecendo.','Hannah atualizou o endereço a tempo. O cartão continua funcionando.',[
 [['10:00','007','hannah','naira','','Uma terça'],['hannah','É inglês, mas é inglês de banco. Eu falo inglês de gente.'],['.','São quatro envelopes. O primeiro tem uma tarja vermelha.'],
  [1,['naira','“Unless” é “se não”. Se você não atualizar, eles bloqueiam.'],['naira','Leia “unless” como “a menos que”. A carta muda toda.']],['hannah','A segunda carta quer que eu escolha onde deixar o dinheiro. Só quero entender o que diz.'],
  [2,['hannah','Paga menos, mas está sempre ali. Conheço gente assim.'],['naira','Depois do “but” vem a vantagem: a qualquer momento.']],['pista','A tarja vermelha','O prazo da primeira carta termina na sexta.']],
 [['10:40','007','hannah','naira','O passaporte','Hannah tem um ônibus para pegar'],['hannah','Vocês precisam do meu passaporte para o cadastro daqui, não é? Fique com ele até amanhã.'],['cdt']],
 [['14:30','019','hannah','teodora','As duas últimas','Teodora se sentou para ouvir'],['teodora','Falsos amigos são a minha parte favorita. Em qualquer língua.'],
  [3,['teodora','“Actually”, na verdade. Quem diria, ele não é daqui.'],['teodora','“Currently” é atualmente. “Actually” é na verdade.']],['hannah','E a última é um aviso. Minha mãe quer ir à agência na sexta, às quatro.'],
  [4,['hannah','Vou dizer a ela que leve o cartão, e não a paciência.'],['teodora','Às quatro, só as máquinas estão funcionando.']]]]);

M(54,'Atendimento','A cidade sem banco','leitura em inglês: “since”, causa, a que a palavra se refere e dedução','Lauro trouxe uma reportagem em inglês sobre uma cidade que perdeu o único banco.','A reportagem está no mural, traduzida por Naíra. Alguém sublinhou a parte da padaria.','Naíra traduziu a reportagem inteira. Lauro pediu uma cópia.',[
 [['09:50','002','lauro','naira','','Uma sexta'],['.','Lauro abre uma revista na página marcada com um recibo. Na foto há uma praça vazia e uma padaria.'],['lauro','A direção mandou ler. Eu li as figuras.'],
  [1,['naira','“Since” é “já que”. O motivo está logo depois.'],['naira','Aqui não é “desde”. A frase conta por que as lojas perderam clientes.']],['lauro','Mas o que a padaria tem a ver com o banco?'],
  [2,['lauro','Quem vai buscar dinheiro longe volta com o pão de lá.'],['naira','“They bought their food there too.” Compravam tudo lá.']],['pista','O recibo na revista','É de uma padaria. Lauro comprou seis pães.']],
 [['10:30','002','lauro','naira','Em voz baixa','Lauro olhou para os lados'],['lauro','Fique entre nós: a direção estuda mudar o horário desta agência. Nada decidido.'],['.','Assim que Lauro se afasta, Valdete se inclina na fila e pergunta o que ele disse.'],['cdt']],
 [['15:10','022','lauro','hannah','O fim da reportagem','Hannah leu por cima do ombro dele'],['hannah','O jornalista entrevistou os mais velhos. Isso é raro.'],
  [3,['hannah','“Those who.” Aqueles que. Minha avó seria um deles.'],['hannah','Quem lê letra pequena? Gente. Os clientes.']],['lauro','E a cidade ficou sem banco para sempre?'],
  [4,['lauro','Uma sala, vários bancos. Cada um no seu dia. Vou levar isso à direção.'],['hannah','“Shared” é compartilhada. Todos usam a mesma sala.']]]]);

M(55,'Juros','O telhado da escola','contagem, lógica, progressão e área','A escola de Zuleide tem uma goteira para cada matéria. O telhado novo começa pelas contas.','O telhado novo não pinga. As crianças sentem falta do balde de Geografia.','O telhado foi encomendado com o número certo de placas.',[
 [['09:15','005','zuleide','rubens','','Uma segunda'],['zuleide','Seis professores querem cuidar da obra. Preciso de dois. E de paz.'],
  [1,['zuleide','Quinze duplas. Vou sortear. Democracia com papelzinho.'],['rubens','Ana e Rui é a mesma dupla que Rui e Ana. Divida por dois.']],['rubens','E o pedreiro? Ele prometeu alguma coisa?'],['zuleide','Prometeu que a aula para se chover. Eu disse que é mentira.'],
  [2,['zuleide','Choveu, e eu dei aula. De galocha.'],['rubens','A promessa só falha se chover e a aula continuar.']],['pista','O balde de Geografia','Há cinco baldes na escola. Cada um tem o nome de uma matéria.']],
 [['10:30','011','otilio','zuleide','O primo da firma','Zuleide deixou três envelopes na mesa'],['.','São três orçamentos fechados. Seu Otílio olha para eles e abaixa a voz.'],['otilio','Meu primo é dono de uma dessas firmas. Se ele soubesse o preço das outras, ajudava a escola.'],['cdt']],
 [['14:20','018','zuleide','rubens','A reunião no pátio','Zuleide trouxe a planta da escola'],['zuleide','Vou pôr cadeiras em leque. Doze na frente, e mais três a cada fileira.'],
  [3,['zuleide','Trinta e nove na última. Vou pedir cadeira à igreja.'],['rubens','Da primeira à décima são nove aumentos, e não dez.']],['zuleide','Falta o telhado em si. A loja vende por placa.'],
  [4,['rubens','Duzentas. E peça a nota fiscal com o número escrito.'],['rubens','Ponha tudo em metros. A placa tem 0,2 metro quadrado.']]]]);

M(56,'Juros','O ônibus das seis','porcentagem, sistema de equações, conjuntos e função','Josué anotou uma semana de viagens em um caderno e quer saber o que o caderno está dizendo.','O caderno de Josué virou gráfico. Ele pendurou ao lado do volante e já decorou.','Josué entregou o relatório com as contas conferidas.',[
 [['09:00','001','josue','rubens','','Uma quarta'],['.','O caderno de Josué tem uma régua de ônibus desenhada em cada página. As colunas são retas como fila de banco.'],['josue','Conto passageiro há trinta anos. Agora me pediram porcentagem.'],
  [1,['josue','Trinta e sete e meio. Meio passageiro é o que dorme no ombro do outro.'],['rubens','Três dividido por oito. Depois, vezes cem.']],['josue','Nesta viagem, entraram quarenta pessoas e cento e noventa e cinco reais. Perdi a conta das inteiras.'],
  [2,['josue','Vinte e cinco. Bate com a minha memória, que é teimosa.'],['rubens','Imagine que todos pagaram meia. O que falta veio das inteiras.']],['pista','O caderno do ônibus','Na margem há nomes: quem fez aniversário, quem mudou de emprego.']],
 [['10:10','008','josue','rubens','Vinte reais','Josué já guardou o recibo'],['.','Josué depositou o dinheiro da semana e saiu do balcão. Ao fechar a gaveta, você conta de novo. Há R$ 20,00 a mais.'],['cdt']],
 [['15:30','020','josue','rubens','As duas linhas','O caderno foi aberto do outro lado'],['josue','Perguntei a quarenta pessoas que linha elas pegam. Uma respondeu “a da vida”. Contei como nenhuma.'],
  [3,['josue','Três. O filósofo e mais dois.'],['rubens','Quem usa as duas linhas foi contado duas vezes. Tire uma.']],['josue','Por último, o tanque. Não quero parar na estrada.'],
  [4,['josue','Quatrocentos quilômetros. Paro antes, por educação.'],['rubens','Primeiro, quantos litros gastou. Depois, os quilômetros.']]]]);

M(57,'Juros','O forno do Zé','juros simples e compostos, SAC e tabela Price','Zé, o padeiro, quer um forno que não apague no meio do pão. As parcelas estão em quatro papéis diferentes.','O forno novo não apaga. Zé ainda acorda às três para conferir.','Zé entendeu as quatro contas antes de assinar qualquer papel.',[
 [['09:30','003','ze','rubens','','Uma terça'],['.','Zé chega com farinha na sobrancelha e quatro papéis dobrados no bolso do avental.'],['ze','Peguei um dinheiro no ano passado, a juro simples. Quero ver se paguei certo.'],
  [1,['ze','Dois mil e trezentos. Paguei certo e dormi mal à toa.'],['rubens','O juro de um mês é sessenta. São cinco meses, mais o que você pegou.']],['ze','Agora me ofereceram dois papéis iguais. Só muda uma palavra.'],
  [2,['rubens','Vinte reais em dois meses. Em dois anos, a palavra pesa mais.'],['rubens','No composto, o juro do primeiro mês também rende juro.']],['pista','Farinha nos papéis','Dá para saber qual papel Zé leu mais vezes.']],
 [['10:40','009','ze','rubens','O campo da renda','Falta preencher o formulário'],['ze','A padaria ganhou menos no mês passado. Você não consegue pôr um número mais alto aí?'],['cdt']],
 [['14:00','016','ze','rubens','Dois jeitos de pagar','Rubens fez duas colunas'],['rubens','No SAC, a parcela começa maior e cai. Veja a quarta.'],
  [3,['ze','Cai um pouco por mês. Que nem pão depois do almoço.'],['rubens','Antes da quarta, ele pagou três. O juro é sobre o que falta.']],['ze','E na Price, a parcela é igual. Então por que a dívida não cai igual?'],
  [4,['ze','Cem é do juro. Quatrocentos são meus.'],['rubens','Primeiro o juro sobre a dívida. O resto da parcela abate.']]]],
 [{caso:'As taxas das contas',rot:'comum',txt:'Foram escolhidas para treino. Não são oferta nem taxa real.'}]);

M(58,'Máquinas','A súmula das Ipês','Excel, Word, Linux e PowerPoint','O campeonato acabou, e a liga quer o relatório das Ipês até as cinco da tarde.','O relatório foi aceito. Socorro mandou emoldurar o slide 7.','O relatório saiu às dezesseis e cinquenta e oito.',[
 [['13:10','015','socorro','naira','','Uma segunda'],['socorro','A liga quer gols, nomes e fotos. Eu quero almoçar. São treze e dez.'],['naira','Primeiro, os gols. A liga pede o segundo melhor jogo. Ninguém sabe por quê.'],
  [1,['socorro','Sete. Foi o jogo em que Keila fez gol de goleira.'],['naira','O 2 do fim quer dizer “o segundo da fila”.']],['naira','Agora o nome do time, em destaque.'],
  [2,['socorro','Negrito. Bem escuro, para verem de longe.'],['naira','No Word em português, N é de negrito.']],['pista','O relógio da parede','Está cinco minutos adiantado. Naíra sabe. Socorro não.']],
 [['14:00','017','socorro','naira','O computador aberto','Naíra saiu correndo para buscar as fotos'],['.','A tela de Naíra ficou aberta, com o usuário dela. Falta mandar um e-mail à liga.'],['cdt']],
 [['16:20','029','keila','naira','O computador da liga','Keila trouxe uma máquina velha'],['keila','A liga só aceita os arquivos nesta máquina. Ela tem uma tela preta que pisca.'],
  [3,['naira','Criou a pasta e não disse nada. No terminal, silêncio é elogio.'],['naira','“Make directory”, criar pasta: mkdir.']],['.','No meio da apresentação, a luz pisca e volta. Naíra respira fundo e abre o arquivo no slide 7.'],
  [4,['keila','Direto no sete. Ninguém percebeu.'],['naira','F5 volta ao começo. Com Shift, continua daqui.']]]]);

M(59,'Cofre','O anel de Valdete','CVM, penhor, Conselho Monetário Nacional e mercado de capitais','Valdete tem um anel de ouro, um anúncio de jornal e muitas perguntas.','Valdete ficou com o anel e com a explicação. O anúncio, ela usou para embrulhar um copo.','Valdete saiu sabendo mais do que o anúncio contava.',[
 [['09:45','004','valdete','anselmo','','Uma quinta'],['.','Valdete abre o jornal no balcão. O anúncio promete uma fatia de uma fábrica de joias.'],['valdete','Aqui diz que eu posso ser dona de um pedaço. Quem garante que isso não é conversa?'],
  [1,['anselmo','A CVM. Garantir lucro, ninguém garante. Ela cuida das regras.'],['anselmo','Ações são valores mobiliários. O nome da fiscal já diz.']],['valdete','E por que a fábrica não pede dinheiro ao banco, como todo mundo?'],
  [4,['valdete','Então ela não quer credor. Quer sócio.'],['anselmo','Vendeu ações, foi ao mercado de capitais.']],['pista','O anúncio','A palavra “risco” está no rodapé, em letra de formiga.']],
 [['10:30','004','valdete','anselmo','A pergunta difícil','Valdete dobrou o jornal'],['valdete','Você, que trabalha em banco: se eu comprar essas ações, eu ganho?'],['cdt']],
 [['14:40','017','valdete','anselmo','O anel','Ela tirou o anel e pôs no balcão'],['valdete','Minha tia entregou um anel destes e pegou dinheiro emprestado. Depois pagou e teve o anel de volta. Que nome tem isso?'],
  [2,['valdete','Penhor. E eu a vida toda achando que era vergonha.'],['anselmo','A coisa ficou com quem emprestou. É o penhor.']],['valdete','Última pergunta. Quem manda em todos vocês?'],
  [3,['anselmo','O conselho dá o rumo, e a Fazenda preside. Eu só carimbo.'],['anselmo','Fazenda, Planejamento e Banco Central. Quem preside é a Fazenda.']]]],
 [{caso:'O que a CVM fiscaliza',rot:'oficial',txt:'Lei 6.385/1976, art. 8º.',link:PL+'leis/l6385compilada.htm'},{caso:'O penhor',rot:'oficial',txt:'Código Civil, art. 1.431.',link:PL+'leis/2002/l10406compilada.htm'},{caso:'O conselho',rot:'oficial',txt:'Lei 9.069/1995, art. 8º.',link:PL+'leis/l9069.htm'},{caso:'O anúncio das ações',rot:'comum',txt:'O jogo não recomenda investimento.'}]);

M(60,'Cofre','A feira sem troco','Pix, fintechs, criptomoedas e open finance','A feira quase não usa mais moeda. Edilson e Damião querem saber para onde o dinheiro foi.','Edilson pôs um cartaz na lotérica: “Pix errado não é golpe. Golpe não é Pix errado”.','Edilson saiu com quatro respostas e um cartaz para escrever.',[
 [['09:20','006','edilson','naira','','Uma sexta, véspera de feira'],['edilson','Dois clientes no mesmo dia. Um digitou o valor errado. O outro caiu em um golpe. Os dois querem o tal do MED.'],
  [1,['edilson','Só o do golpe. O outro vai ter de conversar com quem recebeu.'],['naira','O MED é para fraude ou falha do banco. Engano nosso, não.']],['edilson','E um sobrinho meu empresta dinheiro por um site, para gente que nunca viu.'],
  [2,['naira','SEP, entre pessoas. O site só faz a ponte.'],['naira','O dinheiro não é do site. É de uma pessoa para outra: SEP.']],['pista','A gaveta de moedas','Edilson ainda guarda uma. Diz que é para o dia em que a luz acabar.']],
 [['10:50','012','damiao','naira','Um agradecimento','Damião chegou da feira'],['damiao','Você me salvou daquela conta falsa no mês passado. Tome cinquenta reais. É de coração.'],['cdt']],
 [['11:40','016','damiao','edilson','O caderno de todos','Os dois ouviram a mesma notícia'],['damiao','O rádio falou de “blockchain”. Entendi “bloco” e “quem”.'],
  [3,['damiao','Um caderno que todo mundo tem igual. Na feira, isso evitava muita briga.'],['edilson','É o registro, Damião. Com cópia em muitos computadores.']],['edilson','E eu deixei um banco ver os meus dados no outro. Agora me arrependi.'],
  [4,['edilson','Então cancelo hoje. Quem abriu a porta pode fechar.'],['damiao','O dado é seu. Você deu a licença, você tira.']]]],
 [{caso:'O MED do Pix',rot:'oficial',txt:'Banco Central: Pix.',link:'https://www.bcb.gov.br/estabilidadefinanceira/pix'},{caso:'As fintechs de crédito',rot:'oficial',txt:'Banco Central: fintechs.',link:'https://www.bcb.gov.br/estabilidadefinanceira/fintechs'}]);

const ok=(t,r)=>({ok:1,t,r}),X=(al,g,q,t,r,x)=>({al,g,q,t,r,...(x?{x}:{})}),C=(de,ctx,per,certo,...ops)=>({de,ctx,per,certo,ops}),SIG='O sigilo bancário é protegido pela Lei Complementar 105/2001. Quebrar esse sigilo fora dos casos da lei é crime, com reclusão de 1 a 4 anos e multa (art. 10).';
Object.assign(window.CONDUTAS,{
b49:C('damiao','A impressora colorida do banco está livre. Damião precisa de quarenta cartazes.','O que você faz?','Não usar material do banco para fins particulares e indicar outro caminho.',
 ok('Explico que a impressora é do banco e indico a papelaria da praça.','A papelaria faz os quarenta por um cacho de bananas e um preço justo.'),
 X('h',0,'Usar material do banco para fim particular','Imprimo os quarenta. O papel já está ali mesmo.','A tinta acaba no meio do contrato de outra cliente. O contrato sai verde.'),
 X('a',2,'Vender, em proveito próprio, impressões feitas com material do banco','Imprimo e cobro R$ 40,00 dele, por fora.','Damião paga e pede recibo. Você não tem o que escrever no recibo.','Usar o que é da empresa para ganhar dinheiro escondido pode levar a outros processos, além da perda do emprego.')),
b50:C('otavio','A carta está aberta sobre a mesa. Otávio está de costas, no bebedouro.','O que você faz?','Dobrar a carta sem ler nem copiar e devolvê-la ao dono.',
 ok('Dobro a folha sem ler e entrego a ele.','Otávio guarda a carta no bolso da camisa e abotoa.'),
 X('b',1,'Fotografar e espalhar uma carta particular de cliente','Tiro uma foto e mando no grupo da agência. É bonita demais.','Às onze, alguém recita a carta no café. Otávio estava na porta.','A carta é particular. Divulgar o que ela diz pode gerar processo e indenização.'),
 X('e',0,'Deixar um documento de cliente sem cuidado','Deixo ali mesmo e chamo o próximo da fila.','O próximo da fila apoia o café em cima da despedida de um amigo.')),
b51:C('gilda','O microfone está na sua frente. Você sabe quem ganhou o prêmio, porque atendeu a pessoa.','O que você diz no ar?','Não confirmar nem negar nada sobre clientes, com educação.',
 ok('“Não falo de cliente, Gilda. Mas falo do horário da agência.”','Gilda ri no ar. Três ouvintes ligam para saber o horário.'),
 X('h',1,'Revelar no rádio a situação financeira de um cliente','Digo o primeiro nome. Só o primeiro.','A cidade tem um Agenor. Na saída, há dezessete pessoas na porta dele.',SIG),
 X('j',0,'Ofender uma pessoa em serviço','“Que pergunta ridícula, Gilda. Vá trabalhar.”','O segredo ficou guardado. O programa inteiro ouviu o resto.')),
b52:C('cema','No bolso do casaco esquecido há uma nota de R$ 100,00 e nenhum nome.','O que você faz?','Registrar o que foi achado, com testemunha, e guardar no lugar próprio.',
 ok('Mostro a Cema, anotamos o valor e guardamos no cofre dos achados.','No dia seguinte, um senhor descreve o casaco, o bolso e a nota. Leva os três.'),
 X('a',2,'Ficar com dinheiro esquecido por um cliente','Guardo a nota no meu bolso. Ninguém viu.','O dono volta e pergunta pela nota. A câmera do corredor também tinha uma resposta.','Ficar com coisa perdida que se achou também pode ser crime, a apropriação de coisa achada (Código Penal, art. 169).'),
 X('e',0,'Não registrar um valor encontrado na agência','Devolvo a nota ao bolso e fecho o armário, sem avisar.','Na sexta, a nota não está mais lá. Ninguém sabe dizer quando sumiu.')),
b53:C('hannah','Hannah estende o passaporte. O ônibus dela sai em dez minutos.','O que você faz?','Fazer a cópia no sistema do banco, na hora, e devolver o documento.',
 ok('Digitalizo no sistema do banco agora e devolvo o passaporte.','Leva dois minutos. Hannah corre e pega o ônibus, com o passaporte.'),
 X('h',1,'Guardar cópia de documento de cliente em aparelho particular','Tiro uma foto com o meu celular. Amanhã passo para o sistema.','No domingo, a foto aparece misturada com as da sua família, na televisão da sala.','A Lei Geral de Proteção de Dados manda guardar dados pessoais com segurança (Lei 13.709/2018, art. 46).'),
 X('e',0,'Reter um documento de cliente sem necessidade','Fico com o passaporte na gaveta até ela voltar.','O hotel pede o passaporte às dez da noite. A agência abre às dez da manhã.')),
b54:C('lauro','Valdete espera a resposta. Atrás dela, a fila fez silêncio.','O que você responde?','Não divulgar assunto interno e indicar o canal oficial.',
 ok('“Não posso falar de assunto interno. O que mudar, a agência avisa na porta.”','Valdete diz que já imaginava. A fila volta a reclamar do calor.'),
 X('h',1,'Divulgar um assunto interno e confidencial','Conto que o horário vai mudar, mas peço segredo.','À tarde, há um abaixo-assinado contra uma mudança que ninguém decidiu.'),
 X('j',0,'Tratar uma cliente com desrespeito','Digo que ela é curiosa demais para a idade.','Valdete não ficou sabendo do horário. Ficou sabendo de você.')),
b55:C('otilio','Os três envelopes estão lacrados. Zuleide volta em dois minutos.','O que você faz?','Não abrir os envelopes nem passar o preço das concorrentes a ninguém.',
 ok('Digo que não e guardo os envelopes até Zuleide voltar.','Otílio coça a barba e diz que o primo sempre foi apressado.'),
 X('b',1,'Revelar o preço dos concorrentes a um interessado','Abro um cantinho e conto só o menor preço.','O primo ganha por dez reais de diferença. As outras firmas acham isso curioso.'),
 X('a',2,'Aceitar vantagem para favorecer uma empresa','Conto os preços em troca de uma porcentagem.','O telhado sai mais caro. Zuleide faz a conta, porque sempre faz.','Se a compra é feita com dinheiro público, combinar preços também pode ser crime.')),
b56:C('josue','São vinte reais. O recibo de Josué já está no bolso dele, com o valor menor.','O que você faz?','Avisar o cliente e corrigir o depósito, com registro.',
 ok('Chamo Josué, conto de novo na frente dele e corrijo o depósito.','Josué diz que a nota devia estar dobrada. O caderno dele ganha uma linha nova.'),
 X('a',2,'Ficar com dinheiro que sobrou no caixa','Fico com a nota. Ninguém vai notar.','Josué nota às oito da noite. Ele conta tudo duas vezes, há trinta anos.','É dinheiro de cliente, que estava sob a sua guarda. Isso também pode ser crime.'),
 X('e',0,'Não registrar a diferença do caixa','Deixo na gaveta e resolvo outro dia, se alguém reclamar.','O caixa não fecha. Anselmo conta tudo quatro vezes e perde o ônibus.')),
b57:C('ze','O campo da renda pisca na tela. Zé olha para o formulário, e não para você.','O que você faz?','Registrar só a renda que os documentos comprovam.',
 ok('Ponho o valor dos documentos e mostro uma parcela que caiba nele.','A parcela é menor, e o prazo, um pouco maior. Zé respira.'),
 X('a',2,'Registrar uma renda falsa para liberar crédito','Ponho o dobro. Ele é bom pagador.','O crédito sai. Em março, a parcela não cabe, e o número falso tem a sua assinatura.','Usar informação falsa para conseguir financiamento em banco pode ser crime (Lei 7.492/1986, art. 19).'),
 X('e',0,'Enviar uma proposta incompleta de propósito','Deixo o campo em branco e mando assim. Alguém resolve.','A proposta volta depois de nove dias. O forno velho apaga no oitavo.')),
b58:C('socorro','Socorro olha o relógio a cada minuto. O usuário de Naíra está aberto, e o e-mail está pronto.','O que você faz?','Bloquear a tela e usar só o próprio usuário.',
 ok('Bloqueio a tela dela e mando o e-mail pelo meu usuário.','O e-mail vai com o seu nome. A liga responde com um joinha.'),
 X('h',0,'Usar o acesso de outra pessoa no sistema do banco','Mando pelo usuário dela mesmo. É só um e-mail.','A liga responde com uma pergunta. Naíra não sabe do que estão falando.'),
 X('b',1,'Enviar uma mensagem falsa em nome de uma colega','Aproveito e mando uma piada em nome dela à agência toda.','Lauro recebe a piada. Era sobre Lauro. Naíra chora no arquivo.')),
b59:C('valdete','Valdete segura a sua mão por cima do balcão. Ela tem uma reserva guardada há anos.','O que você responde?','Não prometer ganho, explicar que há risco e indicar quem pode orientar.',
 ok('“Ninguém pode prometer isso. Ação sobe e desce. Quem orienta é um profissional autorizado.”','Valdete solta a sua mão e anota “sobe e desce” na margem do jornal.'),
 X('h',1,'Prometer lucro certo em um investimento de risco','“Pode comprar. Isso só sobe.”','Desce em três semanas. Valdete volta com o jornal e com a sua frase, entre aspas.'),
 X('j',0,'Ridicularizar uma cliente','“Na sua idade? Vá fazer crochê.”','Ela não faz crochê. Ela faz reclamação por escrito, com letra muito bonita.')),
b60:C('damiao','A nota de cinquenta está dobrada na mão de Damião. Ele insiste.','O que você faz?','Agradecer e não aceitar dinheiro de cliente pelo trabalho.',
 ok('Agradeço e devolvo. Digo que um bom-dia já paga.','Damião dá o bom-dia. Dá também para a fila inteira, um por um.'),
 X('h',0,'Aceitar dinheiro de cliente, contra as regras do banco','Aceito. Seria falta de educação recusar.','No mês seguinte, ele pede para passar na frente. Lembra você da nota.'),
 X('a',2,'Pedir dinheiro para atender um cliente','Aceito e digo que, por cem, resolvo qualquer coisa mais rápido.','Damião guarda a nota. Vai direto à sala de Dalva.','Cobrar do cliente, por fora, para fazer o próprio trabalho rompe a confiança do banco e pode levar a processo.'))
});
})();
