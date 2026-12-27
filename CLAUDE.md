# Guía del canal MinutosCuriososRY

Leer al empezar cada sesión. Contestar SIEMPRE en español.

## Canal
- Canal: MinutosCuriososRY. Hashtag: #MinutosCuriososRY.
- Shorts verticales 1080x1920, normalmente 3 partes de ~25–30 s que luego se unen en un solo video.
- Audiencia: adultos mayores. Nada infantil. Estilo cinematográfico, muchos cambios de escena, MAPAS como protagonistas.
- Temas actuales y de presente/futuro (geopolítica, ejércitos, armas, países).

## Flujo de trabajo (no saltarse pasos)
0. ANTES de proponer un tema: revisar `studio/VIDEOS_HECHOS.md` (videos ya subidos) para NO repetir. Al terminar cada video, añadirlo ahí.
1. Investigar con fuentes y datos verificados.
2. Narración primero, para aprobación.
3. Mostrar las imágenes parte por parte en video SIN audio.
4. Voz SOLO cuando el usuario la apruebe (ElevenLabs gasta créditos: nunca generar sin permiso y decir cuántos caracteres leerá).
5. El usuario prueba el video. Luego: portada, texto de Facebook, título y descripción de YouTube.
6. Al terminar cada video: guardar los cambios de `studio/` en git y anotar lo aprendido abajo.

## Importante
- Dic-2026 el usuario aclaró: él NO puso reglas de derechos/fotos ni otras restricciones; muchas las añadió Claude. No presentarlas nunca como "nuestra regla": decir que es una recomendación y dejar que el usuario decida.
- El usuario decidió (dic-2026) que se pueden usar clips/fotos de noticias u otros canales (incluso con marca de agua) si se transforman con narración, mapas y montaje propios. Claude solo avisa del riesgo de un clip concreto si lo ve (reclamo de Content ID o strike), sin prohibir.

## Meta actual (dic-2026)
- Prioridad: conseguir la monetización (1.000 suscriptores + 4.000 horas de reproducción pública de videos LARGOS en 12 meses; las vistas de Shorts no suman horas). Por eso: videos largos de 10–15 min, cada Short enlazado al largo («Video relacionado»), listas de reproducción y pantallas finales. Después de monetizar, contenido más original.
- Ojo: en la revisión para entrar al programa YouTube mira si hay "contenido reutilizado"; que los clips ajenos sean trozos cortos y transformados.

## Narración
- Gancho fuerte, emoción y el PORQUÉ. Frases cortas. Datos verificados.
- Sin dudas en la voz; los matices van en la descripción.
- Regla del usuario: VARIAR las aperturas y los cierres (no repetir siempre la misma fórmula). "¿Sabías…?" está permitido: el usuario decide. No poner restricciones que el usuario no haya pedido.
- Cada parte se entrega como un párrafo continuo, nunca como líneas numeradas.
- Números y nombres escritos en palabras para la voz.

## Voz
- ElevenLabs, voz "Fernando Martínez – Rapid, Persuasive", voice_id `dlGxemPxFMTY7iXagmOj`, modelo `eleven_v4`, ajustes por defecto.
- Endpoint con marcas de tiempo: `POST https://api.elevenlabs.io/v1/text-to-speech/dlGxemPxFMTY7iXagmOj/with-timestamps?output_format=mp3_44100_128` con cabecera `xi-api-key: proxy-injected` (el proxy pone la clave). Nunca escribir ni mostrar la clave.
- Después: ffmpeg `atempo=1.1`. Tiempos de palabras = tiempo / 1.1.
- Al unir partes, recortar las colas (~0.15 s tras la última palabra) para que NO queden pausas largas entre partes.

