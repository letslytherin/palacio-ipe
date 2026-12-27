# Palácio do Ipê

Jogo de estudo em 3D para Escriturário (Agente Comercial), com base no edital de 2022. O edital novo ainda não saiu. Jogue em https://letslytherin.github.io/palacio-ipe/ toque em "Salvar app" para instalar no aparelho, ou baixe `palacio-ipe.html`, que também funciona sem internet.

- Atenda pessoas, escolha o que fazer em cada situação e responda às questões do concurso no meio do caso.
- São 12 expedientes com 4 finais e 16 Casos do Palácio, quatro em cada sala, mais 20 Missões do Edital, 12 missões do Setor de Vendas e ainda 40 questões só de treino: 460 questões criadas para treino, mais 29 de provas reais de vendas.
- Início por tema (`fonte/temas.js`): ao abrir, o jogo pergunta o que a pessoa quer estudar, com os temas do edital de 2022. A escolha leva ao setor do tema e monta um roteiro com aula, missões e dez questões. Se ela quiser, entram três questões e uma história de outros temas.
- Setor de Vendas (`fonte/vendas.js`, missões 37 a 48): fica no Salão do Atendimento e só trata de Vendas e Negociação, com foco em termos parecidos. Tem o jogo “Qual é qual?”, resumo e aulas.
- Aviso de atualização (`fonte/novidade.js`): `monta.py` grava `versao.txt`; o jogo aberto compara e oferece a versão nova. Para anunciar outra novidade, troque o `id` e o texto de `NOVIDADE`.
- Questões de provas reais de vendas (`fonte/historia/questoesR.js`): enunciado da banca, com banca, órgão e ano; as explicações são do jogo. Levam o selo “Prova real” e nunca se misturam com as criadas.
- Hoje: o que fazer em cada dia, na ordem, conforme o tempo (15 min, 30 min ou 1 hora). São 14 fases (`fonte/historia/fases.js`), com aula antes de cada história e cinco questões no fim. A ordem é sugestão do jogo, não do edital, e nada fica trancado.
- Três erros no mesmo tema chamam um tutor, com aula curta. São 50 aulas.
- As missões têm escolhas de conduta, com advertência, suspensão e demissão. As faltas vêm do art. 482 da CLT.
- O editor "Meu personagem" tem corpo, rosto, cabelo, roupa, acessórios e quatro visuais salvos (`fonte/visual.js`).
- Fontes em `fonte`. Para montar: `python -X utf8 monta.py` dentro dessa pasta e depois copiar `palacio-ipe.html` para `index.html`.
- As questões deste repositório são criadas para treino, não são de prova real. O jogo aceita um arquivo particular de questões reais, que não fica aqui.
- O banco, a cidade e as pessoas são inventados. O jogo não tem ligação com o Banco do Brasil.
- O 3D usa Three.js (licença MIT). A letra é a Saira Semi Condensed (licença OFL).
- Este repositório é público: nunca colocar aqui enunciado de prova real nem dado pessoal.
