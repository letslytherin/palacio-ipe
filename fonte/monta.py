"""Junta tudo em um arquivo só, que abre sem internet: python -X utf8 monta.py"""
import pathlib,re
A=pathlib.Path(__file__).parent;le=lambda n:(A/n).read_text(encoding='utf-8');H=A/'historia'
hist=['historia/config-edital.js','historia/personagens.js']+[f'historia/{f.name}' for f in sorted(H.glob('questoes*.js'))+sorted(H.glob('expediente*.js'))]+['historia/tutores.js','historia/fases.js','historia/som.js']
js='\n'.join(le(n).replace('/*HOJE*/',le('hoje.js')).replace('/*VENDAS*/',le('vendas.js')+'\n'+le('temas.js')) for n in ['base.js','gente.js','visual.js','fachada.js','andares.js','vida.js','jogo.js','palco.js','historia.js','app.js','novidade.js','inicio.js'])
tx=[le(n) for n in hist]
for j in tx+[js]: assert '</script' not in j
# toda palavra marcada com [[ ]] precisa ter explicação
g=set(re.findall(r"'([^']+)':'",le('historia/personagens.js').split('GLOSSARIO')[1]));u=set(re.findall(r'\[\[([A-Za-zÀ-ú][^\]|]+)',''.join(tx)));assert all(x in g or x.lower() in g for x in u),u-g
# as fases do Hoje: toda aula e toda história, uma vez cada
fa=le('historia/fases.js').split('window.FASES')[1];au=re.findall(r"^ ?'([^']+)':\{",le('historia/tutores.js'),re.M);P=[re.findall(r"'([^']+)'|(\d+)",l.split("',[",1)[1]) for l in fa.splitlines() if l.startswith("['")];ta=sorted(a for f in P for a,n in f if a);tn=sorted(int(n) for f in P for a,n in f if n)
assert len(P)==16 and tn==list(range(1,61)),tn
assert ta==sorted(set(ta)) and set(ta)==set(au),set(ta)^set(au)
h=le('pagina.html').replace('/*CSS*/',le('letras.css')+le('estilo.css')+le('historia.css')).replace('/*TRES*/',le('three.min.js').replace('</script','<\\/script')).replace('<script>/*JOGO*/</script>',''.join('<script>%s</script>\n'%j for j in tx)+'<script>'+js+'</script>')
# versão: muda só quando o jogo muda; o jogo aberto compara com versao.txt e oferece a atualização
import hashlib,datetime;k=hashlib.sha1(h.encode()).hexdigest()[:8];vt=A.parent/'versao.txt';v=vt.read_text(encoding='utf-8').strip() if vt.exists() else ''
if not v.endswith(k):v=datetime.datetime.now().strftime('%d/%m/%Y %H:%M ')+k;vt.write_text(v,encoding='utf-8',newline='')
assert h.count('@@VERSAO@@')==1;h=h.replace('@@VERSAO@@',v)
s=A.parent/'palacio-ipe.html';s.write_text(h,encoding='utf-8',newline='\n');print(s,len(h.encode())//1024,'KB')
