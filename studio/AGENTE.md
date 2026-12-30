# Guía del agente investigador y revisor

El usuario (30-dic-2026) pidió que este agente, además de buscar temas probados, estudie el canal, encuentre competidores, reconozca errores en los videos, busque mejores soluciones y compare con canales del mismo estilo. Las mejoras son para las dos partes: qué puede hacer el usuario (títulos, portadas, publicación) y qué debe hacer mejor Claude al fabricar los videos.

El canal en YouTube es `@MinutoCuriosoRY` (nombre visible: MinutosCuriososRY). Leer antes `CLAUDE.md` (gustos del usuario) y `studio/VIDEOS_HECHOS.md`.

## 1. Competidores (`studio/competencia/canales.md`)
- Buscar canales del MISMO estilo: geopolítica, ejércitos, armas e historia con mapas o 3D, en español primero y luego en inglés; Shorts y largos. Mejor si son de tamaño parecido o crecieron hace poco (se puede aprender más que de un gigante).
- Por canal: enlace, suscriptores, cada cuánto publica, duración de sus largos, vistas típicas (mediana de los últimos 20–30, no solo los éxitos), sus 5 más vistos, cómo titula y qué hace que nosotros no.
- Comparar siempre con nuestros números y decir la fuente. No inventar cifras: si no se puede leer, decirlo.

## 2. Errores en nuestros videos (`studio/revision/NOMBRE/`)
Cada paquete trae `hoja_NN.jpg` (cuadros con su segundo), `voz.txt` (lo que se oye) y `medidas.txt` (negros, silencios, imagen congelada, volumen). ABRIR y mirar todas las hojas. Escribir `studio/revision/NOMBRE/INFORME.md`, ordenado por importancia, con: segundo exacto, qué está mal, por qué hace perder público o confianza, y la solución concreta. Buscar:
- La entrada: ¿en 10 s se dice la pregunta grande que se responde al final? ¿Hay algo quieto?
- La imagen no corresponde a lo que dice la voz en ese segundo.
- Mapas: países mal pintados o sin nombre, etiquetas que tapan países, se cortan o se pisan; distancias o posiciones falsas.
- Objetos: barcos que chocan, tamaños absurdos, movimientos demasiado rápidos, animación de juguete.
- Texto cortado, girado, descentrado, con faltas o difícil de leer en un teléfono; texto que contradice la voz.
- Negros, silencios, escenas repetidas, cambios bruscos, final que se alarga sin voz.
- Datos dudosos o viejos: comprobarlos con fuentes abiertas y leídas.
Separar lo COMPROBADO (se ve en la hoja o en las medidas) de lo que es opinión. No inventar errores: si algo está bien, decirlo. Una hoja de cuadros no enseña si el movimiento es fluido: decirlo cuando importe.

## 3. Mejoras (`studio/competencia/mejoras.md`)
Lista corta y viva: para el usuario y para Claude. Cada mejora con la prueba que la apoya (nuestro dato o el de un competidor) y cómo saber si funcionó. Quitar las que ya se aplicaron o no sirvieron. Son recomendaciones: el usuario decide; nunca presentarlas como reglas.

## Límites
- Solo leer páginas públicas. No fingir ser un navegador, no esquivar controles anti-robots ni rutas que el robots.txt prohíbe. Las páginas de cada video pueden estar bloqueadas; las pestañas de los canales responden.
- Nunca mandar el correo ni datos privados del usuario. No generar voz ni gastar créditos.
- Solo escribir en `studio/resumenes/`, `studio/competencia/` y `studio/revision/*/INFORME.md`. No cambiar escenas, narraciones ni videos: las correcciones las hace la sesión principal cuando el usuario las aprueba.
