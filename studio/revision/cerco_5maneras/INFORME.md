# Revisión final: «5 maneras de romper el cerco», con voz (7:57,7) · 31-dic-2026

Miradas las 10 hojas y ampliados 12 cuadros. Los segundos de la voz se calcularon con sus tiempos de palabras (`voces/cerco/t*.json`). «Chaina» es a propósito y no se cuenta como error. **Límites:** un cuadro cada 3 s no enseña la fluidez ni la vibración; no oí el audio, solo leí sus medidas; las noticias se vieron en extractos del buscador, no en las páginas abiertas.

**Veredicto:** es la mejor versión. Las fotos reales quitan casi todo el aspecto de juguete y los rótulos coinciden con la voz. **Antes de publicar, arreglaría los cinco primeros puntos; ninguno exige regrabar la voz.**

## Arreglar antes de publicar
| Segundo | Qué falla | Gravedad | Arreglo |
|---|---|---|---|
| 6:12 | **Pantalla azul vacía** cuando la voz ya dice «Una la frena la cerca» (6:12,2) y termina «cuatro maneras de romper la jaula». El primer cuadro no se ve en esa muestra | Alta | Enseñar los cuatro cuadros apagados desde 6:10 e iluminarlos uno a uno |
| 0:12 | **Pantalla casi blanca** al empezar Hiroshima. En el código es un destello de 0,4 s; hay otro de 0,9 s a 5:31. Al usuario no le gustan los destellos | Alta | Quitar los dos `flash()` y entrar con fundido corto |
| 0:45 | Las flechas rojas apuntan **a los barrotes, no a los huecos**, justo con «por ahí tiene que pasar todo». El nombre de la derecha sale cortado («BA…», Bashi) | Media | Bajar las flechas hasta el hueco y meter el nombre en cuadro |
| 5:00–5:03 | **Irán, el país más grande de la toma, no tiene nombre;** antes sí lo tenía | Media | Volver a ponerlo, dentro del encuadre |
| 0:09 | «CARROS» y «COMPUTADORAS» se tocan y se leen como una palabra | Media | Separarlas o bajar el tamaño de la tercera |

## Rótulos frente a la voz
- **Coinciden:** «Avión japonés», «Casi toda su flota de desembarco», «De cada 10 aviones perdidos», «26 partidas», «En esta ganó China», «Lo sospecha», «14.000 millones, sin firmar» y «Mayo de 2026».
- **3:12 · «CUATRO COSAS A LA VEZ» dice más que la voz** («y **casi** todas a la vez»). Poner «CUATRO COSAS, CASI A LA VEZ».
- **1:57 · «EMPIEZAN LOS APAGONES» con toda la ciudad ya a oscuras.** Dejar barrios encendidos.
- **5:54 · «¿Cuándo DAN más ganas de usarla?»;** la voz dice «daban».
- **7:51 · Los botones «VOY / ME QUEDO» no se ven aún en esa muestra** y la voz los nombra entonces; sí están a 7:54. Adelantarlos.
- **3:30 · El contador va por 6 días** y en la muestra siguiente ya es otro mapa. Comprobar que «12 DÍAS» se quede al menos 1 s.

## Nombres, banderas y fotos
- **1941 (4:09–4:15):** corregido; ya no se ven las dos Coreas. La bandera de EE. UU. es la actual de 50 estrellas (entonces eran 48): detalle menor.
- **6:09:** el papel del juramento queda cortado por la izquierda («CHINA, 1964» y «EN USAR» rozan el borde).
- **2:46 · La foto es de un destructor de EE. UU.** y la voz habla de un capitán chino. Ya consta como ilustrativa en `FOTOS_CREDITOS.md`; esa nota tiene que ir en la descripción.
- **3:27 · La foto es un F-22** y la voz dice «el avión más caro del mundo». Alguien puede corregirlo (el B-2 cuesta más). Bastaría «UN AVIÓN CARÍSIMO… UN ADORNO» en el rótulo.
- **5:33–5:39 · Las pruebas de Bikini (1946) no eran bombas «pequeñas» de menos de 10 kilotones.** Aclararlo en la descripción como imagen de archivo.
- **Sin nombre todavía:** Taiwán a 0:45 y 7:24; Coreas, México e Indonesia a 2:09.

