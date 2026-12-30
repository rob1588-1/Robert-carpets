# Estilo "explicativo y dinámico" (análisis del video de referencia, 22-dic-2026)
Referencia: Short de @VeritasX sobre el Sarmat (~61 s, en inglés, la grabación llegó sin audio).

## Guion (cómo está armado)
1. **Gancho con un hecho real, fecha y lugar**: "En 2018, ante el Parlamento, se mostró una animación de ojivas pasando por el Polo Sur hacia Florida".
2. **Revelar el nombre** en un título enorme en 3D ("RS-28 SARMAT") y luego el apodo ("SATAN II", en rojo).
3. **Qué es**: misil pesado con una carga enorme.
4. **El PORQUÉ es peligroso**: los radares de EE. UU. miran al norte (Ártico) y el Sarmat llega por el sur, por el punto ciego.
5. **Comparación de escala**: Fat Man de 21 kt frente a 750 kt, "unas 36 veces más".
6. **El otro lado**: cómo se defiende EE. UU. (satélites infrarrojos → radares → interceptores en Alaska y California → vehículo que choca con la ojiva).
7. **Final en bucle**: la última frase empalma con la primera, y el video vuelve a empezar sin que se note, así que la gente lo ve dos veces.

## Imagen
- **Una frase = una toma nueva.** Cada toma dura de 2 a 3 s y unas 22 tomas caben en 60 s. Lo que se dice se VE literalmente en ese momento.
- **La cámara nunca está quieta**: se acerca despacio, se desliza o el objeto atraviesa el cuadro.
- **Escala humana**: una persona diminuta al lado del misil.
- **Rayos X**: el casco se abre o se vuelve transparente y se ven las ojivas dentro.
- **Mapas tipo sala de control**: satélite oscuro, costas con brillo cian, puntos naranjas que brillan, anillos de radar que laten y marcadores dorados con línea guía y nombre ("FORT GREELY, ALASKA").
- **Títulos 3D grandes** en metal o en rojo.
- **Comparaciones lado a lado** sobre un fondo oscuro: bola de fuego pequeña junto a una grande, con el número.
- Subtítulos palabra por palabra abajo, en letra condensada blanca.

## Lo que podemos copiar (ya probado: `scenes/estilo/prueba.js` → `out/PRUEBA_estilo.mp4`)
- `darkMap(k,z)`: mapa oscuro con costas cian (mapa nuevo `assets/nam_day.jpg`, América del Norte, lon -170..-50, lat 75..10).
- `radarV(x,y,R,t,e,dir)`: radar que late, con un abanico hacia donde mira.
- `pinLead(x,y,lx,ly,texto,e)`: marcador dorado con línea guía y rótulo.
- `blastV(x,y,R,e,etiqueta,sub)`: bola de fuego para comparar tamaños.
- `cutFx(t,tc)`: destello corto en cada corte.
- Tomas de unos 3 s con CUTS=[…] y cámara que se mueve en cada toma.

## Lo que choca con nuestras reglas (decidir con el usuario)
- **Subtítulos**: nuestra regla dice NO subtítulos, y ellos los usan todo el tiempo.
- **Globo terráqueo**: ellos lo usan para la trayectoria por el Polo Sur, y nuestra regla dice NO globo.
- **Imágenes generadas con IA**: sus tomas 3D parecen hechas con IA, y nuestra regla prohíbe el video de stock con IA. Lo nuestro: 3D propio en three.js (`scenes3d/`), mapas NASA y clips reales libres.

