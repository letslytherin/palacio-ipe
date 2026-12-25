/* Casos do Palácio 11 (Sala das Máquinas) e 12 (O Cofre). */
(function(){
const w=x=>x+1000;
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));

/* ================= Caso 11: Sala das Máquinas ================= */
EXPEDIENTES[23]={n:23,caso:11,nome:'Os poemas das três da manhã',questoes:['e23q6','e23q7','e23q3','e23q1','e23q4','e23q2','e23q5','e23q8'],
resumo:'Sala das Máquinas. Toda madrugada, a impressora da agência solta poemas sem assinatura. Cema acha que é invasão. Cai: área de transferência, Word, Excel, controle de acesso, nuvem, compreensão de texto, concordância e inglês.',
redacao:{tema:'Quem pode ser artista? Talento, trabalho e reconhecimento',apoio:['Muita gente cria nas horas que sobram.','Nem todo talento tem tempo, espaço ou plateia.','Proponha uma forma de abrir espaço para quem ainda não foi ouvido.']},
mudou:m=>[{ofereco:'Amparo tem um usuário próprio e meia hora por noite, com autorização. A impressora agora tem hora para escrever.',calo:'Você não contou. Cema descobriu em uma semana e fingiu que não.',conto:'Dalva ouviu a história inteira. Mandou regularizar o acesso e pediu uma cópia de cada poema.'}[m.segredo],{nome:'A exposição tem um nome embaixo de cada poema: Amparo Reis.',anonimo:'Os poemas estão na parede, sem nome. Amparo passa o pano no vidro e ouve o que as pessoas dizem.',casa:'Não houve exposição. Amparo levou os poemas para casa, em uma pasta nova.'}[m.parede]].filter(Boolean),
fontes:[{caso:'Os cuidados com senha e acesso',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},{caso:'Amparo e os poemas',rot:'comum',txt:'Situação inventada. Os poemas foram escritos para este jogo. Os recursos do Windows, do Word e do Excel existem.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','08:40',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('cema',w(-10),-3.7,80);j.poe('teodora',w(-9.3),-5,0);
 await j.titulo('Caso 11','Os poemas das três da manhã','Sala das Máquinas. Uma segunda de outubro');
 await j.fala('cema','A impressora trabalhou de madrugada. O prédio estava trancado. Ninguém da equipe estava aqui.');
 await j.narra('Ela põe a folha na mesa, dentro de um plástico, como prova de crime. São dois versos.');
 await j.fala('teodora','Entrei para pedir um copo de água e já acho um poema. Posso?');
 await j.q('e23q6',{ok:async()=>{await j.fala('teodora','É bom. Lamento, Cema. É muito bom.');},x:async()=>{await j.fala('teodora','Leia o “só”. Se só a vassoura fala, o resto dorme.');}},{marca:'verso'});
 await j.fala('cema','Bom ou ruim, alguém mandou isto de algum lugar. Se entra um poema, entra um vírus.');
 j.pista('O primeiro poema','Saiu da impressora às 3h07. Não tem assinatura. Fala de uma vassoura.');
},
async j=>{
 await j.lugar('agencia','manha','09:20',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',w(-8.4),-10,-90);j.poe('naira',w(-9.7),-10.1,90);j.poe('cema',w(-9.1),-8.9,150);
 await j.titulo('09:20','A bandeja','Naíra já tinha visto um');
 await j.fala('naira','Na sexta também saiu um! Cheguei cedo e achei. Contei em um fórum, em inglês, para ninguém daqui ler. Todo mundo leu.');
 await j.q('e23q7',{ok:async()=>{await j.fala('naira','Quentinho. A pessoa tinha acabado de sair. Eu quase vi.');},x:async()=>{await j.fala('naira','Papel de impressora sai quente. Era isso que eu queria dizer.');}},{marca:'quente'});
 await j.fala('cema','Então não é de fora. É de dentro.');
 await j.fala('naira','Puxei as folhas de cada noite. Quero saber em quantas noites saíram mais de três.');
 await j.q('e23q3',{ok:async()=>{await j.fala('naira','Três noites fortes. Inspiração tem planilha, sim.');},x:async()=>{await j.fala('naira','Mais de três. O três não conta. Sobram o cinco, o oito e o quatro.');}});
 j.pista('De dentro','Quem imprime está no prédio de madrugada e sai antes de Naíra chegar.');
},
async j=>{
 await j.lugar('agencia','manha','11:10',{seco:true});equipe(j);fila(j,'cl1','cl2');j.painel('007','Mesa 1');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('cema',w(-10),-3.7,80);j.poe('naira',w(-9.3),-5,0);
 await j.titulo('11:10','O que ficou na máquina','Um documento sem nome');
 await j.narra('Naíra acha um documento aberto e nunca salvo. Tem um poema só. Mas, na memória da impressora, saíram dois.');
 await j.fala('naira','Acho que a pessoa copiou um, recortou outro e colou uma vez. Se foi assim, o que devia aparecer aqui?');
 await j.q('e23q1',{ok:async()=>{await j.fala('naira','O segundo. Então o primeiro se perdeu. Coitada. Ou coitado.');},x:async()=>{await j.fala('naira','Cola só o último. O primeiro ficou para trás.');}},{marca:'colar'});
 await j.fala('cema','Olhei o registro. Alguém entrou às 2h50 com usuário e senha certos. Tentou a pasta de contratos uma vez, e o sistema barrou. Depois, só abriu o Word.');
 await j.q('e23q4',{ok:async()=>{await j.fala('cema','Entrou, mas não estava autorizada. O sistema fez o trabalho dele. Agora eu faço o meu.');},x:async()=>{await j.fala('cema','A senha serviu para entrar. Para o resto, faltou permissão.');}},{marca:'porta'});
 await j.narra('Cema vira a tela para você, para que ninguém mais veja. O usuário é “limpeza02”.');
 await j.fala('cema','É o usuário que marca o ponto. Hoje eu vou embora mais cedo. Você fica. Não me conte o que não precisar contar.');
},
async j=>{
 await j.lugar('agencia','fim','18:40',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',w(-8.4),-10,-90);j.poe('amparo',w(-9.7),-10.1,90);
 await j.titulo('18:40','Limpeza02','Ela chegou mais cedo do que de costume');
 await j.narra('Uma mulher entra com um balde azul. Vê você, vê a impressora, vê o plástico com o poema dentro. Pousa o balde sem fazer barulho nenhum.');
 await j.fala('amparo','Amparo. Eu devolvo o papel. Trouxe um pacote de folhas de casa, já faz tempo. Está atrás do armário.');
 await j.narra('Está. São quinhentas folhas. Faltam poucas.');
 await j.fala('amparo','A pasta de contratos foi sem querer. Eu procurava onde guardar. Nunca tive um lugar para guardar.');
 await j.fala('amparo','Escrevo entre as três e as três e vinte, no meu descanso. Aprendi a digitar aqui, com um dedo. Agora são dois.');
 j.pista('Amparo','Trabalha na limpeza, no turno da noite. Escreve no descanso e trouxe o próprio papel.');
 await j.humana('amparo','O computador é para uso do trabalho, e ela sabe. Também não estragou nada, não leu nada de cliente e pagou o papel.','O que você faz?',[
  {t:'Oferecer ajuda para pedir a Dalva um acesso próprio, com horário e autorização.',m:'ofereco',d:'Ajudei Amparo a pedir um acesso autorizado para escrever.',ef:{conf:6,cfm:5,ener:-3},faz:async()=>{await j.fala('amparo','Pedir? Assim, por escrito?');await j.narra('Ela diz que por escrito sabe.');}},
  {t:'Guardar o segredo dela.',m:'calo',d:'Guardei o segredo de Amparo.',ef:{conf:4,cfm:-5},faz:async()=>{await j.fala('amparo','Então a senhora impressora continua sem saber quem é.');await j.narra('Ela sorri pela primeira vez. Você pensa no registro das 2h50, que continua lá.');}},
  {t:'Dizer que precisa contar a Dalva, e que vai contar a história inteira.',m:'conto',d:'Avisei Amparo de que contaria tudo a Dalva.',ef:{cfm:6,conf:-1},faz:async()=>{await j.fala('amparo','Conte. Mas leve o poema junto. Contado sem o poema, fica parecendo outra coisa.');}}],'segredo');
},
async j=>{
 await j.lugar('agencia','fim','19:10',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('amparo',w(-10),-3.7,80);j.poe('naira',w(-9.3),-5,0);
 await j.titulo('19:10','Quarenta e um poemas','Naíra esqueceu o guarda-chuva. Não está chovendo');
 await j.fala('naira','Quarenta e um? A senhora escreveu quarenta e um? Isso é um livro. Vamos pôr cada um na sua página!');
 await j.narra('Naíra põe o dedo no Enter e começa a descer linha por linha. Amparo olha com pena.');
 await j.q('e23q2',{ok:async()=>{await j.fala('amparo','Um golpe só, e a página vira. Eu levava dezoito Enters.');},x:async()=>{await j.fala('naira','Ctrl e Enter. Aí, se um poema crescer, o outro não sai do lugar.');}},{marca:'pagina'});
 await j.fala('amparo','E como eu levo isto para casa? Só tenho o celular.');
 await j.narra('Naíra ajuda Amparo a abrir uma conta só dela. O arquivo vai para a nuvem, e não para a máquina do banco.');
 await j.q('e23q5',{ok:async()=>{await j.narra('Amparo troca uma palavra no celular. Na tela grande, a palavra muda sozinha. Ela troca de volta, só para ver.');},x:async()=>{await j.fala('naira','Os dois ficam iguais, o tempo todo. É sincronizar.');}});
 await j.humana('amparo','Naíra quer uma exposição no salão. Dalva gostaria, com certeza. Amparo passa a mão na capa do caderno, que é de contas de mercado.','O que você diz a Amparo?',[
  {t:'Que o nome dela devia estar embaixo de cada poema.',m:'nome',d:'Incentivei Amparo a assinar os poemas na exposição.',ef:{conf:5,ener:-1},faz:async()=>{await j.narra('Ela escreve o nome em uma folha, para ver como fica. Depois, escreve maior.');}},
  {t:'Que dá para expor sem nome, se ela preferir ouvir antes.',m:'anonimo',d:'Sugeri a Amparo uma exposição sem nome.',ef:{conf:5},faz:async()=>{await j.fala('amparo','Eu passo o pano no vidro e escuto. Ninguém repara em quem passa o pano.');}},
  {t:'Que os poemas são dela, e que não precisam ir para parede nenhuma.',m:'casa',d:'Disse a Amparo que ela podia ficar com os poemas só para ela.',ef:{conf:4,ener:2},faz:async()=>{await j.narra('Naíra abre a boca e fecha. Amparo fecha o caderno, aliviada, e fica com a mão em cima.');}}],'parede');
},
async j=>{
 const p=j.m('parede');
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);j.painel('004','Mesa 1');
 j.poe('eu',w(8.6),-5.2,90);j.poe('teodora',w(10),-5.1,-90);j.poe('amparo',w(9.4),-3.9,180);
 await j.titulo('Duas semanas depois','A parede','Amparo trocou de turno só hoje');
 await j.fala('teodora',p==='casa'?'Não há exposição, já me explicaram. Mas ela me deixou ler, e eu fiz uns cartões para a pasta. Um deles precisa estar certo.':'Os cartões da parede têm de estar perfeitos. Quem limpa tudo não merece vírgula suja.');
 await j.q('e23q8',{ok:async()=>{await j.fala('teodora','“Chegaram, às três da manhã, dois poemas.” Isso já é quase um verso.');},x:async()=>{await j.fala('teodora','Procure quem chegou. Dois poemas. Então chegaram.');}},{marca:'cartao'});
 await j.narra({nome:'Um homem de gravata para diante do terceiro poema e lê duas vezes. Pergunta quem é Amparo Reis. Ela está ao lado dele, com as mãos no bolso.',anonimo:'Uma moça lê o terceiro poema e diz à amiga: “quem escreveu isto já ficou acordado de madrugada”. Amparo, com o pano na mão, limpa o mesmo vidro pela quarta vez.',casa:'Amparo guarda os cartões na pasta nova. Tira um, pensa e o entrega a você.'}[p]);
 await j.explora('Fique mais um pouco',[
  {id:'amp',npc:'amparo',rot:'Amparo',faz:async()=>{
   await j.fala('amparo','Escrevi mais um, esta noite. É curto.');
   await j.narra('“O chão que eu limpo de noite / amanhece com pressa. / Ninguém pergunta quem foi. / Eu também não conto. / Conto aqui.”');j.ef({conf:4,ener:7});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Encerrei o caso. No relatório, pus: “origem identificada, risco baixo, qualidade alta”. Vão me perguntar o que é qualidade alta.');}}]);
 j.fim('Às 3h07, a impressora trabalhou de novo. Desta vez, alguém deixou papel.');
}]};

/* ================= Caso 12: O Cofre ================= */
EXPEDIENTES[24]={n:24,caso:12,nome:'A nota que ninguém quis',questoes:['e24q8','e24q1','e24q7','e24q2','e24q4','e24q6','e24q5','e24q3'],
resumo:'O Cofre. Uma doceira chega com uma boneca cheia de notas antigas, que as lojas recusaram. Uma delas é diferente das outras. Cai: funções da moeda, CDB, seguro, ações, Copom, juros compostos, compreensão de texto e inglês.',
redacao:{tema:'Guardar dinheiro no Brasil: hábito, privilégio ou aprendizado?',apoio:['Muita gente guarda dinheiro em casa por falta de confiança ou de informação.','Quem ganha pouco também poupa, a seu modo.','Discuta o papel da escola e dos bancos na educação financeira.']},
mudou:m=>[{sala:'Neide recebeu o recibo da nota retida em uma sala fechada, com café. Trouxe um bolo no dia seguinte.',balcao:'O recibo da nota retida foi feito no balcão, como manda a regra. Neide passou uns dias sem vir.',bolso:'Neide não aceitou os seus R$ 100,00. Mandou um bolo do mesmo valor, com a conta detalhada.'}[m.falsa],{jamile:'Jamile soube da boneca pela mãe. Nenhuma das duas quis dizer quem chorou primeiro.',neide:'Neide comprou um forno com o dinheiro da boneca. Pôs nele o nome de Conceição.',metade:'Metade do dinheiro voltou para a boneca, em notas novas. Neide diz que Conceição estranhou o peso.'}[m.dinheiro]].filter(Boolean),
fontes:[{caso:'As notas antigas do real',rot:'oficial',txt:'Cartilha do Banco Central sobre a Segunda Família do Real: as notas da primeira família continuam valendo.',link:'https://www.bcb.gov.br/content/cedulasemoedas/cedulas_moedas_docs/material_apoio/cartilha_segunda_familia_real.pdf'},{caso:'A nota suspeita',rot:'oficial',txt:'Orientação do Banco Central: não passe a nota adiante. Leve-a a um banco e peça o recibo de retenção. Nota falsa não é trocada.',link:'https://www.bcb.gov.br/'},{caso:'Neide, Jamile e a boneca',rot:'comum',txt:'Situação inventada. O jogo não recomenda investimento, seguro nem banco.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:10',{seco:true});equipe(j);fila(j,'cl2');j.painel('003','Mesa 3');
 j.poe('eu',9.4,8.25,180,{senta:1});j.poe('neide',7.8,8.9,130);j.poe('anselmo',11.2,9.2,-140);
 await j.titulo('Caso 12','A nota que ninguém quis','O Cofre. Uma quarta de novembro');
 await j.narra('Uma mulher com farinha no cotovelo põe uma boneca de pano na mesa. A boneca faz barulho de papel.');
 await j.fala('neide','Neide, dos bolos. Esta é a Conceição. Abri a barriga dela ontem. Três lojas me disseram que o dinheiro não presta mais.');
 await j.narra('São trinta notas de cem reais, das antigas, menores e gastas. Ela guardou uma de cada vez, durante anos.');
 await j.fala('anselmo','Presta, sim, minha senhora. São da primeira família do real. Continuam valendo. Mudou a roupa, e não o nome.');
 await j.narra('Neide se senta. Era para ter se sentado antes.');
 await j.fala('naira','Posso contar isso no site dos viajantes? Sem nome. Eles adoram.');
 await j.q('e24q8',{ok:async()=>{await j.fala('neide','Velho não é sem valor. Escreva isso em português também e pregue na porta das três lojas.');},x:async()=>{await j.fala('naira','“Eventually” é no fim das contas. Depois de muita loja.');}},{marca:'antiga'});
 j.pista('Conceição','Boneca de pano com trinta notas antigas de R$ 100,00. As notas antigas ainda valem.');
},
async j=>{
 await j.lugar('agencia','manha','10:50',{seco:true});equipe(j);j.painel('003','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('neide',w(9.6),-14.3,-120);j.poe('anselmo',w(7.6),-16,40);j.poe('cema',w(9.4),-15.8,-40);
 await j.titulo('10:50','A conferência','Nota por nota, contra a luz');
 await j.narra('Anselmo confere devagar. Neide acompanha cada nota como quem vê passar uma pessoa conhecida.');
 await j.fala('neide','Esta foi de um casamento. Esta, de um batizado. Eu penso tudo em bolo: o aluguel são oito, a geladeira são vinte e cinco.');
 await j.q('e24q1',{ok:async()=>{await j.fala('anselmo','A régua da senhora tem recheio. A minha só tem centavos.');},x:async()=>{await j.fala('anselmo','Ela não paga com bolo. Ela mede com bolo.');}});
 await j.narra('Na vigésima terceira nota, Anselmo para. Passa o polegar. Levanta contra a luz. Passa para Cema, sem dizer nada.');
 await j.narra('O papel é liso demais. Falta a figura que devia aparecer contra a luz.');
 j.pista('A vigésima terceira','Uma das trinta notas parece falsa. As outras estão boas.');
 await j.humana('neide','A nota suspeita não pode voltar para ela nem circular. O banco retém, dá um recibo e manda para o exame do Banco Central. Se for falsa, ninguém devolve os cem reais. Neide ainda está sorrindo para a boneca.','Como você conta?',[
  {t:'Levar Neide a uma sala, com calma, e explicar cada passo antes do recibo.',m:'sala',d:'Expliquei a Neide, em uma sala fechada, por que a nota seria retida.',ef:{conf:6,cfm:4,ener:-4},faz:async()=>{await j.fala('neide','Um dia inteiro de trabalho. Fiz três andares para quem me deu isto.');await j.narra('Ela lê o recibo duas vezes. Pergunta o que é “retenção”. Você explica.');}},
  {t:'Explicar ali mesmo, com poucas palavras, e fazer o recibo.',m:'balcao',d:'Expliquei a retenção da nota ali mesmo e fiz o recibo.',ef:{cfm:6,conf:-2,rst:2},faz:async()=>{await j.narra('Está tudo certo. Só que ela olha em volta, para ver quem ouviu a palavra “falsa”.');await j.fala('neide','Eu não sabia. Por favor, ponham aí que eu não sabia.');}},
  {t:'Reter a nota, dar o recibo e oferecer R$ 100,00 do próprio bolso.',m:'bolso',d:'Retive a nota e ofereci a Neide R$ 100,00 meus.',ef:{cfm:3,conf:3,ener:-3},faz:async()=>{await j.fala('neide','De jeito nenhum. Quem me enganou não foi você.');await j.narra('Ela empurra o dinheiro de volta com um dedo só, o da farinha.');}}],'falsa');
},
async j=>{
 await j.lugar('agencia','manha','11:40',{seco:true});equipe(j);j.painel('009','Cofre');
 j.poe('eu',w(8.4),-20.6,90);j.poe('neide',w(9.8),-20.4,-90);
 await j.titulo('11:40','O bilhete','A boneca ainda não está vazia');
 await j.narra('Lá no fundo, na perna esquerda, há um papel dobrado. Neide tinha esquecido. Ela não quer ler em voz alta. Passa para você.');
 await j.q('e24q7',{ok:async()=>{await j.fala('neide','Eu tinha trinta anos e já sabia disso? Que mulher sabida. Podia ter me avisado.');},x:async()=>{await j.fala('neide','Não é a menina que não avisa. É a precisão. Ela chega e já senta.');}},{marca:'bilhete'});
 await j.fala('neide','A menina é a Jamile. O dinheiro era para a faculdade. Aí ela ganhou bolsa. Formou-se no ano passado. Eu nunca contei da boneca.');
 await j.fala('neide','Achei que ela ia se sentir mal. Bolsa a gente ganha. Isto aqui a gente deixa de comer.');
 j.pista('Jamile','Filha de Neide. Formou-se com bolsa, sem saber que a mãe guardava dinheiro para ela.');
},
async j=>{
 await j.lugar('agencia','tarde','14:00',{seco:true});equipe(j);fila(j,'cl3');j.painel('016','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('neide',w(9.6),-14.4,-90);j.poe('rubens',w(9.2),-15.9,-30);j.poe('anselmo',w(7.6),-16,40);
 await j.titulo('14:00','Dois mil e novecentos','Neide quer entender antes de decidir');
 await j.fala('neide','Barriga de boneca não rende. Me expliquem as coisas. Mas em língua de cozinha.');
 await j.explora('Explique, sem vender',[
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{
   await j.fala('anselmo','A senhora ouviu falar em CDB. Antes de tudo, saiba de que lado do balcão a senhora fica.');
   await j.q('e24q2',{ok:async()=>{await j.fala('neide','Então quem deve sou eu? Não: é o banco. Que gostoso. Fale de novo.');},x:async()=>{await j.fala('anselmo','Aqui o banco é que deve. A senhora empresta, e ele devolve.');}},{marca:'cdb'});}},
  {id:'rub',npc:'rubens',rot:'Rubens',faz:async()=>{
   await j.fala('neide','Tenho um seguro do forno. O papel diz “prêmio” todo mês, e eu nunca ganhei nada. Fui enganada?');
   await j.q('e24q4',{ok:async()=>{await j.fala('neide','Eu é que pago o prêmio? Quem inventou essa palavra nunca vendeu rifa.');},x:async()=>{await j.fala('rubens','Prêmio é o que a senhora paga. O que se recebe, se o forno pegar fogo, é a indenização.');}});}},
  ...j.livres()]);
 j.poe('eu',w(8.2),-14.6,90);j.poe('rubens',w(9.2),-15.9,-30);j.poe('neide',w(9.6),-14.4,-90);
 await j.fala('neide','E se eu puser mil agora e mais mil no ano que vem? A dez por cento, só para a conta ficar redonda. No fim de dois anos, dá quanto?');
 await j.q('e24q6',{ok:async()=>{await j.fala('neide','O primeiro assou por mais tempo. Claro que cresceu mais.');},x:async()=>{await j.fala('rubens','São dois bolos no forno. Um entrou antes. Conte o tempo de cada um.');}},{marca:'fornada'});
},
async j=>{
 await j.lugar('agencia','tarde','15:30',{seco:true});equipe(j);j.painel('021','Cofre');
 j.poe('eu',w(8.4),-20.6,90);j.poe('jamile',w(9.8),-20.4,-90);j.poe('neide',w(9.6),-21.8,-50);j.poe('anselmo',w(8),-21.9,40);
 await j.titulo('15:30','A menina','Ela veio buscar a mãe para almoçar');
 await j.narra('Jamile tem crachá de um laboratório e a mesma mania de limpar a mesa antes de se apoiar. Vê a boneca aberta.');
 await j.fala('jamile','Mãe, por que a Conceição está sem barriga?');
 await j.narra('O rádio do corredor salva Neide por um minuto: “os juros básicos da economia mudaram ontem”.');
 await j.fala('jamile','Quem é que decide isso, afinal? Sempre dizem “os juros mudaram”, como se fosse o tempo.');
 await j.q('e24q5',{ok:async()=>{await j.fala('anselmo','O Copom. São pessoas em uma sala. O tempo não faz reunião.');},x:async()=>{await j.fala('anselmo','É o comitê do Banco Central. Tem nome, data e ata.');}});
 await j.fala('jamile','Mãe. A Conceição.');
 await j.humana('neide','Neide olha para você. O dinheiro é dela. A história também. Ela pergunta, na frente da filha, como se perguntasse o preço de uma coisa: “O que é que se faz com isto agora?”','O que você responde?',[
  {t:'“Isso é com vocês duas. Vou buscar um café.” E sair da sala.',m:'jamile',d:'Deixei Neide e Jamile conversarem a sós sobre o dinheiro da boneca.',ef:{conf:6,ener:1},faz:async()=>{await j.narra('Você demora com o café. Quando volta, as duas estão rindo com os olhos molhados, e a boneca está sentada na cadeira.');}},
  {t:'“A senhora guardou para quem precisasse. A senhora precisa de alguma coisa?”',m:'neide',d:'Perguntei a Neide do que ela mesma precisava.',ef:{conf:6,cfm:1},faz:async()=>{await j.narra('Ninguém pergunta isso a Neide há muito tempo. Ela responde na hora, como quem já tinha a resposta pronta.');await j.fala('neide','De um forno que feche.');}},
  {t:'“Dá para usar uma parte e guardar outra. Não precisa ser tudo ou nada.”',m:'metade',d:'Lembrei a Neide que ela podia usar uma parte e guardar outra.',ef:{conf:4,cfm:3},faz:async()=>{await j.fala('jamile','Metade no banco, metade na boneca.');await j.fala('neide','A metade da boneca é por educação. Ela trabalhou vinte anos.');}}],'dinheiro');
},
async j=>{
 const d=j.m('dinheiro');
 await j.lugar('agencia','fim','17:20',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('neide',8.4,22.12,0,{senta:1});j.poe('rubens',12.8,20.4,-40);j.poe('jamile',14,22.12,0,{senta:1});
 await j.titulo('17:20','Uma fatia','Neide tinha um bolo no carro. Ela sempre tem');
 await j.fala('jamile','O laboratório onde eu trabalho vai abrir o capital. Vai vender ações pela primeira vez. O dinheiro vai para quem?');
 await j.q('e24q3',{ok:async()=>{await j.fala('neide','Bolo novo, quem recebe é a doceira. Se depois alguém revende a fatia, já não é comigo.');},x:async()=>{await j.fala('rubens','É a primeira venda. O dinheiro vai para a companhia. Depois, as ações só trocam de mão.');}},{marca:'fatia'});
 await j.explora('Fique mais um pouco',[
  {id:'nei',npc:'neide',rot:'Neide',faz:async()=>{
   await j.fala('neide','Sabe por que Conceição? Era o nome da moça que me ensinou a contar dinheiro. Eu tinha oito anos, e ela, onze.');
   await j.narra(d==='neide'?'Ela costura a barriga da boneca ali mesmo, no banco da praça. Por dentro, deixou o folheto do forno.':d==='metade'?'Ela costura a barriga da boneca ali mesmo, no banco da praça. Jamile segura a linha.':'Ela costura a barriga da boneca ali mesmo, no banco da praça. Jamile pôs um bilhete dentro e não disse o que escreveu.');j.ef({conf:4,ener:8});}},
  {id:'jam',npc:'jamile',rot:'Jamile',livre:1,faz:async()=>{await j.fala('jamile','Eu dormi com essa boneca até os doze anos. Sempre achei que ela era dura demais.');}}]);
 j.fim('Vinte e nove notas foram para a conta. Uma foi para o exame. A boneca foi para casa.');
}]};
})();
