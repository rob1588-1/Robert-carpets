# Revisión: «El tablero contra China» (Short, 1:42,8) · 30-dic-2026

Miradas las 6 hojas, `voz.txt`, `medidas.txt` y parte del código. **Los segundos son los rótulos de la hoja; el cuadro real va unos 0,5 s después** (ver «Paquete»). Una hoja no enseña si el movimiento es fluido. Los hechos se contrastaron con extractos del buscador: la red de esta sesión no dejó abrir las páginas. Releerlas antes de corregir la voz.

## Comprobado, por importancia
1. **1:30–1:36 · Las flechas cuentan algo falso.** La voz y el rótulo dicen «China vive del petróleo que compra afuera» y salen flechas naranjas iguales desde Venezuela, Panamá, Cuba y Groenlandia hacia China. Panamá, Cuba y Groenlandia no están en el video como vendedores de petróleo (son puertos, espionaje y bases). Es la conclusión del video y resta confianza. **Solución:** naranja solo para Venezuela e Irán; otro color y un icono para puertos, antenas y bases.
2. **0:20–0:26 · La distancia no es la de «China».** La voz dice que China «está a casi 13 mil kilómetros de Washington». Los 12.600 km del rótulo y de la línea son desde **Taiwán** (cálculo: Taipéi 12.650; Pekín 11.150; Shanghái 11.990). **Solución barata:** rótulo «TAIWÁN, A 12.600 KM DE WASHINGTON». La voz solo se arregla regrabando la frase.
3. **1:37–1:39 · Taiwán sale entero en rojo,** el color usado para China en todo el video. Solo el círculo muestra su bandera, y a 1:39 desaparecen círculo y nombre. Se entiende que ya es de China, lo contrario de la frase. **Solución:** azul o borde claro, y mantener el nombre. Además, «ESTRECHO DE TAIWÁN» pisa la isla y los barcos chinos parecen estar sobre la costa.
4. **0:06–0:09 · Cuatro segundos casi iguales** justo tras el ataque: mapamundi con el rótulo «NO ES UN ATAQUE SUELTO» y solo Cuba marcada. Las otras piezas llegan entre 0:10 y 0:13. **Solución:** encender las cinco siluetas desde 0:06 y señalar cada una al nombrarla.
5. **0:36 · «MADURO CAPTURADO» no se llega a leer.** En la única muestra sale gigante y cortado («DURO CAPTURA») y en la siguiente ya no está. **Solución:** entrar a tamaño final y durar al menos 1,5 s.
6. **0:22–0:25 · «WASHINGTON» está escrito sobre el oeste de EE. UU.;** el punto está en la costa este, pegado al borde. A 0:26 el cartel «12.600 KM» se corta. **Solución:** abrir el encuadre y poner el nombre junto al punto.
7. **1:18–1:19 · «EL SALAO» no aparece entero en ninguna muestra** (se ve «EL SY1&T»). **Solución:** descifrarlo antes o quitarlo.
8. **0:06–0:13, 0:20–0:30, 0:37–0:40 y 1:29–1:36 · Tercio inferior casi vacío:** el mapamundi ocupa media pantalla y sus nombres quedan pequeños para un teléfono y para adultos mayores. **Solución:** acercar el mapa y agrandar nombres.

## Datos que conviene matizar
- **«China tiene bases de espionaje» en Cuba (1:15):** el Gobierno de EE. UU. lo afirma; [CSIS](https://www.csis.org/analysis/new-activity-possible-chinese-intelligence-facilities-cuba) reconoce que no hay prueba pública clara, y Cuba y China lo niegan ([Infobae](https://infobae.com/cuba/2026/12/28/el-mapa-de-los-centros-de-inteligencia-en-cuba-que-podrian-servir-al-espionaje-chino-contra-estados-unidos)). Poner «según EE. UU.» en pantalla o en la descripción.
- **Los F-35 sobre La Habana (0:04 y 1:22):** un funcionario dijo a [NBC](https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710) que dispararon desde fuera del espacio aéreo cubano; otras versiones difieren. Una nota en la descripción basta.
- **«Dos bases nuevas» (1:10):** el [acuerdo](https://www.belfercenter.org/2026-us-greenland-defense-agreement-explained) autoriza Narsarsuaq y Mestersvig, con detalles por acordar. «NUEVA» suena a construida; mejor «AUTORIZADA».
- **«No hemos terminado» (1:25):** cita real, pero también se publicó con condición («si no… no hemos terminado», [NPR/WUSF](https://wusf.org/politics-issues/2026-12-28/trump-says-were-not-finished-after-u-s-strikes-cuba)).

Sin contradicción en los extractos: 28-dic, 4 F-35, primer ataque directo desde 1961, acuerdo de septiembre y ventas iraníes por mar casi en cero ([Al Jazeera](https://www.aljazeera.com/news/2026/12/25/how-is-iran-exporting-oil-despite-the-us-naval-blockade)). No revisé las cifras de Venezuela ni de población.

## Está bien
- Empieza con el ataque ya en marcha y en ~10 s dice quién es el rival.
- Las medidas no dan negros ni imagen congelada; el único silencio son 0,7 s al final. Volumen parejo.
- Panamá (0:43–0:50), Ormuz de noche (0:58–1:03) y La Habana en 3D (1:22–1:28) corresponden a la voz.
- Cierra con una pregunta concreta.

## Opinión
- Cinco piezas en 100 s dan unos 10 s por país: denso para quien no sigue las noticias. La Habana en 3D es lo más potente y sale tarde; probar 1–2 s de ella al principio.
- Lleva 935 vistas y es el más nuevo: es pronto para juzgarlo.

## Paquete
`paquete_revision.py` toma el cuadro del centro de cada intervalo: el rótulo va 0,5 s adelantado con un cuadro por segundo y 1,5 s con uno cada 3 s (comprobado con un video de prueba). Conviene sumar medio intervalo al rótulo.
