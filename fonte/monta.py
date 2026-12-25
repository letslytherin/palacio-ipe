"""Junta tudo em um arquivo só, que abre sem internet: python -X utf8 monta.py"""
import pathlib,re
A=pathlib.Path(__file__).parent;le=lambda n:(A/n).read_text(encoding='utf-8');H=A/'historia'
hist=['historia/config-edital.js','historia/personagens.js']+[f'historia/{f.name}' for f in sorted(H.glob('questoes*.js'))+sorted(H.glob('expediente*.js'))]+['historia/tutores.js','historia/som.js']
js='\n'.join(le(n) for n in ['base.js','gente.js','visual.js','fachada.js','andares.js','vida.js','jogo.js','palco.js','historia.js','app.js','inicio.js'])
tx=[le(n) for n in hist]
for j in tx+[js]: assert '</script' not in j
# toda palavra marcada com [[ ]] precisa ter explicação
g=set(re.findall(r"'([^']+)':'",le('historia/personagens.js').split('GLOSSARIO')[1]));u=set(re.findall(r'\[\[([A-Za-zÀ-ú][^\]|]+)',''.join(tx)));assert all(x in g or x.lower() in g for x in u),u-g
h=le('pagina.html').replace('/*CSS*/',le('letras.css')+le('estilo.css')+le('historia.css')).replace('/*TRES*/',le('three.min.js').replace('</script','<\\/script')).replace('<script>/*JOGO*/</script>',''.join('<script>%s</script>\n'%j for j in tx)+'<script>'+js+'</script>')
s=A.parent/'palacio-ipe.html';s.write_text(h,encoding='utf-8',newline='\n');print(s,len(h.encode())//1024,'KB')
