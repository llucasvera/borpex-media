"""python motion/validar.py salida/FECHA/dia.json  -> sale con error si una pieza no se puede publicar"""
import sys,json
d=json.load(open(sys.argv[1]));E=[]
EST='poster revista plano chat collage gigante split buscador ticket agenda pizarra'.split()
usados={}
for k,p in d.items():
    st=p.get('estilo')
    if st not in EST: E.append(f'{k}: falta estilo válido')
    elif k!='historia':
        if st in usados: E.append(f'{k}: repite el estilo de {usados[st]}')
        usados[st]=k
    es=p.get('escenas') or []
    if p.get('formato') not in('carrusel','historia','reel') or not es: E.append(f'{k}: formato o escenas');continue
    if p['formato']=='carrusel' and len(p.get('pasos',[]))!=len(es): E.append(f'{k}: pasos no coincide con escenas')
    if p['formato']=='reel' and not 15<=sum(s.get('dur',0) for s in es)<=20: E.append(f'{k}: duración fuera de 15-20 s')
    for i,s in enumerate(es,1):
        E+=[f'{k} escena {i}: título largo "{t}"' for t in s.get('titulo',[]) if len(t)>20]
        for o in s.get('objetos',[]):
            pa=o.get('pantalla',{})
            if pa.get('tipo')=='lista' and any(not isinstance(x,dict) or 'a' not in x or 'b' not in x for x in pa.get('items',[])): E.append(f'{k} escena {i}: items de celu deben ser {{a,b,mal}}')
print('\n'.join(E) or 'ok');sys.exit(bool(E))
