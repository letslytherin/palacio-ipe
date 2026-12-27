/* Setor de Vendas (37 a 42): seis missões só de Vendas e Negociação, todas no Salão do Atendimento. "ven" é o número da missão no setor. */
(function(){
const w=x=>x+1000,
equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('naira',9.4,6.35,0,{senta:1});},
cena=async(j,h,hora,a,...l)=>{await j.lugar('agencia',h,hora,{seco:true});equipe(j);j.painel(a,'Vendas');j.poe('eu',w(8.6),-5.2,90);[[10,-5.1,-90],[9.4,-3.9,180]].forEach((p,i)=>l[i]&&j.poe(l[i],w(p[0]),p[1],p[2]));},
diz=(j,id,t)=>async()=>{await j.fala(id,t);};
const inv=txt=>({caso:'De onde veio a história',rot:'comum',txt:'Situação inventada. O Banco Sapoti também não existe. '+(txt||'')}),
 V=(n,ven,nome,cai,resumo,mudou,cenas)=>EXPEDIENTES[n]={n,ven,nome,questoes:[1,2,3,4,5].map(i=>`e${n}q${i}`),resumo:`${resumo} Cai: ${cai}.`,fontes:[inv('Os conceitos são os que os autores de marketing usam e que as bancas cobram.')],mudou,cenas};

V(37,1,'Quem disputa com o caldo de Rosa','tipos de concorrente e estruturas de mercado','Abriu outra barraca na praça, e Rosa quer saber contra quem está jogando.',
 m=>[m.v37==='junta'?'As duas barracas agora dividem a conta do gelo.':'A placa de Rosa ganhou uma segunda demão de tinta.'],[
 async j=>{await cena(j,'manha','09:00','101','rosa','rubens');await j.titulo('Vendas 1','Quem disputa com o caldo de Rosa','Setor de Vendas. Uma segunda');
  await j.narra('Rosa chega com dois copos de caldo. Um é dela. O outro, ela segura longe do corpo, como se mordesse.');
  await j.fala('rosa','Prove este. É da barraca nova. Diga que é ruim.');
  await j.fala('rubens','É igual ao seu, Rosa. Esse é o problema. E tem nome.');
  await j.q('e37q1',{ok:diz(j,'rubens','De marca. Mesmo caldo, mesmo freguês, mesmo preço.'),x:diz(j,'rubens','Tudo parecido, até o preço. É concorrente de marca.')});
  await j.fala('rosa','E o rapaz que comprou jornal e disse que ficou sem dinheiro para o meu caldo?');
  await j.q('e37q2',{ok:diz(j,'rosa','Então eu brigo até com o jornal. Agora entendi o meu cansaço.'),x:diz(j,'rubens','Jornal não mata sede. Ele só chegou antes ao bolso do rapaz.')});
  j.pista('Dois copos','O caldo da barraca nova é quase igual ao de Rosa.');},
 async j=>{await cena(j,'manha','10:10','101','naira','rubens');await j.titulo('10:10','O caminho de Naíra','Ela chegou atrasada, com o cabelo molhado');
  await j.fala('naira','O ônibus quebrou, a bicicleta furou, e o carro do aplicativo cancelou. Vim a pé.');
  await j.fala('rubens','Três concorrentes, e você ficou com o quarto. Sabe que tipo eles são?');
  await j.q('e37q3',{ok:diz(j,'naira','Genéricos. Bem diferentes, e todos me deixaram na mão.'),x:diz(j,'rubens','Eles são diferentes, mas resolvem a mesma coisa. São genéricos.')});
  await j.fala('naira','Meu tio quer abrir uma fábrica de cimento. Disse que só há quatro na região. É bom sinal?');
  await j.q('e37q4',{ok:diz(j,'rubens','Oligopólio. Diga ao seu tio que a entrada custa caro.'),x:diz(j,'rubens','Oligo quer dizer poucos. Quatro donos e uma porta bem estreita.')});},
 async j=>{await cena(j,'tarde','14:30','118','rosa','rubens');await j.titulo('14:30','Gengibre','Rosa voltou com uma placa debaixo do braço');
  await j.fala('rosa','Pus gengibre, copo colorido e o meu nome. Agora sou a única?');
  await j.q('e37q5',{ok:diz(j,'rosa','Única no jeito, e não na praça. Está bom. Eu gosto de companhia.'),x:diz(j,'rubens','Muitos vendem caldo. Você só fez o seu ficar diferente. É concorrência monopolista.')});
  await j.humana('rosa','A dona da barraca nova é viúva e tem dois filhos. Rosa descobriu hoje. Ela pergunta o que você faria no lugar dela.','O que você diz?',[
   {t:'“Converse com ela. Dá para dividir o gelo, que é caro para as duas.”',m:'junta',d:'Sugeri que Rosa conversasse com a vizinha.',ef:{conf:3},faz:diz(j,'rosa','Dividir o gelo eu divido. A receita do gengibre, não.')},
   {t:'“Tenha pena e respeito, e faça o melhor caldo da praça.”',m:'segue',d:'Disse a Rosa para respeitar a vizinha e cuidar do próprio caldo.',ef:{conf:3},faz:diz(j,'rosa','Respeito eu tenho de sobra. Falta é lugar na placa para o meu nome inteiro.')}],'v37');
  j.fim('Rosa saiu sabendo o nome de cada disputa. Deixou os dois copos na mesa. Só um voltou vazio.');}]);

V(38,2,'O líder não dorme','estratégias do líder e as seis defesas','Lauro traz um gráfico, um boato e o nome de um banco novo.',
 m=>[m.v38==='conta'?'A equipe soube da mudança pela sua boca, e não pelo corredor.':'O comunicado oficial saiu na terça, com uma vírgula errada. Teodora já avisou.'],[
 async j=>{await cena(j,'manha','09:20','102','lauro','rubens');await j.titulo('Vendas 2','O líder não dorme','Setor de Vendas. Uma quarta');
  await j.fala('lauro','Somos o maior banco da cidade. A direção quer que ele cresça mais. Só que quase todo mundo daqui já é cliente.');
  await j.fala('rubens','Quase todo mundo que tem conta. Na feira há quem nunca teve.');
  await j.q('e38q1',{ok:diz(j,'lauro','O bolo inteiro cresce. Vou usar essa frase como se fosse minha.'),x:diz(j,'rubens','Eles não eram de banco nenhum. O bolo todo cresce: mercado total.')});
  await j.fala('lauro','E há um boato. O Banco Sapoti vem aí. Por onde ele entraria?');
  await j.q('e38q2',{ok:diz(j,'rubens','Pelo flanco. Os estudantes esperam demais aqui.'),x:diz(j,'rubens','Ponto fraco protegido é defesa de flanco. Pense no lado do corpo.')});
  j.pista('O Banco Sapoti','Um banco novo quer entrar na cidade.');},
 async j=>{await cena(j,'manha','11:00','109','rubens','dalva');await j.titulo('11:00','Não era boato','Um folheto na mesa');
  await j.narra('O folheto é verde e diz “Tarifa menor que a do vizinho”. O vizinho é o Umbuzeiro.');
  await j.fala('dalva','Eles começaram. Então vamos responder onde eles não chegam: na zona rural.');
  await j.q('e38q3',{ok:diz(j,'dalva','Contraofensiva. Primeiro o café, depois a zona rural.'),x:diz(j,'dalva','Eles vieram antes. Quem responde faz contraofensiva.')});
  await j.fala('rubens','E os dois postos da estrada velha? Não damos conta de defender tudo.');
  await j.q('e38q4',{ok:diz(j,'dalva','Recuar com plano não é perder. Dói do mesmo jeito.'),x:diz(j,'dalva','Sair de propósito para concentrar força é a defesa por retração.')});
  await j.humana('dalva','Os postos da estrada velha vão fechar, e a equipe será transferida para cá. O comunicado oficial só sai na terça. Dalva deixa você escolher.','Como a equipe fica sabendo?',[
   {t:'Falo com cada pessoa hoje, com a autorização de Dalva.',m:'conta',d:'Avisei a equipe dos postos pessoalmente.',ef:{conf:4,ener:-4},faz:diz(j,'dalva','Leve o carro do banco. E leve bolo. Notícia assim não se dá de mão vazia.')},
   {t:'Espero o comunicado, para todos receberem a mesma informação.',m:'espera',d:'Esperei o comunicado oficial sobre os postos.',ef:{cfm:3},faz:diz(j,'dalva','É justo também. Na terça, fique por perto. Vão ter perguntas.')}],'v38');},
 async j=>{await cena(j,'tarde','15:00','120','lauro','rubens');await j.titulo('15:00','O último slide','Lauro não larga o controle');
  await j.fala('lauro','Outra ideia. Um banco do Sul era só de crédito rural. Agora vende seguro e consórcio também.');
  await j.q('e38q5',{ok:diz(j,'lauro','Defesa móvel. Eu achava que era a do celular.'),x:diz(j,'rubens','Ele se mexeu para outros ramos. Defesa que se move é móvel.')});
  await j.fala('rubens','Quem é líder e fica parado vira enfeite de mesa.');
  j.fim('O plano ficou pronto: gente nova, ponto fraco protegido e nenhuma promessa que o banco não cumpra.');}]);

V(39,3,'A semana do Sapoti','os cinco ataques do desafiante','O banco novo ataca de um jeito por dia. Naíra faz uma coleção de folhetos.',
 m=>[m.v39==='elogio'?'O gerente do Sapoti mandou agradecer. Ninguém soube o que responder, então mandaram caldo de cana.':'O folheto do Sapoti ainda está no mural de Naíra, sem comentário nenhum.'],[
 async j=>{await cena(j,'manha','09:00','103','naira','rubens');await j.titulo('Vendas 3','A semana do Sapoti','Setor de Vendas. Uma segunda');
  await j.fala('naira','Eles abriram em frente. Mesma conta, mesmo preço. Até o tapete da porta é igual.');
  await j.q('e39q1',{ok:diz(j,'rubens','Frontal. É preciso coragem e muito dinheiro.'),x:diz(j,'rubens','Tudo igual, cara a cara. Isso é ataque frontal.')});
  await j.fala('naira','E abriram outra lá na Serra. O pessoal de lá vive reclamando do nosso atendimento.');
  await j.q('e39q2',{ok:diz(j,'rubens','Pelo flanco. Acharam onde dói, e a culpa é nossa.'),x:diz(j,'rubens','Foram ao nosso lado fraco. É o ataque pelos flancos.')});
  j.pista('A coleção de Naíra','Ela guarda um folheto de cada ataque do Sapoti.');},
 async j=>{await cena(j,'manha','10:40','111','naira','rubens');await j.titulo('10:40','Quinta-feira','A coleção já tem nove folhetos');
  await j.fala('naira','Tarifa, agência, aplicativo e rádio. Tudo no mesmo mês. Dalva mandou gente para quatro lugares.');
  await j.q('e39q3',{ok:diz(j,'rubens','Cerco. A ideia é essa mesma: espalhar a gente.'),x:diz(j,'rubens','Muitas frentes grandes, de uma vez. Fomos cercados.')});
  await j.fala('naira','E agora são coisinhas. Um brinde, um carro de som, um desconto de uma hora. Não param nunca.');
  await j.q('e39q4',{ok:diz(j,'naira','Guerrilha de chaveirinho. Já tenho três.'),x:diz(j,'rubens','Pequeno e constante é guerrilha. Grande e junto é cerco.')});
  await j.humana('naira','Um cliente mostra o folheto e pergunta se o Sapoti é ruim. Você nunca viu nada de errado lá.','O que você responde?',[
   {t:'“Não tenho queixa deles. Compare a tarifa e o serviço, e escolha o que serve para você.”',m:'elogio',d:'Falei do concorrente com respeito.',ef:{cfm:3,conf:3},faz:diz(j,'naira','Ele comparou aqui mesmo, no balcão. Pediu uma caneta emprestada para os dois.')},
   {t:'“Prefiro falar do nosso. Quer que eu explique o que a sua conta tem?”',m:'nosso',d:'Preferi falar só do nosso banco.',ef:{rst:3,conf:2},faz:diz(j,'naira','Ele ouviu tudo. Levou o nosso folheto e o deles, no mesmo bolso.')}],'v39');},
 async j=>{await cena(j,'tarde','16:00','125','dalva','naira');await j.titulo('16:00','Silêncio','O carro de som não passou hoje');
  await j.fala('dalva','Eles pararam de brigar por conta. Agora vendem seguro para sanfona. Tonho já fez o dele.');
  await j.q('e39q5',{ok:diz(j,'naira','Bypass. Eles pegaram o desvio e nem acenaram.'),x:diz(j,'dalva','Quem contorna o rival e vai para outro produto faz bypass.')});
  await j.narra('Naíra prende os folhetos em ordem na parede: frontal, flancos, cerco, guerrilha e bypass. Ficou uma aula.');
  j.fim('A coleção de Naíra virou material de estudo. O Sapoti não cobrou nada por isso.');}]);

V(40,4,'O vestido copiado','seguidoras, nicho e as quatro posições no mercado','Lourdes achou o próprio vestido em outra vitrine, com outro nome.',
 m=>[m.v40==='marca'?'Lourdes marcou uma consulta com a defensora sobre o nome da marca. Levou os dois vestidos.':'Lourdes bordou o nome dela por dentro de cada gola. Letra por letra.'],[
 async j=>{await cena(j,'manha','09:40','104','lourdes','rubens');await j.titulo('Vendas 4','O vestido copiado','Setor de Vendas. Uma terça');
  await j.narra('Lourdes estende dois vestidos na mesa. De longe, são o mesmo. De perto, um deles tem pressa nas costuras.');
  await j.fala('lourdes','A loja da esquina espera eu lançar e faz parecido. Nunca me provocou. Isso é o quê?');
  await j.q('e40q1',{ok:diz(j,'lourdes','Seguidora. Se me segue, que siga com linha boa.'),x:diz(j,'rubens','Não ataca, só acompanha. É seguidora de mercado.')});
  await j.fala('lourdes','Agora olhe a etiqueta deste. “Ponto da Lurdes”. Sem o “o”.');
  await j.q('e40q2',{ok:diz(j,'lourdes','Clone. E ainda erraram o meu nome.'),x:diz(j,'rubens','Produto, nome e embalagem quase iguais. É clonagem.')});
  j.pista('A etiqueta','“Ponto da Lurdes” imita o nome da marca de Lourdes.');},
 async j=>{await cena(j,'manha','10:50','104','lourdes','naira');await j.titulo('10:50','A pilha','Naíra trouxe mais dois da feira');
  await j.fala('naira','Este é de tecido fresco. Partiram do seu modelo, melhoraram e foram vender em outra cidade.');
  await j.q('e40q3',{ok:diz(j,'lourdes','Adaptaram. Este eu queria ter feito.'),x:diz(j,'naira','Copiou e melhorou: adaptação.')});
  await j.fala('naira','E este só tem a sua manga e o seu bordado. A caixa é deles, e o preço também.');
  await j.q('e40q4',{ok:diz(j,'lourdes','Imitação. A manga eu reconheço de olhos fechados.'),x:diz(j,'naira','Copiou só uma parte e manteve a embalagem própria. É imitação.')});
  await j.humana('lourdes','Lourdes está com a etiqueta “Lurdes” na mão. O banco não resolve isso, mas ela quer a sua opinião.','O que você diz?',[
   {t:'“Procure orientação jurídica sobre a marca. Leve os dois vestidos.”',m:'marca',d:'Sugeri que Lourdes buscasse orientação jurídica sobre a marca.',ef:{conf:3,cfm:2},faz:diz(j,'lourdes','Vou levar numa sacola só, para eles se encararem no caminho.')},
   {t:'“Deixe a sua assinatura tão clara que ninguém confunda.”',m:'gola',d:'Sugeri que Lourdes reforçasse a assinatura dela.',ef:{conf:3},faz:diz(j,'lourdes','Por dentro da gola. Quem veste sabe, e a etiqueta não cai.')}],'v40');},
 async j=>{await cena(j,'tarde','14:20','116','lourdes','olga');await j.titulo('14:20','A encomenda','Olga vai a um casamento');
  await j.fala('olga','Vestido de festa é feito para quem fica em pé. Sentada, ele embola todo. Você consegue?');
  await j.fala('lourdes','Consigo. Corto as costas mais curtas e a frente mais comprida. Por que ninguém faz isso?');
  await j.fala('olga','Dizem que somos poucas. Somos poucas e temos muitos casamentos.');
  await j.q('e40q5',{ok:diz(j,'lourdes','Nicho. Bonito nome para um lugar onde cabe a gente.'),x:diz(j,'olga','Um grupo pequeno, bem atendido. É um nicho.')});
  j.fim('Lourdes tem sete encomendas de festa. Nenhuma vitrine da cidade tem um modelo igual para copiar.');}]);

V(41,5,'O retrato e o espelho','identidade, imagem, branding e valor da marca','Gilda foi à rua perguntar o que a cidade pensa do banco. Dalva pediu para ouvir tudo.',
 m=>[m.v41==='tudo'?'O relatório foi inteiro para a direção, com a palavra “fila” escrita vinte e três vezes.':'O relatório começa pelo plano para a fila. A fila aparece logo abaixo.'],[
 async j=>{await cena(j,'manha','09:30','105','gilda','naira');await j.titulo('Vendas 5','O retrato e o espelho','Setor de Vendas. Uma quinta');
  await j.narra('Gilda põe o gravador na mesa. Tem quarenta minutos de praça ali dentro, com passarinho e buzina.');
  await j.fala('gilda','Perguntei o que vem à cabeça com o nome Umbuzeiro. Primeiro lugar: fila. Segundo: café.');
  await j.q('e41q1',{ok:diz(j,'gilda','A imagem mora na cabeça dos outros. Por isso eu ando com gravador.'),x:diz(j,'naira','Quem falou foi o público. Então é imagem.')});
  await j.fala('naira','E o que o banco é de verdade? O que ele faz e o que ele diz?');
  await j.q('e41q2',{ok:diz(j,'naira','Identidade é o espelho do banco. Imagem é a foto que os outros tiram.'),x:diz(j,'gilda','Autorretrato é identidade. Foto tirada pelos outros é imagem.')});
  j.pista('O gravador','Fila, café bom e gente séria. Nessa ordem.');},
 async j=>{await cena(j,'manha','11:10','113','helena','naira');await j.titulo('11:10','Da porta para dentro','Helena juntou a equipe na copa');
  await j.fala('helena','Já sei o que a rua pensa. Agora quero saber o que vocês pensam. Quem somos nós?');
  await j.fala('naira','Anselmo respondeu “os que sobraram”. Depois riu e disse que era orgulho.');
  await j.q('e41q3',{ok:diz(j,'helena','Organizacional, para dentro. E a resposta de Anselmo vai para a ata.'),x:diz(j,'helena','A pergunta é sobre os funcionários. É identidade organizacional.')});
  await j.humana('helena','A pesquisa traz elogios e muitas queixas da fila. A direção recebe o relatório amanhã, e é você quem monta.','Como você apresenta?',[
   {t:'Mando tudo, na ordem em que as pessoas falaram.',m:'tudo',d:'Mostrei a pesquisa inteira, na ordem das respostas.',ef:{conf:4},faz:diz(j,'helena','Vai doer na primeira página. É para isso que serve a primeira página.')},
   {t:'Mando tudo, mas começo por um plano para reduzir a fila.',m:'plano',d:'Abri o relatório com um plano para a fila, sem esconder as queixas.',ef:{rst:3,conf:2},faz:diz(j,'helena','Queixa e conserto na mesma folha. Só não deixe a queixa cair no rodapé.')}],'v41');},
 async j=>{await cena(j,'tarde','14:40','122','rubens','ze');await j.titulo('14:40','O nome do pão','Zé trouxe uma cesta e uma dúvida');
  await j.fala('rubens','O banco padronizou o atendimento, foi ao rádio e apoiou a festa. Tudo para cuidar do nome. Isso tem um nome em inglês.');
  await j.q('e41q4',{ok:diz(j,'rubens','Branding. O trabalho de cuidar da marca.'),x:diz(j,'rubens','É branding. O “ing” mostra que é uma ação.')});
  await j.fala('ze','O padeiro da outra rua usa a minha receita. O pão dele encalha, e o meu, mais caro, acaba às sete.');
  await j.q('e41q5',{ok:diz(j,'ze','Então o meu nome tem gosto. Vou contar para a minha filha.'),x:diz(j,'rubens','Pagam mais pelo nome. Esse valor é o brand equity.')});
  j.fim('A fila ganhou um plano, a cesta voltou vazia, e o gravador de Gilda ficou sem pilha.');}]);

V(42,6,'O plano na parede','missão, visão, SWOT, Ansoff, BCG e Porter','Dalva tem uma parede branca, cinco papéis coloridos e uma tarde para planejar o ano.',
 m=>[m.v42==='todos'?'A parede tem dezessete papéis. Um deles é um desenho de Naíra e não quer dizer nada.':'A parede tem cinco papéis, bem retos. Dalva mede com régua.'],[
 async j=>{await cena(j,'manha','10:00','106','dalva','rubens');await j.titulo('Vendas 6','O plano na parede','Setor de Vendas. O último dia do mês');
  await j.narra('Dalva cola o primeiro papel na parede e dá três passos para trás. Depois volta e o endireita.');
  await j.fala('dalva','“Ser, em cinco anos, o banco mais lembrado da região.” Lauro jura que isso é a missão.');
  await j.q('e42q1',{ok:diz(j,'dalva','É a visão. Vou deixar Lauro descobrir sozinho, na reunião.'),x:diz(j,'dalva','Fala do futuro, então é visão. Missão é por que existimos.')});
  await j.fala('rubens','Saiu a regra nova do crédito para feirantes. Onde eu colo?');
  await j.q('e42q2',{ok:diz(j,'rubens','Oportunidade, do lado de fora. Papel amarelo.'),x:diz(j,'rubens','Veio de fora e ajuda. É oportunidade.')});
  j.pista('A parede','Visão em cima, SWOT no meio, ideias embaixo.');},
 async j=>{await cena(j,'tarde','14:00','119','rubens','dalva');await j.titulo('14:00','Papel verde','A parede já está pela metade');
  await j.fala('rubens','A nossa conta, do jeito que está, na cidade vizinha. Nunca fomos lá.');
  await j.q('e42q3',{ok:diz(j,'rubens','Desenvolvimento de mercado. Mesma mala, outra estrada.'),x:diz(j,'rubens','O produto é o de sempre. Novo é o mercado.')});
  await j.fala('dalva','E o cartão? Todo mundo já tem. Não cresce mais, e paga metade das contas daqui.');
  await j.q('e42q4',{ok:diz(j,'dalva','Vaca leiteira. Com todo o respeito ao cartão.'),x:diz(j,'dalva','Fatia grande em mercado parado é vaca leiteira.')});
  await j.humana('dalva','Sobrou metade da parede. Dalva pergunta quem deve preencher.','O que você sugere?',[
   {t:'Que cada funcionário cole um papel com uma ideia.',m:'todos',d:'Sugeri que toda a equipe participasse do plano.',ef:{conf:4},faz:diz(j,'dalva','Então compre mais papel. E uma fita que não solte a tinta.')},
   {t:'Que fique vazia, para o plano caber na memória.',m:'poucos',d:'Sugeri um plano curto, com poucas prioridades.',ef:{rst:3},faz:diz(j,'dalva','Cinco papéis. Se eu esquecer um, a culpa é minha, e não do plano.')}],'v42');},
 async j=>{await cena(j,'tarde','16:10','127','josue','rubens');await j.titulo('16:10','O banco do ponto final','Seu Josué veio do turno');
  await j.fala('josue','Um banco foi à garagem. Só abre conta para motorista de ônibus, e a tarifa é a menor que já vi.');
  await j.q('e42q5',{ok:diz(j,'rubens','Enfoque em custo. Um grupo só, e barato para ele.'),x:diz(j,'rubens','É um grupo só, então é enfoque. A arma é o custo.')});
  await j.fala('josue','E vocês, atendem quem?');
  await j.fala('dalva','Quem entrar. Está ali na parede, no papel de cima.');
  await j.narra('Não estava. Dalva espera seu Josué sair, pega a caneta e escreve.');
  j.fim('A missão ficou pronta com quatro palavras: “Atender bem quem entrar.” Foi seu Josué quem perguntou.');}]);
})();
