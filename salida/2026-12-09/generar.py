import json
N=[
{"fondo":"rojo","chip":"MERCADO LIBRE","titulo":["MERCADO LIBRE","LE CERRÓ LA PUERTA."],"texto":"Bloqueó el acceso a su sitio de asistentes de inteligencia artificial como ChatGPT, Claude y Perplexity.","objetos":[{"o":"ficha","texto":"MELI","sub":"MERCADO LIBRE"},{"o":"equis"}]},
{"fondo":"oscuro","chip":"QUÉ IMPIDE","titulo":["SIN ROBOTS","DE COMPRAS."],"texto":"Esos programas ya no pueden recorrer la plataforma para buscar, comparar o comprar en nombre de las personas.","objetos":[{"o":"lupa"},{"o":"equis"}]},
{"fondo":"violeta","chip":"POR QUÉ","titulo":["QUIERE EL","SUYO PROPIO."],"texto":"La empresa prioriza crear su propio agente. Lo que está en juego: el control de la compra y de los datos del cliente.","objetos":[{"o":"burbuja","texto":"¿Quién te compra?","color":"violeta"},{"o":"tienda"}]},
{"fondo":"lima","chip":"Y VOS","titulo":["¿DE QUIÉN SON","TUS CLIENTES?"],"texto":"Si solo vendés en plataformas ajenas, ellas ponen las reglas. Tu web es tu propio local.","objetos":[{"o":"tienda"},{"o":"check"}],"boton":"ESCRIBINOS “WEB”"}]
I=[
{"fondo":"rojo","chip":"INSTAGRAM","titulo":["INSTAGRAM FRENA","LA IA OCULTA."],"texto":"El contenido realista hecho con IA y sin etiqueta ya no entra en las recomendaciones.","objetos":[{"o":"ficha","texto":"INSTAGRAM","sub":"IA SIN ETIQUETA"},{"o":"equis"}]},
{"fondo":"oscuro","chip":"EL RIESGO","titulo":["MENOS ALCANCE","PARA TU CUENTA."],"texto":"Si una cuenta reincide, su perfil entero puede quedar fuera de las recomendaciones.","objetos":[{"o":"celu","pantalla":{"tipo":"lista","titulo":"TU CUENTA","items":[{"a":"Foto con IA","b":"sin etiqueta","mal":True},{"a":"Recomendaciones","b":"fuera","mal":True},{"a":"Alcance","b":"limitado","mal":True}]}},{"o":"equis"}]},
{"fondo":"violeta","chip":"QUÉ HACER","titulo":["ETIQUETALO","Y LISTO."],"texto":"Instagram no penaliza el contenido de IA bien etiquetado.","objetos":[{"o":"lista","items":["Marcá lo hecho con IA","Revisá avisos","Pedí revisión si falla"]}]},
{"fondo":"lima","chip":"BORPEX","titulo":["NO DEPENDAS","DEL ALGORITMO."],"texto":"Las reglas de las redes cambian. Tu web sigue siendo tuya. Guardá este post.","objetos":[{"o":"check"},{"o":"lupa"}],"boton":"ESCRIBINOS “WEB”"}]
car=[
{"fondo":"violeta","chip":"INMOBILIARIAS","titulo":["23:10. BUSCA","SU PRÓXIMA CASA."],"objetos":[{"o":"casa"},{"o":"luna"},{"o":"lupa"}],"pie":"TU OFICINA ESTÁ CERRADA"},
{"fondo":"rojo","chip":"EL PROBLEMA","titulo":["VE UNA FOTO","Y NADA MÁS."],"objetos":[{"o":"burbuja","texto":"¿Precio? ¿Zona?","color":"violeta"},{"o":"casa"},{"o":"equis"}],"pie":"PREGUNTA Y ESPERA HASTA MAÑANA"},
{"fondo":"gris","chip":"MIENTRAS TANTO","titulo":["SIGUE","MIRANDO OTRAS."],"objetos":[{"o":"lupa"},{"o":"casa"},{"o":"casa"}]},
{"fondo":"lima","chip":"CON TU WEB","titulo":["VE TODO","Y CONSULTA."],"objetos":[{"o":"celu","pantalla":{"tipo":"web","titulo":"TU INMOBILIARIA","sub":"Fotos · Mapa","pregunta":"Casa 3 amb.","apoyo":"Ver detalle","boton":"CONSULTAR","items":["Precio","Ubicación"]}},{"o":"check"}]},
{"fondo":"oscuro","chip":"BORPEX","titulo":["TU CARTERA,","ABIERTA SIEMPRE."],"objetos":[{"o":"casa"},{"o":"check"}],"boton":"ESCRIBINOS “WEB”","pie":"MANDÁSELO A TU SOCIO"}]
reel=[
{"dur":2.5,"fondo":"rojo","titulo":["ABOGADO:","TE ESTÁN BUSCANDO."],"objetos":[{"o":"balanza"},{"o":"lupa"}],"impacto":True},
{"dur":3.5,"fondo":"violeta","titulo":["LE LLEGÓ UNA","CARTA DOCUMENTO."],"objetos":[{"o":"ficha","texto":"¡YA!","sub":"URGENTE"},{"o":"lupa"}]},
{"dur":3,"fondo":"gris","titulo":["BUSCA TU NOMBRE.","NO APARECE NADA."],"objetos":[{"o":"celu","pantalla":{"tipo":"lista","titulo":"RESULTADOS","items":[{"a":"Sin web","b":"no hay datos","mal":True},{"a":"Sin horarios","b":"¿atiende?","mal":True},{"a":"Sin contacto","b":"¿cómo escribo?","mal":True}]}},{"o":"equis"}],"impacto":True},
{"dur":4,"fondo":"lima","titulo":["CON TU WEB,","TE ENCUENTRA."],"objetos":[{"o":"celu","pantalla":{"tipo":"web","titulo":"TU ESTUDIO","sub":"Áreas · Contacto","pregunta":"¿Te notificaron?","apoyo":"Consultanos","boton":"ESCRIBIR","items":["Laboral","Familia"]}},{"o":"check"}],"impacto":True},
{"dur":3,"fondo":"oscuro","titulo":["¿TE VAN A","ENCONTRAR?"],"objetos":[{"o":"balanza"}],"boton":"ESCRIBINOS “WEB”"}]
reel2=[
{"dur":2.5,"fondo":"rojo","titulo":["TU INSTAGRAM","NO ES TU WEB."],"objetos":[{"o":"celu","pantalla":{"tipo":"lista","titulo":"TU PERFIL","items":[{"a":"Fotos","b":"se pierden abajo","mal":True},{"a":"Historias","b":"duran 24 h","mal":True},{"a":"Mensajes","b":"sin responder","mal":True}]}},{"o":"equis"}],"impacto":True},
{"dur":3.5,"fondo":"gris","titulo":["EL PRECIO ESTÁ","EN UNA HISTORIA..."],"objetos":[{"o":"burbuja","texto":"¿Precio?","color":"violeta"},{"o":"lupa"}]},
{"dur":3,"fondo":"violeta","titulo":["...QUE SE BORRÓ","HACE UNA SEMANA."],"objetos":[{"o":"equis"},{"o":"lupa"}],"impacto":True},
{"dur":4,"fondo":"lima","titulo":["EN TU WEB,","TODO QUEDA."],"objetos":[{"o":"lista","items":["Precios","Servicios","Cómo comprar"]}],"impacto":True},
{"dur":3,"fondo":"oscuro","titulo":["LAS DOS JUNTAS","VENDEN MEJOR."],"objetos":[{"o":"tienda"},{"o":"check"}],"boton":"ESCRIBINOS “WEB”"}]
d={"noticia":{"formato":"carrusel","pasos":["QUÉ PASÓ","QUÉ IMPIDE","POR QUÉ","Y VOS"],"escenas":N},
"historia":{"formato":"historia","escenas":N},
"noticia2":{"formato":"carrusel","pasos":["QUÉ PASÓ","EL RIESGO","QUÉ HACER","TU WEB"],"escenas":I},
"carrusel":{"formato":"carrusel","pasos":["LA NOCHE","EL PROBLEMA","LA FUGA","CON WEB","BORPEX"],"escenas":car},
"reel":{"formato":"reel","escenas":reel},"reel2":{"formato":"reel","escenas":reel2}}
json.dump(d,open('salida/2026-12-09/dia.json','w'),ensure_ascii=False)