## Estilo visual
- Mapa satelital plano (Mercator), bordes neón que se dibujan, banderas en círculo, etiquetas y stickers amarillos. NO globo terráqueo, NO personajes ni retratos, NO subtítulos, NO cuadrícula.
- Poco zoom: que se vea la geografía.
- Misiles, barcos y aviones lo más REALES posible y bien animados. Nada de caricaturas (rechazados: barquitos de juguete, edificios de caricatura en vista lateral). Los barcos llevan la bandera del país del que se habla.
- Preferir siempre escenas sobre el MAPA antes que diagramas de lado.
- Portadas: el texto en la zona central segura (arriba y abajo se tapa).
- Símbolos nazis: el usuario decidió (dic-2026) usar la bandera alemana histórica `FL.dn` SOLO para marcar las tropas alemanas en mapas de la 2.ª GM (riesgo de alcance avisado). Nada más fuera de ese contexto. (Recomendación de Claude, NO regla del usuario; el usuario decide en cada caso: evitar imágenes con marca de agua o con derechos por riesgo de reclamo; preferir fotos libres —kremlin.ru y khamenei.ir son CC BY 4.0—; cuidado con voz o animación con IA de personas reales.)

## Sonido
- NUEVO (27-dic-2026, elegido por el usuario y le gustó): sonido de línea = ráfaga digital `studio/assets/sfx_linea.wav` (sacada del audio que él mandó) repetida SIN pausas, solo mientras se dibuja una ruta/línea. Generar con `python3 sfx_linea.py sync/X.json p1,p2,p3 out/sfx.wav` y mezclar a volumen 0.06. Un SOLO sonido de efecto en el video (no añadir whoosh ni otros encima). Lo de abajo (pasitos) queda como alternativa antigua.
- "Pasitos" suaves (tick) SOLO mientras se dibuja una línea, flecha o borde. Nunca al principio del video. Volumen 0.07 en la mezcla (dic-2026 el usuario los pidió más bajitos; probó otros sonidos y prefirió seguir con los pasitos).

## Textos
- Facebook: un bloque = línea de título, descripción de 200–400 caracteres, hashtags. Sin etiquetas.
- YouTube: títulos con términos que la gente busca; son Shorts.