## Datos que han cambiado estos días
| Tema | Novedad | ¿Afecta a la voz? |
|---|---|---|
| Pentágono y armas nucleares pequeñas | El informe **2026** salió el 30-dic: China trabaja en ojivas de menos de 10 kilotones ([Defense Post](https://thedefensepost.com/2026/12/30/china-nuclear-warhead-stockpile/), [Japan Times](https://www.japantimes.co.jp/news/2026/12/30/asia-pacific/pentagon-china-military-power-2026/)) | No: la refuerza. Cambiar la fuente de 2025 en la hoja de datos |
| Armas para Taiwán | Trump firmó una ley que **acelera** estas ventas, pero no aprueba el paquete de 14.000 millones, que sigue pendiente ([Focus Taiwan, 31-dic](https://focustaiwan.tw/politics/202612310005), [Defense Post](https://thedefensepost.com/2026/12/31/us-taiwan-arms-sales-law/)) | La frase sigue siendo cierta. Añadir la ley en la descripción y **mirarlo el mismo día de publicar** |
| Trump y Taiwán | El 27-dic escribió «China (¡Taiwán!)» y Taipéi lo rechazó ([Infobae/NYT](https://www.infobae.com/america/the-new-york-times/2026/12/28/taiwan-rechaza-la-afirmacion-de-trump-de-que-la-isla-es-parte-de-china/)) | No está en la voz. Sin gastar créditos: usarlo en el comentario fijado |
| EE. UU. y Taiwán | El mismo informe dice que China ensayó cómo mantener fuera a las fuerzas de EE. UU. ([CNBC, 31-dic](https://www.cnbc.com/2026/12/31/china-taiwan-military-us-pentagon-report.html)) | No. Buen dato para la descripción |

**Faltan en la hoja de datos,** con fuente y fecha: juramento de 1964, «casi todos los chips más avanzados», «la marina con más barcos» y «casi toda su energía».

## Títulos
No encontré propuestas guardadas en el repositorio; estas son mías, en orden de preferencia:
1. **China está encerrada: 5 maneras de romper el cerco de EE. UU.** (60 caracteres)
2. **¿Puede China romper el cerco de Estados Unidos? 5 maneras** (57)
3. **¿Iría EE. UU. a defender Taiwán? La duda que puede romper el cerco** (66)
4. **China contra el cerco de EE. UU.: la quinta manera no dispara** (61)

- La 1 repite la primera frase del video, así que cumple lo que promete, y usa «cerco», la palabra del Short «EE. UU. rodea a China… romper el cerco» (181 mil vistas).
- La 3 es la más actual, pero solo describe la última parte. Mejor como título de un Short.
- Portada: «CHINA ENCERRADA» con la reja. No repetir el título entero.
- Ninguna garantiza vistas. Si a las 48 horas el porcentaje de clics queda por debajo del 5 % del largo de misiles, probar la 2.

## Detalles menores
- **Quietos ~1,5 s** según las medidas: 2:25, 4:49 y 6:08. El último va pegado a la pantalla vacía.
- **Voz:** sin silencios largos (el mayor, 0,42 s) hasta los ~5 s finales, que son a propósito. Volumen −13,1 LUFS: correcto, un poco alto.
- **0:21:** línea blanca discontinua sobre la reja, junto a «¿YA EMPEZÓ?»; parece un fallo de dibujo.
- **1:09:** los micrófonos siguen siendo puntos diminutos sin rótulo.
- **5:06:** «RESERVAS: UNOS MESES» con la barra llena en la muestra.
- **0:24 y 2:51:** corte recto en el cielo del amanecer.
- **Aún con aspecto de maqueta:** camión (1:00), teléfono, carro y portátil (2:06), lanzador (3:39), hongo de Guam (5:27) y palacio (6:36). Ya no dominan el video; mejorarlos si hay tiempo.
- **`LEEME.md` y `voz.txt` están viejos:** describen la versión de 8:15 sin voz. Actualizarlos para la próxima revisión.

---

# Historial: primera revisión (versión 1, sin voz)

## Revisión: «5 maneras de romper el cerco» (largo de prueba sin voz, 8:10) · 31-dic-2026

Miradas las 11 hojas, `LEEME.md`, la narración prevista y la HOJA DE DATOS; algunos rótulos, también en el código. Los segundos de las hojas ya son los reales.

**Límites:** un cuadro cada 3 s no enseña la fluidez ni lo que dura menos. Los datos se contrastaron con **extractos del buscador** (consultados el 31-dic-2026), no con las páginas abiertas: la red de esta sesión las bloquea. Donde pone «sin confirmar aquí» me apoyo solo en la HOJA DE DATOS.

## Corregir antes de grabar la voz

1. **7:21–7:40 · La parte 5 se ha quedado vieja en cuatro días.** El 27-dic Trump escribió que casi todos los chips se hacen «en China (¡Taiwán!)»; Taipéi lo rechazó el 28 y Pekín lo aprovechó el 30 ([Infobae/NYT, 28-dic](https://www.infobae.com/america/the-new-york-times/2026/12/28/taiwan-rechaza-la-afirmacion-de-trump-de-que-la-isla-es-parte-de-china/), [Bloomberg, 30-dic](https://bloomberg.com/news/articles/2026-12-30/trump-and-taiwan-how-us-policy-is-shifting)). También cenó con Xi en Miami el 15-dic ([RFA, 18-dic](https://www.rfa.org/english/china/2026/12/18/china-trump-xi-taiwan-arms-sales/)).
   - Importa porque es la mejor prueba de la tesis («la jaula es una promesa») y mucha gente ya la conoce.
   - **Solución:** añadir una frase, a aprobar por el usuario: «Y en diciembre fue más lejos: escribió que Taiwán es China». Lo literal es «China (Taiwán!)»: mostrar la cita y no decir que cambió la política oficial; Bloomberg aclara que no lo ha hecho formalmente.
2. **5:03 · El rótulo dice algo falso: «CHINA PIERDE CASI TODA SU FLOTA».** La voz dice «casi toda su flota **de desembarco**». **Solución:** «PIERDE CASI TODA SU FLOTA DE DESEMBARCO».
3. **4:21 · «9 DE CADA 10 NI SIQUIERA DESPEGARON» se entiende como 9 de cada 10 aviones.** Son 9 de cada 10 **perdidos**. **Solución:** «9 DE CADA 10 AVIONES PERDIDOS, EN TIERRA».
4. **6:50–6:53 · Un punto rojo y 23 azules.** Con «EN UNA GANÓ CHINA» se afirma que solo ganó una vez. Hubo otra victoria china, el escenario extremo «Ragnarok» ([informe CSIS, copia](https://www.naval.com.br/blog/wp-content/uploads/2023/01/Wargaming-a-chinese-invasion-of-Taiwan.pdf); también lo dice nuestra hoja). La voz está bien. **Solución:** no colorear las otras 23, o rótulo «LA PARTIDA SIN ESTADOS UNIDOS».
5. **2:05–2:09 · «Después, ciudades a oscuras»: exagerado.** El gas es casi la mitad de la electricidad; en el estudio del bloqueo se agota en unos 10 días, pero carbón y petróleo duran de 7 a 20 semanas ([Taiwan News, sobre CSIS](https://www.taiwannews.com.tw/news/6169610)). **Solución:** «Después, empiezan los apagones», y apagar la ciudad por barrios, no entera.

## Imagen: comprobado, por importancia

6. **6:57–7:23 y 7:57–8:10 · El mapa del Pacífico ocupa 14 de las 30 muestras de la parte 5.** El primer bloque son 9 muestras seguidas (~26 s) con encuadre casi igual, justo cuando se explica la idea central. El mismo mapa ya salió en 2:21, 4:27–4:33 y 6:03–6:06.
   **Solución:** dejarlo solo para «Estados Unidos no fue». Para «está hecha de una promesa», un tratado con firmas o un apretón de manos que se suelta; para «con dudas», pasar directamente a la sala de Pekín.
7. **0:00 · El primer cuadro es casi todo cielo y mar.** China es una franja roja sin nombre y la voz dice «China está encerrada», pero la reja aún no se ve; sí está a 0:03. En el largo de misiles se fue el 9 % en 8 s. **Solución:** abrir con la reja ya cerrándose sobre China. *El usuario pidió no rehacer la parte 1; esto afecta solo al primer segundo de la entrada.*
8. **8:07–8:10 · El final se corta.** «VOY / ME QUEDO» sale en la última muestra y el video termina a los 2,6 s de empezar la última frase. No queda sitio para la pantalla final de YouTube y los botones parecen pulsables. **Solución:** mantenerlos ~8–10 s, con «ESCRÍBELO EN LOS COMENTARIOS» y hueco para el video recomendado; si no se quiere silencio, repartir ahí la última frase.
9. **4:36–4:42 · Pearl Harbor parece un ataque a una montaña.** El humo sale de una ladera verde y del puerto solo se ve un charco, sin barcos; el icono «los portaaviones no estaban» queda sobre ese humo. **Solución:** acercar la bahía, con barcos amarrados y el hueco vacío de los portaaviones.
10. **5:21–5:24 · Arabia Saudita, muy grande y en verde, sin nombre;** tampoco lo llevan Irak, Afganistán, Emiratos ni la India, que asoma a la derecha. En 3:24–3:33 faltan Laos, Camboya y Tailandia. El usuario pidió nombres en todos los países pintados. **Solución:** nombrarlos o dejar en gris los que no cuentan.
11. **4:33 · «ESTADOS UNI…» cortado** por el borde; a 4:27 también roza el borde «MÉXICO». **Solución:** mover el nombre hacia dentro.
12. **6:33–6:36 · En el resumen, el cuadro 3 no se reconoce:** cielo claro con unas nubecitas. **Solución:** usar los dos portaaviones ardiendo (4:15) o el despegue del misil (4:03).
13. **7:36–7:40 · Cajas «U.S. → TAIWAN» en inglés** y apiladas como si ya estuvieran listas para salir. El paquete está pendiente de notificarse al Congreso. **Solución:** «EE. UU. → TAIWÁN» y menos cajas.

## Datos
| Afirmación | Resultado |
|---|---|
| Unos 12 días sin cazas en Japón | Bien: [Washington Times](https://m.washingtontimes.com/news/2024/dec/12/u-air-force-runways-asia-highly-vulnerable-chinese/), 12-dic-2024. En Guam serían casi 2 días: no extenderlo a Guam |
| 24 partidas; Taiwán resiste en la mayoría | Bien: [CSIS](https://www.csis.org/analysis/first-battle-next-war-wargaming-chinese-invasion-taiwan), ene-2023 |
| 2 portaaviones, 90 % en tierra, 10 semanas, palacio | Sin confirmar aquí; la hoja dice que se leyó el informe |
| 26 partidas del bloqueo, ni barato ni seguro | Bien: [CSIS](https://www.csis.org/analysis/lights-out-wargaming-chinese-blockade-taiwan), 31-jul-2025 |
| 15 partidas; 3 acaban en destrucción mutua | Bien: [Taipei Times](https://www.taipeitimes.com/News/taiwan/archives/2024/12/22/2003828891), 22-dic-2024 |
| Más presión nuclear cuando China pierde | Bien: [CSIS–MIT](https://www.csis.org/analysis/confronting-armageddon), dic-2024 |
| China busca armas de menos de 10 kilotones | Bien, como «probablemente»: [FAS](https://fas.org/publication/the-pentagons-slimmed-down-2025-china-military-power-report/), dic-2025 |
| Gas para unos 11 días | Bien: [Storm Media](https://world.storm.mg/articles/1195515), 2026. Meta oficial: 14 días en 2027, **puede cambiar** |
| Gas, casi la mitad de la electricidad | Bien (~48 %, [Atlantic Council](https://www.atlanticcouncil.org/blogs/energysource/the-iran-war-tests-taiwans-energy-resilience/)); Al Jazeera da ~43 % |
| Xi preguntó y Trump no contestó; «solo una persona» | Bien: [CNBC](https://www.cnbc.com/2026/05/15/trump-china-xi-taiwan.html), 15-may-2026. Lo cuenta el propio Trump |
| 14.000 millones detenidos | Bien a fines de diciembre: [Asia Times](https://asiatimes.com/2026/12/has-trump-changed-us-policy-on-taiwan). **Mirar el mismo día de publicar** |
| Reservas de petróleo «para unos meses» | Bien: ~110–140 días de importaciones, [RAND](https://www.rand.org/content/dam/rand/pubs/research_reports/RRA5000/RRA5069-1/RAND_RRA5069-1.pdf), may-2026 |

No comprobé hoy 3.000 km a Guam, el juramento de 1964, Midway ni la red de micrófonos; no vi nada que los contradiga.

## Está bien
- Cumple lo que falló en el largo anterior: la pregunta grande se plantea en el primer segundo y se retoma al final. Las medidas no señalan negros ni imagen congelada.
- Cada parte tiene aspecto propio, y casi todas las tomas ilustran su frase.
- Lo más claro: el cerco a Taiwán (1:48–1:53), los once depósitos que se vacían (2:00–2:05), los cuatro objetivos que se ponen en verde (3:30–4:13) y las tres partidas destruidas (6:16–6:21).
- El «portaaviones» del desierto (3:13) es el dato más sorprendente: buena base para un Short.

## Opinión
- **Mapas mirados desde China** (0:24, 1:36, 3:09): Japón queda a la izquierda y Filipinas a la derecha. Es correcto, pero puede despistar; una flecha de norte o girar la cámara desde la vista normal ayudaría.
- **Aspecto de caricatura:** los árboles y el camión (1:03–1:06), los aviones en la pista (3:48–3:54) y los soldados de la playa (5:09) son lo menos realista. Al usuario no le gustan las figuras simples; enseñárselos antes de dar el visto bueno.
- **5:19–5:26:** el bloqueo frente a Irán se cuenta como hipótesis, pero EE. UU. ya bloquea hoy los puertos iraníes. Decirlo daría fuerza: «y ya lo está haciendo con Irán».
- Los tramos quietos de 2:10 y 2:15 no me parecen un problema.

---
## Respuesta de la sesión principal (31-dic-2026)
Corregido en el video: puntos 2, 3, 4, 6 (cadena de la promesa en lugar del mapa), 8 (final de 19 s en vez de 13,6 s), 9, 10 (salvo los países del borde izquierdo en 3:24), 11, 12 y 13 (cajas en español; la cantidad no se cambió). Punto 5: la frase pasa a «Después, empiezan los apagones»; la escena ya apaga por barrios.
Pendiente de que el usuario decida: 1 (frase sobre el mensaje de Trump del 27-dic, comprobado en Forbes y otros) y 7 (primer segundo de la entrada).
