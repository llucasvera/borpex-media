# Rutina diaria (America/Argentina/Cordoba)

## MODO: BORRADORES LISTOS (pedido del dueño)
Solo si la pieza cumple ESTANDAR.md, subirla a Buffer con saveToDraft=true, completa (archivos, caption y tipo), para que él la publique. No programar ni publicar. En el resumen final indicar la hora sugerida de cada una.

1. bash setup.sh. Leer registro.md.
2. noticias → redactor → disenador → revisor.
3. Escribir salida/FECHA/dia.json (claves: noticia, historia, reel, carrusel) y salida/FECHA/captions.md; renderizar.
4. commit y push; URL https://raw.githubusercontent.com/llucasvera/borpex-media/main/salida/FECHA/...
5. Buffer: 09:00 noticia (carrusel) e historia · 13:00 reel (IG reel y TikTok) · 19:30 carrusel por rubro.
6. Anotar en registro.md (idea, gancho, rubro, composición, noticia y URL, estado) y resumir fallos.

Si no hay una noticia relevante y verificable, no publicar noticia ese día.
Rubros rotando: odontólogo (muela), cafetería (taza), abogado (balanza), inmobiliaria (casa), gimnasio (pesa), contador (calculadora), oficios (herramienta), comercio (tienda).

## Formato de dia.json
Pieza: {formato: carrusel|historia|reel, pasos: [] (solo carrusel, uno por escena), escenas: []}
Escena: {dur (reel), fondo: lima|oscuro|violeta|rojo|gris, chip, titulo: [línea1, línea2] (máx. 20 caracteres), texto (solo noticias), pie, boton, impacto,
 objetos: [protagonista, secundario, secundario]}  — o bien  {avisos: [hasta 6 mensajes], quien, hora, estado: grises|polvo}
Objetos {o: ...}: muela(animo:'mal') casa taza balanza pesa calculadora herramienta tienda lupa check equis luna
 cartel(texto,sub) ficha(texto,sub) burbuja(texto,color) lista(items×3) celu(pantalla:{tipo: lista|web|bloqueo, ...}) — ver ejemplos/dia.json

## Buffer
organizationId 6b1741b816f45c013c299696 · Instagram 6b176dd85ead0a865d50ede1 · TikTok 6b176e0c5ead0a865d50ef91
Antes de crear, revisar con list_posts que no exista ya la pieza del día.
