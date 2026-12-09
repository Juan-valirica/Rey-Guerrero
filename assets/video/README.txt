CARPETA DE VIDEOS — reyguerrero.co
===================================

Subir aquí los 9 videos (MP4, H.264 + AAC) con EXACTAMENTE estos nombres:

RECETAS (verticales 9:16) — sección "Recetas en video" de la home:
  vid-receta-ceviche-7-pecados.mp4
  vid-receta-arroz-putiao.mp4
  vid-receta-arroz-dona-bella.mp4
  vid-receta-langostinos-moja-calzon.mp4    ← RENOMBRAR (original: vid-receta-langostinosmoja-calzon.mp4)
  vid-receta-sancocho-de-gallina.mp4
  vid-receta-sopa-7-potencias.mp4

RESTAURANTE Y EVENTOS (verticales 9:16) — sección "Véalo antes de vivirlo":
  el-restaurante.mp4
  evento-en-restaurante-rey-guerrero.mp4    ← RENOMBRAR (original: evento-en-restaurante-gey-guerrero.mp4)

LIBRO (horizontal 16:9) — sección Libro (home) y página /libro/:
  presentacion-libro-sabores-de-resistencia.mp4

Notas:
· Si los dos archivos marcados se suben con su nombre original, el sitio
  igual los reproduce (hay fallback en JS), pero los nombres corregidos son
  los que apuntan el schema.org y el sitemap — mejor renombrar.
· Ningún video se descarga al cargar la página (patrón facade): el peso del
  archivo no afecta el performance de la página, solo el arranque de la
  reproducción. Aún así, recomendado comprimir antes de subir:

  ffmpeg -i INPUT.mp4 -c:v libx264 -crf 24 -preset slow -vf "scale=-2:1280" \
         -movflags +faststart -c:a aac -b:a 128k OUTPUT.mp4

  (para el video horizontal del libro usar scale=1920:-2; el flag
  +faststart es importante: permite que el video arranque sin descargarse
  completo)

· Posters: hoy se usan fotos existentes de /assets/img como miniatura.
  Para usar un fotograma real del video:
  ffmpeg -i VIDEO.mp4 -ss 00:00:02 -frames:v 1 -q:v 3 poster.jpg

· PORTADA DEL VIDEO DEL LIBRO: /assets/img/libro-presentacion-gourmand.jpg
  (Rey leyendo el libro). Ya está en el repo y se despliega sola — es el
  poster del video de la presentación en la home y en /libro/, y la
  miniatura que apuntan el schema.org y el sitemap.

· DEPLOY: el workflow de GitHub (deploy.yml) excluye /assets/video/ del
  mirror con --delete, así que los videos subidos a mano al cPanel NO se
  borran al hacer deploy.
