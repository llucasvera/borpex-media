# Rutina diaria: 08:00 America/Argentina/Cordoba
1. bash setup.sh. Leer registro.md.
2. noticias → redactor → disenador → revisor.
3. commit y push de salida/FECHA/ a este repo. Usar URL https://raw.githubusercontent.com/llucasvera/borpex-media/main/...
4. Programar en Buffer (canales de Borpex, schedulingType automatic, customScheduled):
   - 09:00 noticia (post) e historia de la noticia
   - 13:00 reel (IG reel y TikTok)
   - 19:30 carrusel (IG y TikTok)
5. Anotar en registro.md (fecha, noticia y URL, profesión, temas, estado) y avisar fallos.

Si la noticia no se verifica o el revisor rechaza, esa pieza no se publica.

## Rotación (para no repetir)
- Identidad primero: "liquido" y "lima" (negro + lima Borpex) son los temas principales, al menos 3 de cada 4 piezas. "violeta", "editorial" y "senal" son acentos: máximo 1 pieza por día y no todos los días.
- Constantes en todos los temas: logo BPX., Anton, etiquetas en JetBrains Mono y cinta inferior.
- La variedad viene sobre todo de las composiciones, no del color.
- Composiciones: portada, lista, barras, bloques, cifra, cierre. No repetir la misma secuencia dos días seguidos.
- Profesiones: odontólogo, abogado, contador, inmobiliaria, cafetería, gimnasio, psicólogo, oficios.
- "cifra" y datos numéricos: solo con fuente verificada. "barras" es decorativo: no presentarlo como medición.
- Cada lunes: revisar métricas, ajustar horarios y proponer un tema o composición nueva en engine.js.

## Buffer
organizationId 6b1741b816f45c013c299696 · Instagram 6b176dd85ead0a865d50ede1 · TikTok 6b176e0c5ead0a865d50ef91
Antes de programar, revisar con list_posts que no exista ya una pieza del mismo día y hora.

## Noticias (obligatorio)
- Cada placa explica con 2 o 3 oraciones qué pasó, qué cambia y qué hacer; no solo titulares.
- El caption termina con "Fuentes:": nombre, fecha y URL de cada página usada. Priorizar la fuente original.
- Solo citar páginas abiertas y verificadas. Sin fuente, no se publica.

## Guion y caption (obligatorio)
- Antes de animar un reel, escribir guiones/NN-nombre.md: idea, para quién, qué debe sentir y hacer, técnicas y escenas con tiempos. Modelo: guiones/01-notificaciones.md.
- Cada publicación y cada video (Instagram y TikTok) lleva su propio caption: gancho en la primera línea, desarrollo, un llamado y hasta 5 hashtags.
- No inventar cifras ni urgencias falsas.
