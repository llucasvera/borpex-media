import json
old=json.load(open('salida/2026-12-09/dia.json'))
W=[
{"fondo":"rojo","chip":"WHATSAPP","titulo":["WHATSAPP YA","PROGRAMA MENSAJES."],"texto":"La función que muchos pedían: escribís ahora y el mensaje sale cuando vos elijas.","objetos":[{"o":"burbuja","texto":"Enviar mañana 9:00","color":"violeta"},{"o":"check"}]},
{"fondo":"oscuro","chip":"CÓMO","titulo":["HASTA 14 DÍAS","ANTES."],"texto":"Mantené apretado el botón de enviar y elegí fecha y hora: desde 10 minutos hasta 14 días después.","objetos":[{"o":"ficha","texto":"14","sub":"DÍAS"},{"o":"lupa"}]},
{"fondo":"violeta","chip":"OJO","titulo":["QUIZÁ TODAVÍA","NO LA VEAS."],"texto":"Se anunció el 25 de noviembre y llega de a poco en las siguientes semanas.","objetos":[{"o":"lista","items":["Actualizá WhatsApp","Chats y grupos","Fotos y videos"]}]},
{"fondo":"lima","chip":"Y TU NEGOCIO","titulo":["¿Y LAS DUDAS","A LAS 2 AM?"],"texto":"Programar ayuda a avisar. Tu web responde precios, horarios y servicios cuando no estás.","objetos":[{"o":"celu","pantalla":{"tipo":"web","titulo":"TU NEGOCIO","sub":"Abierto 24 h","pregunta":"¿Dudas?","apoyo":"Respondidas","boton":"CONSULTAR","items":["Precios","Horarios"]}},{"o":"check"}],"boton":"ESCRIBINOS “WEB”"}]
reel=[
{"dur":2.5,"fondo":"rojo","titulo":["CONTADOR:","¿OTRA VEZ ESO?"],"objetos":[{"o":"calculadora"},{"o":"lupa"}],"impacto":True},
{"dur":3.5,"fondo":"violeta","titulo":["LA MISMA DUDA,","TODOS LOS DÍAS."],"objetos":[{"o":"celu","pantalla":{"tipo":"lista","titulo":"CHATS","items":[{"a":"¿Qué papeles llevo?","b":"09:02","mal":True},{"a":"¿Atienden hoy?","b":"13:40","mal":True},{"a":"¿Hacen monotributo?","b":"22:15","mal":True}]}}],"impacto":True},
{"dur":3,"fondo":"gris","titulo":["Y EL TRABAJO","SIN HACER."],"objetos":[{"o":"equis"},{"o":"calculadora"}]},
{"dur":4,"fondo":"lima","titulo":["TU WEB LO","CONTESTA."],"objetos":[{"o":"lista","items":["Qué hacés","Qué traer","Cómo pedir turno"]}],"impacto":True},
{"dur":3,"fondo":"oscuro","titulo":["RECUPERÁ","TUS HORAS."],"objetos":[{"o":"calculadora"},{"o":"check"}],"boton":"ESCRIBINOS “WEB”"}]
reelb=[
{"dur":2.5,"fondo":"rojo","titulo":["ENERO LLEGA.","TODOS ARRANCAN."],"objetos":[{"o":"pesa"},{"o":"lupa"}],"impacto":True},
{"dur":3.5,"fondo":"violeta","titulo":["BUSCAN GIMNASIO","DESDE LA CAMA."],"objetos":[{"o":"burbuja","texto":"¿Cuánto sale?","color":"violeta"},{"o":"luna"}]},
{"dur":3,"fondo":"gris","titulo":["EL TUYO NO","DICE HORARIOS."],"objetos":[{"o":"equis"},{"o":"pesa"}],"impacto":True},
{"dur":4,"fondo":"lima","titulo":["CON TU WEB,","SE ANOTAN."],"objetos":[{"o":"celu","pantalla":{"tipo":"web","titulo":"TU GIMNASIO","sub":"Planes · Horarios","pregunta":"¿Arrancás?","apoyo":"Probá una clase","boton":"ANOTARME","items":["Horarios","Ubicación"]}},{"o":"check"}],"impacto":True},
{"dur":3,"fondo":"oscuro","titulo":["LLEGÁ ANTES","QUE ENERO."],"objetos":[{"o":"pesa"}],"boton":"ESCRIBINOS “WEB”"}]
d={"noticia":{"formato":"carrusel","pasos":["QUÉ PASÓ","CÓMO","OJO","TU WEB"],"escenas":W},"historia":{"formato":"historia","escenas":W},
"noticia2":old["noticia2"],"carrusel":old["carrusel"],"reel":{"formato":"reel","escenas":reel},"reel2":old["reel2"],"reelb":{"formato":"reel","escenas":reelb}}
json.dump(d,open('salida/2026-12-09b/dia.json','w'),ensure_ascii=False)