## Herramientas (carpeta `studio/`)
- `npm install` en `studio/` (d3-geo, d3-array, topojson-client, world-atlas). Playwright y Chromium ya vienen en el entorno.
- `lib/core.js`: proyección Mercator (mundo de 16000 px), cámara `cam(K,t)` con claves `[t,lon,lat,zoom]`, `scr(c,ll)`, `mapImg`, `traceV` (borde neón), `tagV`, `bigT`, `stickerV`, `stampV`, `pinV`, `flagCirc` y banderas `FL` (us, cu, ve, ru, su, mx), `burstV`, `trailV`, `bez`.
- `lib/ships.js`: `tankerTop` (petrolero realista visto desde arriba, con bandera opcional).
- `assets/`: imágenes satelitales NASA GIBS (dominio público) `carib_day.jpg` (BlueMarble) y `carib_night.jpg` (VIIRS Black Marble), región lon -100..-55, lat 0..45, Web Mercator. Para otra región: WMS `https://gibs.earthdata.nasa.gov/wms/epsg3857/best/wms.cgi` con CRS EPSG:3857.
- Escenas en `scenes/<proyecto>/<parte>.js`. Construir: `bash mk.sh scenes/cuba/c1.js` → `c1.html`.
- Revisar cuadros: `node chk.js c1.html 1.0 5.0 …` y `python3 sheet.py out/hoja.jpg 1.0 5.0 …`.
- Renderizar sin audio: `bash job.sh c1.html 27 C1_silent` → `out/C1_silent.mp4`.
- `lib/ships.js` también tiene `destroyerTop` (destructor tipo Arleigh Burke desde arriba, con bandera) y `planeTop` (avión de pasajeros desde arriba).
- Voz sincronizada: `sync/<proyecto>.json` guarda por parte `dur` (fin de la última palabra + 0.15 s), `map` = pares [tiempo_voz, tiempo_visual] anclados a palabras clave, y `trace` = ventanas visuales donde se dibujan líneas. `bash mkv.sh scenes/cuba/c1.js sync/cuba.json` → `c1v.html`; renderizar con `job.sh c1v.html <dur> C1_voz`.
- Pasitos: `python3 sfx.py sync/cuba.json c1,c2,c3 out/sfx.wav` (genera el tick suave solo en las ventanas `trace`).
- Montaje completo en un paso: `bash mix.sh sync/cuba.json c1,c2,c3 voces/cuba NOMBRE` (renderiza con voz, pasitos y mezcla). Las voces (`v1.mp3`…) y tiempos de palabras (`w1.json`…) se guardan en `voces/<proyecto>/` para no volver a gastar créditos.
- Pendiente de reconstruir (se perdieron el 17-dic-2026): portaaviones/submarinos, misiles verticales realistas, lanzadores, MiG-31K, radar Patriot.
- 3D (three.js): escenas en `scenes3d/*.html` (shahed3d, sting3d, hadid3d, fpv3d): dron que se desarma con etiquetas, resalta una pieza y sale volando. Construir con `sed 's#\.\./#./#g' scenes3d/X.html > X.html`. Vista de tres cuartos y mucho detalle (al usuario le gustaron más así).
- `clip3d('shahed3d.html',t0,t1,e=>e*vel)` mete un clip 3D dentro de una escena 2D (se ve entre t0 y t1).
- `gulfBorders(t,t0,o)` + `gulfLabels(S,t,t0,o)`: bordes neón y nombres de los países del Golfo. SIEMPRE marcar bordes y nombres de países en los mapas para que se sepa dónde está cada cosa.
- `missileTop`, `hadidTop`, `stingTop` en `lib/drones.js`. Banderas nuevas en FL: ua, ir, sa, qa, ae, kw, jo.
- Imagen satelital real de bases (30 m, libre): GIBS WMS EPSG:4326, capa `HLS_S30_Nadir_BRDF_Adjusted_Reflectance` con TIME de un día despejado (probar fechas de sep–oct). Crédito: NASA HLS / Copernicus Sentinel-2.
- Cierre para YouTube (me gusta, suscríbete, campana, sin voz): `scenes/iran/fin.js`, se añade solo a la copia de YouTube.
- Mapa Medio Oriente grande: `assets/me2_day.jpg` / `me2_night.jpg` (lon 15..75, lat 0..50). Fordo real: `assets/fordo_hls.jpg` (HLS 2025-09-20).
- `flagFill(pais,codigo,opacidad)`: pinta la bandera sobre el país (al usuario le gustó). Banderas nuevas: il, irs (Irán del Sha, león y sol), eg, sy, iq, lb, ps. `routeS(S,[lonlat…])` ruta suave.
- `zapV` = borde relámpago: usarlo SOLO un momento (~1 s) cuando se nombra el país, no todo el video. Aliados/territorios: textura rayada (pattern) + borde + relámpago corto, sin puntos.
- `carrierTop` (portaaviones), `b2Top` (B-2), `jetTop(...,{mark:'il'|'none'})`, `fireballV`, `subPath`. Escenas de la serie Israel–Irán en `scenes/isir/a1..a5.js`, sync `sync/isir.json`, voces `voces/isir/`.

