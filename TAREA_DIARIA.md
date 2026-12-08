# Rutina diaria (America/Argentina/Cordoba)

## MODO: PUBLICACIÓN AUTOMÁTICA (pedido del dueño)
Las piezas que pasan la revisión (ESTANDAR.md) se programan en Buffer sin esperar aprobación: mode=customScheduled, schedulingType=automatic, dueAt del día con -03:00 en los horarios del paso 5. Si un horario ya pasó, usar 30 minutos desde ahora.
Una pieza que no cumple, o con un dato sin verificar, no se programa: se corrige; si no se logra, queda como borrador y se avisa.

1. bash setup.sh. Leer registro.md.
2. Planear: elegir las piezas del día (noticias, rubro, ángulo y gancho) y escribir el plan en salida/FECHA/plan.md. Después: noticias → redactor → disenador → revisor.
3. Escribir salida/FECHA/dia.json (claves: noticia, noticia2, historia, reel, reel2, carrusel) y salida/FECHA/captions.md; renderizar.
4. commit y push; URL https://raw.githubusercontent.com/llucasvera/borpex-media/main/salida/FECHA/...
5. Buffer: 09:00 noticia (carrusel IG) · 09:05-09:20 historia (la noticia completa, mismas placas en formato historia 9:16, una publicación cada 5 min) · 13:00 reel (IG y TikTok) · 18:00 noticia2 (carrusel IG) · 19:30 carrusel por rubro (IG y TikTok) · 21:30 reel2 (IG y TikTok).
   Las noticias van en carrusel. reel2 usa otro formato y tema (tip, mito o error común). Máximo 10 programadas por canal. En listas de celu cada ítem es {a,b,mal}. Revisar que nada quede cortado.
6. Anotar en registro.md (idea, gancho, rubro, composición, noticia y URL, estado) y resumir fallos.

Dos noticias por día; si solo una es relevante y verificable, publicar una.
Rubros rotando: odontólogo (muela), cafetería (taza), abogado (balanza), inmobiliaria (casa), gimnasio (pesa), contador (calculadora), oficios (herramienta), comercio (tienda).

## Formato de dia.json
Pieza: {formato: carrusel|historia|reel, estilo (ver ESTANDAR.md), pasos: [] (solo carrusel, uno por escena), escenas: []}
Escena: {dur (reel), fondo: lima|oscuro|violeta|rojo|gris, chip, titulo: [línea1, línea2] (máx. 20 caracteres), texto (solo noticias), pie, boton, impacto,
 objetos: [protagonista, secundario, secundario]}  — o bien  {avisos: [hasta 6 mensajes], quien, hora, estado: grises|polvo}
Objetos {o: ...}: muela(animo:'mal') casa taza balanza pesa calculadora herramienta tienda lupa check equis luna
 cartel(texto,sub) ficha(texto,sub) burbuja(texto,color) lista(items×3) celu(pantalla:{tipo: lista|web|bloqueo, ...}) — ver ejemplos/dia.json

## Buffer
organizationId 6b1741b816f45c013c299696 · Instagram 6b176dd85ead0a865d50ede1 · TikTok 6b176e0c5ead0a865d50ef91
Antes de crear, revisar con list_posts que no exista ya la pieza del día.

## Autonomía (nadie va a intervenir)
- Empezar con git pull en main: las reglas del repositorio son la versión vigente.
- Antes de generar: list_posts (scheduled, sending, sent) de hoy. Programar solo los horarios que falten; si no falta ninguno, no crear nada.
- Antes de renderizar: python motion/validar.py salida/FECHA/dia.json y corregir hasta que diga ok.
- Antes de programar: cada URL raw debe responder 200.
- No preguntar nada. Si una pieza falla dos veces, omitirla y seguir con las demás.
- Sin noticia verificable: reemplazar ese horario por un carrusel de consejo (sin datos inventados).
- Si Buffer rechaza por cola llena o error, reintentar una vez y registrar lo que quedó afuera.
- No editar ni borrar publicaciones existentes.
- Al final: push de registro.md y un resumen corto: programadas, omitidas y motivo.
- Si el dueño borró publicaciones de Buffer, lo que no figure en list_posts se considera pendiente, aunque registro.md diga que estaba cargado.

## FECHA OBJETIVO (manda sobre cualquier "del día" u "hoy" de la tarea)
- Si la corrida empieza antes de las 12:00 de Córdoba: fecha objetivo = hoy. Si empieza a las 12:00 o después: fecha objetivo = mañana.
- list_posts, carpeta salida/FECHA/ y horarios se refieren a la fecha objetivo.
- Lo pendiente lo decide Buffer: si en list_posts no está programado para la fecha objetivo, se genera, aunque registro.md diga "no volver a generar".
- Que hoy ya esté publicado NO es motivo para terminar sin crear.
