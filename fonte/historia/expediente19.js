/* Casos do Palácio 7 (Sala das Máquinas) e 8 (O Cofre). */
(function(){
const w=x=>x+1000,PL='https://www.planalto.gov.br/ccivil_03/';
const equipe=j=>{j.poe('dalva',3.4,.95,0,{senta:1});j.poe('cema',18.6,.95,0,{senta:1});j.poe('anselmo',17,6.3,0,{senta:1});j.poe('rubens',6,6.35,0);j.poe('naira',9.4,6.35,0,{senta:1});},
 fila=(j,...l)=>l.forEach((c,i)=>j.poe(c,14.6+i*1.9,11.65,180,{senta:1}));

/* ================= Caso 7: Sala das Máquinas ================= */
EXPEDIENTES[19]={n:19,caso:7,nome:'A voz de Gilda',questoes:['e19q1','e19q7','e19q6','e19q2','e19q3','e19q5','e19q8','e19q4'],
resumo:'Sala das Máquinas. A cidade inteira recebeu um áudio da radialista pedindo dinheiro. Ela nunca gravou aquilo. Cai: Windows, Excel, segurança da informação, Pix, lavagem de dinheiro, sentido do texto e inglês.',
redacao:{tema:'Quando não dá para acreditar nos próprios ouvidos: confiança na era digital',apoio:['Programas já imitam vozes e rostos.','A pressa é a melhor amiga do golpe.','Proponha um cuidado que qualquer família possa adotar.']},
mudou:m=>[{fico:'Vitor contou tudo à polícia, com a mãe ao lado. O nome dele está na ocorrência. O de quem ofereceu os cem reais também.',cema:'Vitor falou com Cema por duas horas. Na saída, ela deu a ele o endereço de um curso e não disse que era ordem.',registro:'O caso de Vitor seguiu pelo caminho normal. Ele não voltou à agência.'}[m.vitor],m.aviso==='ok'?'O aviso da rádio não tem duplo sentido. Um vereador reclamou que ficou claro demais.':''].filter(Boolean),
fontes:[{caso:'Os cuidados com golpes, senhas e códigos maliciosos',rot:'oficial',txt:'Cartilha de Segurança para Internet, do CERT.br.',link:'https://cartilha.cert.br/'},{caso:'O dinheiro dividido',rot:'oficial',txt:'Lei 9.613/1998, sobre lavagem de dinheiro.',link:PL+'leis/l9613compilado.htm'},{caso:'Gilda e Vitor',rot:'comum',txt:'Situação inventada, com base em um tipo de golpe conhecido. Quem cair em golpe assim deve avisar logo o próprio banco e registrar ocorrência.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','10:20',{seco:true});equipe(j);fila(j,'cl1','cl2','cl3');j.painel('---','aguarde');
 j.poe('eu',w(0),-.6,0);j.poe('gilda',11,17.4,180);
 await j.titulo('Caso 7','A voz de Gilda','Sala das Máquinas. Uma sexta de junho');
 await j.narra('Três celulares tocam o mesmo áudio ao mesmo tempo. É a voz mais conhecida da cidade.');
 await j.narra('“Aqui é a Gilda. Gente, minha mãe está no hospital. Quem puder ajudar com qualquer valor, é agora.”');
 await j.narra('A porta abre. Gilda entra, sem bolsa e sem fôlego.');
 await j.anda('gilda',11.8,15.2);await j.fala('gilda','Minha mãe morreu há nove anos.');
 await j.narra('O salão inteiro ouve as duas vozes. São iguais. Uma está tremendo.');
 j.pista('O áudio','A voz é de Gilda. As palavras, não. Pede dinheiro por Pix, com pressa.');
},
async j=>{
 await j.lugar('agencia','manha','10:35',{seco:true});equipe(j);j.painel('004','Máquinas');
 j.poe('eu',w(-8.6),-3.9,-90);j.poe('gilda',w(-10),-3.7,80);j.poe('naira',w(-9.3),-5,0);
 await j.titulo('10:35','Antes que apaguem','Cema já está ao telefone');
 await j.fala('naira','A conta que mandou o áudio ainda está no ar. Eles apagam rápido. Preciso guardar esta parte da tela agora!');
 await j.q('e19q1',{ok:async()=>{await j.narra('A tela escurece, Naíra desenha um retângulo e a prova está guardada. Onze segundos depois, a conta some.');},x:async()=>{await j.narra('A janela errada pula na frente. Naíra acerta na segunda tentativa. A conta some logo depois.');}},{marca:'prova'});
 await j.fala('gilda','Mas como? Eu não gravei isso. Eu nem falo “gente” desse jeito. Falo?');
 await j.fala('naira','Fala. Achei um alerta de fora que explica.');
 await j.q('e19q7',{ok:async()=>{await j.fala('gilda','Alguns segundos. Eu dei a eles vinte anos de programa.');},x:async()=>{await j.fala('naira','“Hang up.” Desligue primeiro. Pense depois.');}});
 await j.narra('Gilda limpa os óculos por muito tempo. Parece ter esquecido como se usa a própria voz.');
 await j.fala('gilda','Entro no ar ao meio-dia. Se eu disser “não fui eu”, quem garante que sou eu dizendo?');
},
async j=>{
 await j.lugar('agencia','manha','11:15',{seco:true});equipe(j);fila(j,'cl3');j.painel('004','Máquinas');
 j.poe('eu',w(-8.4),-10,-90);j.poe('gilda',w(-9.7),-10.1,90);j.poe('teodora',w(-9.1),-8.9,150);
 await j.titulo('11:15','Um aviso sem sombra','Faltam 45 minutos para o programa');
 await j.explora('Ajude a preparar o meio-dia',[
  {id:'teo',npc:'teodora',rot:'Teodora',faz:async()=>{
   await j.fala('teodora','Hoje não pode haver frase torta. Gilda escreveu cinco. Uma tem duas sombras.');
   await j.q('e19q6',{ok:async()=>{await j.fala('teodora','Risque. Em dia de golpe, até a vírgula tem de ter documento.');},x:async()=>{await j.fala('teodora','Essa é limpa. Procure aquela em que ninguém sabe quem saía de onde.');}},{marca:'aviso'});}},
  {id:'nai',npc:'naira',rot:'Naíra',faz:async()=>{
   await j.fala('naira','Fiz uma planilha com quem já ligou. Quanto foi só por Pix? Cema quer pedir a devolução agora.');
   await j.q('e19q2',{ok:async()=>{await j.fala('naira','Duzentos. São cinco pessoas e já é uma compra de mês.');},x:async()=>{await j.fala('naira','Só as linhas que dizem Pix. O resto segue outro caminho.');}});}},
  {id:'cem',npc:'cema',rot:'Cema',faz:async()=>{
   await j.fala('cema','A rádio ligou. Os computadores deles estão lentos desde ontem, e ninguém abriu nada. Acham que é coincidência. Eu não acho nada: eu verifico.');
   await j.q('e19q3',{ok:async()=>{await j.fala('cema','Isso. Mandei tirar todos da rede. Primeiro se isola, depois se pergunta.');},x:async()=>{await j.fala('cema','Esse não. O que eu quero é o que rasteja sem ajuda.');}},{marca:'verme'});}},
  ...j.livres()]);
 await j.fala('cema','E a senha da rádio é “radio123”. Em tudo. Desde sempre.');
 await j.q('e19q5',{ok:async()=>{await j.fala('gilda','Uma para cada porta. Vou precisar de um chaveiro.');},x:async()=>{await j.fala('cema','Continua sendo uma chave só para a casa inteira.');}});
},
async j=>{
 await j.lugar('agencia','tarde','13:30',{seco:true});equipe(j);fila(j,'cl1');j.painel('012','Mesa 1');
 j.poe('eu',2.6,6.35,0,{senta:1});j.poe('vitor',2.6,8.25,180,{senta:1});
 await j.titulo('13:30','Cem reais','Gilda já falou no ar. A cidade parou para ouvir');
 await j.narra('Um rapaz senta na sua frente sem tirar a mochila. Põe o cartão na mesa, virado para baixo.');
 await j.fala('vitor','Quero fechar a conta. Hoje. Dá para ser hoje?');
 await j.narra('O sistema mostra 41 depósitos pequenos em uma manhã. Todos saíram minutos depois.');
 await j.fala('vitor','Um cara me deu cem reais para usar a minha conta. Disse que era venda de tênis. Aí eu ouvi a Gilda no rádio. Minha avó mandou vinte reais, de tarde. Para mim. Quer dizer, para a conta.');
 await j.q('e19q8',{ok:async()=>{await j.narra('Você não diz o nome da etapa a ele. Diz só que o dinheiro foi dividido para ninguém achar. Ele já tinha entendido.');},x:async()=>{await j.narra('Você revê a sequência: entrou, foi dividido, sumiu. A parte da divisão tem um nome próprio.');}},{marca:'etapa'});
 j.pista('A conta de Vitor','Emprestada por R$ 100,00. Recebeu o dinheiro dos ouvintes, até o da avó dele.');
 await j.humana('vitor','Vitor tem 19 anos. Fechar a conta agora não apaga nada. O banco tem regras próprias para casos assim, e elas não se comentam com o cliente. Ele pergunta, baixinho: “Eu vou preso?” Você não sabe.','O que você faz?',[
  {t:'Dizer que não sabe e sugerir que ele procure a polícia com a mãe. Ficar com ele até ela chegar.',m:'fico',d:'Disse a verdade a Vitor, sugeri a polícia e esperei a mãe dele chegar.',ef:{conf:6,cfm:3,ener:-7},faz:async()=>{await j.narra('São quarenta minutos. Vocês falam de tênis, de verdade. Ele calça 42.');}},
  {t:'Chamar Cema e explicar a ele que contar logo pode ajudar a bloquear o dinheiro.',m:'cema',d:'Levei Vitor a Cema para ajudar a bloquear o dinheiro.',ef:{cfm:7,conf:2,ener:-3},faz:async()=>{await j.fala('cema','Sente. Não vou gritar. Preciso do nome dele, do telefone e da hora. Cada minuto ainda vale alguma coisa.');}},
  {t:'Seguir as regras em silêncio e chamar o próximo. Não cabe a você julgar nem consolar.',m:'registro',d:'Segui as regras no caso de Vitor, em silêncio, e chamei o próximo.',ef:{cfm:5,conf:-3},faz:async()=>{await j.narra('Ele fica sentado mais um pouco, na cadeira que já é do próximo.');}}],'vitor');
},
async j=>{
 const v=j.m('vitor');
 await j.lugar('agencia','fim','17:20',{seco:true});j.painel('---','até amanhã');
 j.poe('eu',10.8,18.4,0);j.poe('gilda',8.4,22.12,0,{senta:1});j.poe('cema',12.8,20.4,-40);j.poe('teodora',14,22.12,0,{senta:1});
 await j.titulo('17:20','Ao vivo','Gilda resolveu falar da praça');
 await j.fala('gilda','Vou fazer uma campanha para quem perdeu dinheiro hoje. Uma de verdade. Só que eu não quero mais pôr meu telefone em lugar nenhum.');
 await j.q('e19q4',{ok:async()=>{await j.fala('gilda','Um monte de letra sem sentido. Perfeito. É a primeira coisa hoje que não parece comigo.');},x:async()=>{await j.fala('cema','Isso não se divulga nem para a mãe. Há uma chave feita justamente para não dizer nada.');}},{marca:'chave'});
 await j.explora('O microfone ainda está ligado',[
  {id:'gil',npc:'gilda',rot:'Gilda',faz:async()=>{
   await j.fala('gilda','Sabe como eu provei que era eu? Não falei nada. Desci do estúdio, vim a pé e deixei todo mundo me ver.');
   await j.narra(v==='registro'?'Um rapaz de mochila passa do outro lado da rua. Não olha para cá.':'Uma senhora idosa abraça um rapaz de mochila no ponto de ônibus. Está brava. Não solta.');j.ef({conf:3,ener:5});}},
  {id:'cem',npc:'cema',rot:'Cema',livre:1,faz:async()=>{await j.fala('cema','Combinei uma palavra com a minha mãe. Se alguém ligar com a minha voz e não souber a palavra, ela desliga. Ela já desligou na minha cara duas vezes. Eu tinha esquecido a palavra.');}}]);
 j.fim('A rádio ficou um minuto em silêncio, de propósito. Ninguém mudou de estação.');
}]};

/* ================= Caso 8: O Cofre ================= */
EXPEDIENTES[20]={n:20,caso:8,nome:'A caixa de cinquenta anos',questoes:['e20q6','e20q4','e20q2','e20q3','e20q1','e20q5','e20q7','e20q8'],
resumo:'O Cofre. A cidade vai abrir uma caixa lacrada há meio século, e dona Celeste quer de volta uma carta que está lá dentro. Cai: Banco Central, política monetária, aval, LGPD, progressões, português e inglês.',
redacao:{tema:'O que uma geração deve deixar para a próxima?',apoio:['Cartas, prédios, dívidas e florestas também são herança.','Nem tudo o que é privado deve virar memória pública.','Escolha uma herança e diga quem deve cuidar dela.']},
mudou:m=>[{devolvo:'A carta de Celeste não foi lida em público. Na lista da caixa há uma linha: “devolvida à autora”.',todos:'Nenhuma carta foi lida sem autorização. Onze autores apareceram. Três choraram antes de abrir.',leio:'Celeste leu a própria carta na praça, com os óculos errados. Ninguém corrigiu.'}[m.carta],m.aval==='ok'?'A promissória do avô de Murilo está em uma moldura, na sala dele. Com o verso para a frente.':''].filter(Boolean),
fontes:[{caso:'Quem emite a moeda',rot:'oficial',txt:'Constituição Federal, art. 164.',link:PL+'constituicao/constituicaocompilado.htm'},{caso:'O nome e o telefone dos moradores',rot:'oficial',txt:'Lei 13.709/2018 (LGPD), art. 6º.',link:PL+'_ato2015-2018/2018/lei/l13709compilado.htm'},{caso:'A assinatura no verso',rot:'oficial',txt:'Código Civil, arts. 897 a 899.',link:PL+'leis/2002/l10406compilada.htm'},{caso:'A caixa e as cartas',rot:'comum',txt:'Situação inventada.'}],
cenas:[
async j=>{
 await j.lugar('agencia','manha','09:20',{seco:true});equipe(j);j.painel('---','abre às 10h');
 j.poe('eu',w(8.2),-15.2,90);j.poe('murilo',w(9.6),-15.1,-90);j.poe('teodora',w(8.9),-16.5,0);
 await j.titulo('Caso 8','A caixa de cinquenta anos','O Cofre. Aniversário da cidade');
 await j.narra('No canto do cofre há uma caixa de ferro do tamanho de um fogão. Tem um lacre de cera e uma data. Hoje é a data.');
 await j.fala('murilo','Murilo, da cultura. Às quatro, abrimos na praça. Vou ler as cartas em voz alta, ao vivo. Vai ser lindo. A placa ficou pronta agora.');
 await j.narra('Teodora chega perto da placa. Depois, chega mais perto.');
 await j.q('e20q6',{ok:async()=>{await j.fala('teodora','O passado com agá, o futuro sem. É só isso que os separa.');},x:async()=>{await j.fala('teodora','Troque por “faz”. Faz cinquenta anos. Daqui faz pouco? Não.');}},{marca:'placa'});
 await j.fala('murilo','E vem muita gente? Avisei três pessoas na segunda. Pedi que cada uma chamasse mais duas, e assim por diante.');
 await j.q('e20q4',{ok:async()=>{await j.fala('murilo','Noventa e três! Aluguei cinquenta cadeiras.');},x:async()=>{await j.fala('teodora','Some os dias, um por um. É mais gente do que cadeira.');}});
 j.pista('A caixa','Lacrada há 50 anos. Dentro há cartas, dinheiro antigo e papéis. Abre às 16h, na praça.');
},
async j=>{
 await j.lugar('agencia','manha','10:30',{seco:true});equipe(j);fila(j,'cl2');j.painel('003','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('murilo',w(9.6),-14.3,-120);j.poe('anselmo',w(7.6),-16,40);j.poe('cema',w(9.4),-15.8,-40);
 await j.titulo('10:30','A conferência','Abre-se antes, para a lista');
 await j.narra('A regra é conferir tudo antes de sair do cofre. O lacre quebra com um estalo de biscoito. O ar de dentro tem cinquenta anos.');
 await j.explora('Faça a lista do que há na caixa',[
  {id:'mur',npc:'murilo',rot:'Murilo',faz:async()=>{
   await j.narra('Um maço de cédulas, novinhas e sem valor. Murilo segura uma contra a luz.');
   await j.fala('murilo','Quem é que manda fazer isto? Se a prefeitura quisesse, podia?');
   await j.q('e20q2',{ok:async()=>{await j.fala('murilo','Então não posso. Era brincadeira. Quase toda.');},x:async()=>{await j.fala('anselmo','Quem imprime obedece. A pergunta é quem manda pôr na rua.');}});}},
  {id:'ans',npc:'anselmo',rot:'Anselmo',faz:async()=>{
   await j.fala('anselmo','Olhe este papel. Uma promissória de um tal Joaquim Reis. E uma assinatura no verso. Isto aqui já custou o sono de alguém.');
   await j.q('e20q3',{ok:async()=>{await j.narra('Murilo se aproxima. O nome do verso é o do avô dele.');await j.fala('murilo','Lá em casa diziam que ele tinha perdido o sítio no jogo.');await j.fala('anselmo','Perdeu garantindo um amigo. É outra história.');},x:async()=>{await j.fala('anselmo','Isto é título de crédito, e não contrato. A garantia tem outro nome.');await j.narra('Murilo lê o verso. É o nome do avô. “Diziam que ele tinha perdido o sítio no jogo”, ele conta.');}},{marca:'aval'});
   j.pista('A promissória','O avô de Murilo garantiu a dívida de um amigo e perdeu o sítio. A família contava outra coisa.');}},
  ...j.livres()]);
},
async j=>{
 await j.lugar('agencia','manha','11:40',{seco:true});equipe(j);j.painel('009','Cofre');
 j.poe('eu',w(8.4),-20.6,90);j.poe('celeste',w(9.8),-20.4,-90);
 await j.titulo('11:40','O envelope azul','Dona Celeste desceu sozinha');
 await j.fala('celeste','Eu tinha vinte e quatro anos. Pediram uma carta para o futuro. Os outros escreveram para o prefeito. Eu escrevi para mim.');
 await j.narra('Ela aponta sem tocar. O envelope é azul. Está escrito: “Celeste, aos 74”.');
 await j.fala('celeste','Eu esqueci o que está escrito. Mas eu me lembro da vontade com que escrevi. Não quero aquilo no alto-falante.');
 await j.narra('Murilo já anunciou as cartas no rádio. Ela é a única autora que ainda mora aqui, pelo que se sabe.');
 await j.humana('celeste','Os envelopes estão na lista. A cerimônia é às quatro. Celeste não pede. Só segura a bolsa com as duas mãos.','O que você faz?',[
  {t:'Devolver a carta a ela e escrever na lista: “devolvida à autora”.',m:'devolvo',d:'Devolvi a carta a Celeste e registrei na lista.',ef:{conf:6,cfm:1},faz:async()=>{await j.narra('Ela põe o envelope na bolsa, fecha, abre e confere se ele ainda está lá.');}},
  {t:'Propor a Murilo que nenhuma carta seja lida sem a autorização do autor ou da família.',m:'todos',d:'Propus que nenhuma carta fosse lida sem autorização.',ef:{cfm:6,conf:3,rst:-2,ener:-4},faz:async()=>{await j.fala('murilo','Mas a festa é a leitura!');await j.narra('Ele olha para o papel do avô, em cima da mesa. Guarda o microfone no bolso.');await j.fala('murilo','Está bem. Vamos ligar para as famílias.');}},
  {t:'Convidar Celeste a ler a carta ela mesma, se quiser.',m:'leio',d:'Convidei Celeste a ler a própria carta na praça.',ef:{conf:4,ener:-2},faz:async()=>{await j.fala('celeste','Eu? No microfone?');await j.narra('Ela não diz que sim. Também não diz que não. Pergunta a que horas bate sol no palco.');}}],'carta');
},
async j=>{
 await j.lugar('agencia','tarde','14:00',{seco:true});equipe(j);fila(j,'cl3');j.painel('016','Cofre');
 j.poe('eu',w(8.2),-14.6,90);j.poe('naira',w(9.6),-14.4,-90);j.poe('cema',w(9.2),-15.9,-30);j.poe('anselmo',w(7.6),-16,40);
 await j.titulo('14:00','Duas horas','Naíra abre as cartas autorizadas');
 await j.fala('naira','Esta é de um menino de intercâmbio. Está em inglês. A família disse que pode ler, e chorou no telefone, em inglês também.');
 await j.q('e20q5',{ok:async()=>{await j.fala('naira','O nome da rua ele esqueceu. O cheiro, não. Vou ler essa bem devagar.');},x:async()=>{await j.fala('naira','Olhe o “but not”. É ali que ele guarda a chuva.');}});
 await j.fala('cema','Agora, a parte chata. O pessoal do show pediu a lista de telefones dos convidados. Para “aproveitar o público”.');
 await j.q('e20q7',{ok:async()=>{await j.fala('cema','As pessoas deram o telefone para uma festa. Não deram para um show. Respondi com uma palavra. Era curta.');},x:async()=>{await j.fala('cema','Os números estão certos e guardados. O que mudou foi o motivo.');}},{marca:'lista'});
 await j.fala('anselmo','Esta caixa parou cinquenta anos com dinheiro dentro. Nos bancos, uma parte também fica parada. Só que por ordem. Sabe o que acontece se a ordem aumenta?');
 await j.q('e20q1',{ok:async()=>{await j.fala('anselmo','Sobra menos para emprestar. Dinheiro guardado é seguro e não faz casa.');},x:async()=>{await j.fala('anselmo','O que está trancado não se empresta. Olhe a caixa.');}});
},
async j=>{
 const c=j.m('carta');
 await j.lugar('agencia','fim','16:40',{seco:true});j.painel('---','aniversário da cidade');
 j.poe('eu',10.8,18.4,0);j.poe('celeste',8.4,22.12,0,{senta:1});j.poe('murilo',12.8,20.4,-40);j.poe('teodora',14,22.12,0,{senta:1});
 await j.titulo('16:40','Celeste, aos 74','Faltaram 43 cadeiras');
 await j.narra(c==='leio'?'Celeste sobe ao palco e abre o envelope azul ali mesmo, na frente de todos.':'A festa segue do outro lado da praça. Celeste abre o envelope azul no banco, no colo, e estende a folha para você.');
 await j.q('e20q8',{ok:async()=>{await j.fala('celeste','Eu queria ir embora. Eu tinha esquecido que queria.');},x:async()=>{await j.fala('celeste','Não era dinheiro, nem raiva. Era a porta. Eu olhava muito para a porta.');}},{marca:'celeste'});
 await j.narra('Há mais uma coisa no envelope: uma passagem de ônibus, só de ida, sem furo. A empresa fechou há trinta anos.');
 await j.explora('Fique mais um pouco',[
  {id:'cel',npc:'celeste',rot:'Dona Celeste',faz:async()=>{
   await j.fala('celeste','Eu perguntei o preço, afinal. Até comprei. Então não foi medo. Eu fiquei porque quis. Passei cinquenta anos sem ter certeza.');
   await j.narra(c==='leio'?'Alguém começa a bater palmas. Ela levanta a mão, como fazia no pátio da escola, e todos param.':c==='todos'?'Perto dela, um homem lê uma carta do pai e ri sozinho. Ninguém pergunta o que está escrito.':'Ela dobra a passagem e a põe de volta. Desta vez, na bolsa.');j.ef({conf:4,ener:7});}},
  {id:'mur',npc:'murilo',rot:'Murilo',livre:1,faz:async()=>{await j.fala('murilo','A caixa volta para o cofre hoje, com cartas novas. Pus uma do meu avô. Quer dizer: sobre ele. A certa.');}}]);
 await j.fala('celeste','Vou escrever outra. Para quem tiver 74 daqui a cinquenta anos. Só vou pôr uma linha: “Pergunte o preço”.');
 j.fim('A caixa voltou para o cofre às seis, com 61 cartas novas. Abre daqui a cinquenta anos.');
}]};
})();