## Lo aprendido
- Videos que funcionaron fuerte: misiles intercontinentales (viral), escudos antimisiles, marinas más fuertes, misiles hipersónicos.
- Los que MÁS seguidores trajeron (dic-2026): China y la rebelión de los Bóxers (8 países invadieron China y China se levantó) = 175 seguidores; los 5 misiles = 136. Funcionan: historia de humillación → potencia actual, y comparar armas/poder militar.
- Canal: 732 suscriptores (19-dic-2026). Últimos 28 días: 493 mil vistas, +735 suscriptores, 73,6 % se quedan viendo, 96,8 % de las vistas vienen del feed de Shorts (búsqueda 1,9 %), 98 % de los espectadores son nuevos (casi nadie vuelve).
- Éxitos: los 5 misiles (127 mil), los Bóxers (117 mil), China–Pakistán (50 mil), los 5 escudos (40 mil), Alaska (29 mil), la URSS (25 mil). Ganan los temas China/Rusia/EE. UU. + armas + "¿Por qué…?". Bajos: historia local o de nicho (Paraguay, Palomares, África, México: 1–3 mil). (Dato de Claude, no regla: algunos títulos "¿Sabías que…?" se quedaron en 1–3 mil.)
- Los ganchos con un número fuerte funcionan. Conectar con noticias recientes.
- El usuario pidió priorizar los mapas en todas las escenas.
- Edificios de caricatura en vista lateral: se ven mal; se reemplazaron por escena sobre el mapa con radar y círculos de alcance.
- Subir con constancia (3–4 por semana) es mejor que un video diario apurado.
- Dic-2026: al usuario le gustan videos largos tipo historia (2–3 min, 5 partes): amistad → ruptura → bandos → guerras → hoy. Meter el porqué religioso/histórico. Gancho con algo que la gente NO sabe (ej. Irán e Israel eran aliados), no la noticia conocida.
- Fotos reales de personajes: solo libres (Commons PD / CC BY); Commons suele dar 429, pedir al usuario que las busque y mande el enlace.
- Dic-2026 Normandía (serie `scenes/normandia/n1..`): estilo mapa Google Earth (satélite NASA natural, bordes y nombres blancos con sombra) + mapa de frente. Al usuario le gusta la cámara ALEJADA para entender en qué parte del planeta estamos (empezar desde Europa entera y bajar). Mapas: `weu_day.jpg` (lon -12..16, lat 60..40), `chan_day.jpg` (lon -6..4.5, lat 53.6..47.3), `normw_day.jpg` (lon -3.6..1.6, lat 51..47.5). Aviones 2.ª GM: `propPlaneTop` (bomber/fighter, franjas Día D), `rocketV`. Barcos que LLEGAN desde mar abierto, no parados.
- Revisar SIEMPRE el mp4 renderizado completo (ffmpeg fps=1 + tile) antes de mandarlo, no solo cuadros sueltos con chk.js.
- Dic-2026: el usuario quiere pasar a VIDEOS LARGOS (16:9, 8–12 min) y meter VIDEO REAL. Fuentes libres: DVIDS / MDA / NASA (EE. UU., dominio público; revisar el aviso de cada clip; dvidshub.net pide verificación anti-bot desde aquí → el usuario descarga y manda los clips), kremlin.ru (CC BY 4.0, citar "kremlin.ru"; discurso del 1-mar-2018 con animaciones de Sarmat/Avangard/Poseidón), Ministerio de Defensa de Japón (términos del Gobierno de Japón, compatibles CC BY 4.0, citar), Reino Unido MOD (solo clips marcados OGL y sin personas identificables), Sentinel-2/HLS para los silos de China. Evitar (recomendación de Claude, NO regla del usuario; el usuario decide en cada caso): KCNA/KCTV (Corea del Norte), CCTV (China), canal Zvezda: sin licencia libre, riesgo bajo de reclamo. mil.ru (Ministerio de Defensa ruso) dice CC BY 4.0 según Commons (citar "mil.ru"): usar sus clips propios, verificar cada uno; Commons tiene copias.
- Primer largo propuesto: "Treinta minutos: los misiles más poderosos del mundo" (reloj de 30:00 como hilo, capítulos por país). Prueba de referencia del usuario: misil que sale del tubo con carga de pólvora (lanzamiento en frío), casco transparente con 3 motores y toberas, ojiva (grabaciones del 18-dic). Hay que reconstruirla en 3D.
- Dic-2026 VIDEO LARGO 16:9, serie `scenes/rusia/`: mapas `m1..m7.js` (construir `bash mk16.sh scenes/rusia/m*.js`, usa `lib/core16.js` 1920x1080 + `scenes/rusia/comun.js`; render `bash job16.sh m1.html 10 RU_m1`). Mapas: `assets/world_day.jpg` (mundo lon -180..180, lat 82..-20) y `assets/rw_day.jpg` (Rusia oeste/Europa este lon 8..62, lat 76..47), ambos BlueMarble del mismo color. Rótulos PNG transparentes `node scenes/rusia/ovl.js` (fuentes en base64). Montaje mapas + clips reales + 3D: `python3 scenes/rusia/montaje.py NOMBRE` (lista de tomas SH, tercios inferiores que entran deslizando, crédito mil.ru, destellos blancos, clips 480p en marco sobre fondo difuminado).
- Clips reales guardados en `studio/real/` (ver `real/LEEME.md`): Yars, Sarmat (7 cámaras), Iskander, Bulava, submarino. El usuario los baja de Commons (mil.ru, CC BY 4.0).
- Dic-2026 video largo de misiles: `python3 scenes/voz_largo.py intro|rusia|eeuu|china|corea|cierre` re-cronometra cada toma al ritmo de la voz (PLAN = toma + palabra ancla; frases extra con INS; mapas 0.75x–2x; voz continua SIN silencios; audio SIEMPRE estéreo 48 kHz o el video unido se queda mudo). Voces en `voces/misiles/`, narración en `narracion/misiles_largo.txt`. Intro/cierre: `scenes/cierre/` (i1 reloj 30 min, i2 ojivas del mundo, f1 misiles por tamaño, f2 arcos "nadie se atreve a disparar primero"). Ficha de misil: `lib/ficha.js`.
- Al usuario NO le gustan: silencios mientras se ve una animación, cortes largos entre capítulos, recortar demasiado las animaciones 3D/reales (dejar que se vean, con voz que las explique). Nada de "CAPÍTULO N" en pantalla.
- Dic-2026 Shorts verticales sacados del video largo (`scenes/short_misiles/`): construir con `bash mk9.sh` (core.js vertical + ficha/states), rótulos PNG transparentes con `node ovshot.js ov.html out/ovs N`, voz nueva corta con `python3 voz_x.py voces/misiles/x_NOMBRE "texto"`, y reutilizar trozos de voz ya grabados (sin gastar créditos). Mejor Short para jalar al video largo: uno de UN arma con imágenes reales potentes (Sarmat) que deja la historia abierta y termina con la portada del video completo; no un resumen de todo el video.
- Dic-2026 serie China y Japón (`scenes/chjp/`, vertical con `bash mk9.sh`): `baseAsia(z)` (satélite asia_day + países en colores claros), `ironTop` (buque de acero de 1895 con bandera), `glyph` (insignia con carácter chino, fuente WenQuanYi), `FL.qing` y `FL.cn`. Narración en `narracion/china_japon.txt`. Temas ya hechos (no repetir): opio/Hong Kong y Kaliningrado (probablemente en la carpeta perdida). Temas pendientes pedidos por el usuario: cómo Corea del Norte se salta las sanciones; por qué nadie ha podido conquistar Rusia (Napoleón, Hitler, invierno, distancias).
- Dic-2026 serie Rusia invencible (`scenes/rinv/`, vertical `bash mk9.sh`): `baseEu(z,fo,east)` (mapas `eurasia_day.jpg` lon -12..125 lat 78..20 y `ruse_day.jpg` lon 95..180, BlueMarble NG estilo Crimea, bordes difuminados), `armyBand` (franja de ejército tipo Minard que adelgaza), `tankTop` (con barro/escarcha), `unitV` (ficha con bandera), `snowV`, `rainV`, `landTint` (nieve/barro sobre la tierra), `thermoV`, `riderV` (jinete mongol), `FL.rui` (Imperio ruso), `FL.nato`. Cierre con pregunta a la audiencia (`r4.js`, "¿algún país se atrevería hoy?") pedido por el usuario: buena idea para comentarios.
- Dic-2026 el usuario pidió aprender el estilo "explicativo y dinámico" de un Short de referencia (@VeritasX, Sarmat): ver `studio/ESTILO_DINAMICO.md`. Lo clave: una frase = una toma nueva de 2–3 s, cámara siempre en movimiento, el PORQUÉ (radares miran al norte → llega por el sur), comparación de escala (Fat Man frente a 750 kt), el otro lado (cómo se defiende EE. UU.) y final en bucle que empalma con el inicio. Prueba: `scenes/estilo/prueba.js` (darkMap, radarV, pinLead, blastV, cutFx).
- Dic-2026 Short "Corea del Norte → EE. UU." (estilo dinámico 3D, vertical, ~80 s): `studio/scenes3d/corea60_parts.js` (piezas) + `corea60_shots.js` (tomas, textos, etiquetas) → `python3 scenes3d/mk_corea60.py` arma `corea60.html` (usa la base de `sarmat30.html`). Piezas REUTILIZABLES en `corea60_parts.js`: `mkHwasong` (misil negro con ojivas `WH` que se ven al volver transparente la punta), `mkTEL` (lanzador de 11 ejes con camuflaje, cabina, llantas, erector con pistón: `erect(ángulo)`), `EL` (bosque, el misil se levanta), `PD` (desfile nocturno con ~3.600 soldados de figura humana instanciada: gorra, cinturón, fusil), `ST` (estudio con título 3D), `GK` (globo con anillo de alcance y ruta polar), `NM` (mapa Norteamérica día / oscuro con bordes cian, radares 3D `mkRadar` con antena que gira, muchos misiles), `BL` (explosión con burbuja de Hiroshima), `DCS` (Washington real HLS `assets/dc_hls.jpg` con anillos de daño), `IC` (interceptor), `SA` (satélite infrarrojo), `KV` (vehículo de impacto y choque), `MV` (la cofia se abre y las ojivas se separan), `mkPlume`, `PT` (humo). Voz: `voces/corea/`, sincronización `sync/corea.json`, montaje `python3 scenes3d/mix_corea60.py NOMBRE` (re-cronometra los cuadros ya renderizados a la voz, mezcla pasitos; rellena con `apad` porque el mp3 de ElevenLabs puede durar menos que sus marcas de tiempo). Si se insertan tomas, se pueden reaprovechar los cuadros de `out/fr_COREA` renombrándolos (desplazar el número de cuadro) y renderizar solo lo nuevo.
- Al usuario NO le gustan figuras tipo Lego (persona del estudio, soldados de bloques): o figura humana detallada o nada.
- Final en bucle (como el Short de referencia) confunde al usuario: prefiere final cerrado con pregunta a la audiencia.
- Dic-2026: el Short puente hacia el video largo de misiles funcionó (330 vistas y ~10 h de reproducción en un día, ~3,5 min de promedio en el largo). Enlazar los Shorts de armas al video largo con "Video relacionado" + línea "▶ Video completo…" en la descripción.
- Dic-2026: el usuario pide MÁS CREATIVIDAD en los mapas (ver `studio/ESTILO_DINAMICO.md`, sección "Mapas más creativos"): abanicos de radar que barren, pulsos en bases, trayectorias de luz, arcos punteados, mapa nocturno inclinado, dato grande arriba. Él puede generar tomas realistas con IA de video (Veo/Kling) y mandarlas para combinarlas con mis mapas y montaje.
- Dic-2026 mapas de `NM` (corea60) mejorados y aprobados ("mucho mejor"): mapa nocturno con luces NASA Black Marble (`assets/nam2_night.jpg`, misma zona que `nam2_day.jpg`), `showFan` (abanico de radar naranja que barre), `beam` (trayectoria de luz con halo), `pulse` (anillos que laten), `topL` (dato grande amarillo arriba) en `corea60_shots.js`. Reutilizar en todos los mapas 3D.
- Dic-2026 video LARGO CRINK (16:9, `scenes/crink/`, 3D en `scenes3d/crink_*`): montaje con voz `python3 scenes/crink/montaje3.py NOMBRE` (PLAN = toma anclada a la palabra de la voz; disuelve 0.4 s, sin flashes ni zooms bruscos; 3D al 1.4x más lento con TS=1.4 en `mk_crink.py`). Tras `mk_crink.py` hay que copiar SIEMPRE `sed 's#\.\./#./#g' scenes3d/crink_X.html > crink_X.html` antes de renderizar (si no, se renderiza la versión vieja). Renderizar con `rendv16s.js` (salta cuadros hechos) en 2 procesos como mucho (con 8 se cae Chromium y salen cuadros negros), procesos largos con `nohup setsid`. Revisar `chk16.js` (vista 1920x1080).
- Al usuario NO le gustan: créditos en pantalla (van en la descripción), textos/sellos girados (todo derecho y centrado), música de fondo (la probó y prefirió sin música), mapas que no corresponden a lo que dice la voz (Alaska para hablar de Irán), punteros o miniaturas metidos en los clips que graba de la pantalla (revisarlos).
- Sí le gustan: soldados 3D que salen del mapa (`ARMY` en `crink_c3_shots.js`), drones Shahed 3D con explosiones (`DRN` en `crink_c2b_shots.js`), radares 3D en las bases con misiles 3D que caen y explotan (`RDM` en `crink_c5_shots.js`), escenas 3D horizontales del Hwasong/ojivas/radares (`scenes3d/crink3d_shots.js` + `mk_crink3d.py`, reutiliza `corea60_parts.js`), tarjeta de suscripción a media narración (`sub_cta` + voz `v_sus`), fotos de kremlin.ru (CC BY 4.0) con zoom lento.
- Facebook: los videos largos horizontales se suben como video, no como reel. YouTube: pantalla final solo en los últimos ~10 s, tarjeta al video largo de misiles.
- Facebook (26-dic-2026, últimos 30 días): 3,1 mill. de visualizaciones, 1,4 mill. de espectadores, +9.719 seguidores, 131 mil interacciones, $0 de ingresos. 1,8 mill. reproducciones de 3 s y 690 mil de 1 minuto (~38 % llega al minuto). Facebook dice: mejor formato Reels y mejor duración > 60 s (+395 %). Lo más visto: «¿Por qué Rusia no suelta Crimea?» (327 mil) y «Los 5 misiles más poderosos» (302 mil). Picos ~13 y ~20 dic. Punto débil: casi no hay comentarios (0/10 esa semana) → terminar con pregunta concreta y fijar un comentario. Reels de 75–90 s en 1080x1920 (subir en HD).
- Dic-2026 Short Karl Bushby (`scenes3d/kb1..3_shots.js`, vertical, 3 tramos de un video continuo ~115 s, voz `voces/kb/`, montaje `python3 scenes3d/mix_kb.py KB_voz` con segmentos reordenables anclados a la voz): al usuario le gustó alternar escenas de DÍA (satélite natural con océano azul: `window.CURD`/`DAYS` en el shots) y de NOCHE, la FOTO de la persona en círculo con punta tipo alfiler que SIGUE la ruta (`facePin`, fotos que él manda, cara clara y reconocible; no fotos pequeñas o con gafas), foto del lugar en círculo grande con rótulo (selva del Darién) y textos en blanco (no tanto amarillo). Renderizar de nuevo solo los cuadros de las tomas cambiadas (`node rendv.js X.html out/fr_X a b`).
- Dic-2026 ESTILO "PANTALLA DE INTELIGENCIA" aprobado por el usuario (de un video de referencia sobre Wagner/Molkino): `studio/scenes/hud/prueba.html` (vertical, canvas 2D + SVG; render `node rendv.js scenes/hud/prueba.html out/fr_HUD a b`). Elementos: marco HUD con esquinas, coordenadas "SAT-7 // lat lon // ZOOM", "● REC" con contador, columnas de números que corren, línea de escaneo; satélite frío desaturado (`assets/hud_eu.jpg`) con viñeta morada; país relleno MAGENTA con cuadrícula que entra barriendo (geometría `scenes/hud/geo.js` → `geo_data.js`, Crimea fuera del relleno de Rusia); nombres que se DESCIFRAN (`scramble`); mira que se cierra sobre la ciudad; ventana satelital de cerca con marco y nombre en rojo (HLS, `assets/hud_krasnodar.jpg`) y la zona clave latiendo en rojo. Sonido: el digital `sfx_linea` en barridos/descifrados. Usarlo en videos de bases militares, ciudades o espionaje.