## Comparación toma por toma: referencia frente a mi prueba 3D (22-dic-2026)
Errores encontrados y lo que se corrigió en `scenes3d/ref3d.html` (render `out/PRUEBA3D_v3.mp4`):
1. **Misil tieso** (solo se movía la cámara) → ahora recorre el mundo, gira sobre sí mismo y vibra, y la cámara lo persigue.
2. **Cielo claro y plano** → la referencia tiene un cielo gris oscuro lleno de nubes con contraste, en capas delante y detrás. Corregido.
3. **Llama** → en la referencia el misil va en fase media, sin llama, con estelas blancas de aire a lo largo del casco. Corregido (`mkPlume` queda guardado para despegues).
4. **Encuadre** → teleobjetivo (fov 19) con el misil llenando el ancho de la pantalla.
5. **Cambio de título** → la referencia usa un efecto de falla de pantalla (glitch) entre "RS-28 SARMAT" y "SATAN II". Hecho.
6. **Explosión** → no son dos bolas: primero Fat Man dentro de una burbuja con su rótulo; luego la bola grande sube con tallo, anillo de condensación, polvo en el suelo, cuadrícula y el número grande en perspectiva.
7. **Color** → contraste alto, negros profundos: filtro de gradación en el lienzo.
8. **Subtítulos** → más pequeños y discretos, abajo.
9. **Desenfoque de movimiento** → 4 subcuadros por cuadro.

Todavía falta frente a la referencia: nubes volumétricas de verdad (las nuestras son sprites), casco con más detalle (paneles y ventanas), humo realista en los despegues, una toma de reentrada con plasma, y una toma de interceptor con separación de etapas.

## Mapas más creativos (referencia del usuario, dic-2026: Short "submarino bajo el hielo")
Al usuario le gustaron estos efectos de mapa; usarlos SIEMPRE que se pueda:
1. Abanicos de radar: cono naranja brillante (borde fuerte + relleno degradado) que BARRE de lado a lado como un faro; muestra qué zona vigila y cuál queda ciega.
2. Pulsos: anillos que se expanden en bucle sobre cada base o blanco (no círculos quietos).
3. Trayectorias como rayos de luz que se dibujan, con destello y ondas al llegar.
4. Arcos punteados animados entre bases que se van dibujando.
5. Mapa nocturno con luces de ciudades, hielo ártico iluminado, cámara inclinada en perspectiva (no vista plana).
6. Un dato grande arriba que dura toda la toma ("≈8.000 KM", "ALASKA · CALIFORNIA").

## Estructura de un largo que funciona (referencia que mandó el usuario, 30-dic-2026)
Video de Facebook de «La Verdad Es 2.0»: «¿Por qué este país es la mayor amenaza para los Estados Unidos?» (~11 min; 37.900 me gusta, 839 comentarios, 2.475 compartidos). El usuario grabó los primeros 4:55. Tomar la ESTRUCTURA, no copiar clips ni frases.
- 0:00–0:19 misterio: la pregunta está en el texto y en el título fijo («Es imposible derrotar a este país»); la voz NO pregunta: habla de «un país» y «un arma que nadie había fabricado» y no dice Corea del Norte hasta 0:17.
- 0:19–0:56 la prueba: fecha exacta, números, trayectoria del misil que sube con contador.
- 0:56–1:54 por qué le importa al rival: EE. UU. estaba protegido por dos océanos y ya no.
- 1:54–2:10 la promesa: «esta es solo una pequeña razón…», «en el video de hoy…». Llega cuando ya hay interés, no al principio.
- 2:10–3:17 explicación en tres puntos hablados (primero, segundo, tercero).
- 3:17–4:36 dilema: si usa armas nucleares lo destruyen; si no, pierde en semanas; entonces ¿qué hace?
- 4:36 «Otro problema…»: abre la razón siguiente. Una pregunta grande + razones encadenadas.
- Imagen: mapa satelital oscuro con países en color, bandera en círculo, flechas y arcos luminosos; mapa largo (hasta ~50 s) pero con la cámara siempre en movimiento; se alterna con clips de misiles, tanques y explosiones justo cuando se nombran. Rótulo de 2–4 palabras solo en el dato clave. Sin pausas largas.
- En Facebook va en vertical: título grande amarillo FIJO arriba todo el tiempo y el video horizontal debajo.
- NO imitar: rótulos en inglés, textos girados, clips de televisión y KCNA, datos falsos o exagerados («ningún otro país tiene misiles con ese alcance»; el Pacífico «al oriente» de EE. UU.).
