# Brief para ChatGPT: lo que falta en la web VINK + NUMA

> **Copia todo este texto en ChatGPT** junto con las imágenes de la carpeta `referencias/`.

---

Actúa como director de arte y productor de VINK Creative Studio (Los Cabos y Guadalajara). Voy a generar en **Higgsfield** las fotos y videos que faltan en nuestra web. Ayúdame a:
1. ajustar cada prompt (en inglés) a lo que veas en las referencias;
2. revisar cada resultado contra la lista de control;
3. decirme el nombre y el tamaño exactos con que debo guardar cada archivo.

## Universo visual

- **VINK (web negra):** negro profundo #0A0A0A, crema #F7F5F2 y vino #3F1521 **solo como acento** (en un objeto, una tela o la luz; nunca como filtro). Luz lateral dura, sombras largas, grano fino, mucho espacio vacío. Editorial y minimalista, nada que "se vea IA".
- **Productos del portafolio** (`referencias/productos/`): deben verse IGUAL, con la misma forma, letras y colores.
  - **VELA**: lata de soda azul y crema.
  - **Olma**: frasco de suero esmerilado con tapa vino.
  - **The Sunday Club**: gorras crema/verde, amarilla y azul rey.
  - **RUIDO**: bolsa vino con letras crema gigantes.
  - **ZUNVO**: sobre de gel energético blanco con tapa morada.
- **NUMA Real Estate (web blanca):** el estilo de nuestra página **NUMA Private Residences** (`referencias/numa-estilo/`). Residencias contemporáneas de travertino y piedra clara, techos de madera cálida, ventanales de piso a techo, albercas infinitas, palmeras y agaves, el Pacífico de Los Cabos y Punta Mita. **Luz de día brillante y cielo azul limpio**, fotografía de arquitectura nítida, sin gente.

## Reglas para todo

- Proporción **exacta** y tamaño al menos el mínimo. Si sale más chico, usar Upscale ×2. Nunca estirar.
- Sin texto inventado, logos raros, marcas de agua ni subtítulos.
- Productos de referencia sin cambiar ni una letra.
- Videos: MP4, 24/30 fps, sin audio, de 6 a 12 s, en bucle.
- Primero la **foto fija**. Cuando está aprobada, se **anima** (imagen → video).

---

## PRIORIDAD 1: lo que se ve vacío hoy

### 1 · Video del inicio de VINK
- `hero/hero-vink-16x9.mp4`: 1920×1080 (ideal 2560×1440).
- `hero/hero-vink-9x16.mp4`: 1080×1920.
- Un póster JPG de cada uno, con el primer cuadro: `hero-vink-16x9-poster.jpg` y `hero-vink-9x16-poster.jpg`.
- Montaje de 4 o 5 planos de unos 2 s, uno por producto, todos en el mismo set negro: Olma → VELA con hielo → gorra girando → RUIDO con papas cayendo → ZUNVO.
- La web le pone un tinte vino encima y el texto "VINK STUDIO" va al centro, así que el producto debe ir **abajo o a un lado**, con aire en el centro.
```
Use @image1 as the exact product reference (keep shape, label, typography and colors identical). Cinematic slow-motion product shot in a pitch-black studio: the product rotates slowly on a dark stone pedestal under a single hard side light, long shadow, subtle deep wine-red (#3F1521) rim light, floating dust in the light beam, 35mm film grain, deep blacks, shallow depth of field, minimal and editorial, no text, product placed low in the frame with empty space in the center.
```

### 2 · Antes / después con ZUNVO
Las dos fotos van en 4:5, a 1600×2000, con **el sobre en el mismo lugar y del mismo tamaño**.
- **ANTES** · `creative/creative-before-4x5.jpg`
```
Casual smartphone photo of the energy gel pouch (@image1, keep it identical) lying on a plain office desk next to a keyboard and a coffee mug, flat overhead fluorescent light, slightly off-center, no styling, realistic amateur phone photo, 4:5, no text.
```
- **DESPUÉS** · `creative/creative-after-4x5.jpg`: usa el ANTES como referencia de encuadre.
```
Use @image1 (the BEFORE photo) for exact framing and @image2 for the exact pouch design. Same camera angle and pouch position, now a premium sports-nutrition campaign: deep purple and lilac set, splashes of berry juice frozen mid-air, fresh red berries, water droplets on the pouch, crisp studio key light, subtle wine-red rim light, photorealistic, 4:5, no added text.
```

### 3 · Aplicaciones de marca (Branding)
Las cuatro **verticales 3:4**, archivos de 1536×2048 (mínimo 1200×1600). Mockup editorial sobre piedra oscura con luz lateral.
- **Etiquetas (Olma)** · `branding/app-labels-3x4.jpg`
```
Editorial close-up of the serum bottle in @image1 showing its label: cream paper label with the wine-colored "olma" serif wordmark, frosted glass, wine cap, a few loose labels and a roll of labels beside it on dark stone, hard side light with long shadows, vertical 3:4, photorealistic.
```
- **Tarjetas (RUIDO)** · `branding/app-cards-3x4.jpg`
```
Editorial mockup of business cards for the chips brand in @image1: deep wine cards with giant cream "RUI DO" lettering, back side in cream with small contact layout, a few chips scattered, dark stone surface, hard side light, vertical 3:4, photorealistic.
```
- **Menú (FUSO)** · `branding/app-menus-3x4.jpg`. Colores: berenjena #36223D, mantequilla #F1D66A, lavanda #C5B2E2.
```
Editorial mockup of a restaurant menu for the pasta bar "FUSO": aubergine (#36223D) menu with bold condensed butter-yellow (#F1D66A) lettering and lavender accents, on a dark wood table next to a plate of rigatoni and a spritz, warm side light, vertical 3:4, photorealistic, minimal legible menu text.
```
- **Papelería (The Sunday Club)** · `branding/app-stationery-3x4.jpg`
```
Editorial stationery flat lay for the cap brand in @image1: letterhead, envelope, round stickers, hang tags and tissue paper in cream, forest green, butter yellow and royal blue, script logo, one cap partly in frame, dark stone, hard side light, vertical 3:4, photorealistic.
```

### 4 · NUMA: lo que falta
Usa 2 o 3 fotos de `referencias/numa-estilo/` como referencia de estilo en cada una.

Estilo común (al final de cada prompt): `contemporary Mexican Pacific architecture in the same style as the references (light travertine stone, warm wood, floor-to-ceiling glass, agaves and palms), bright natural daylight, clean blue sky, crisp architectural photography, luxury real estate magazine quality, photorealistic, no people, no text`

- **Terrenos** · `numa/numa-segment-land-4x5.jpg`: 4:5, 1600×2000.
```
Aerial drone photo of an empty oceanfront lot on a desert hillside in Los Cabos with discreet boundary stakes, a gravel access road, cacti and boulders, the Pacific and rocky coastline below, a finished villa in the same style visible on the neighboring lot, vertical 4:5,
```
- **Yates** · `numa/numa-segment-yachts-4x5.jpg`: 4:5, 1600×2000.
```
Sleek white luxury motor yacht anchored in turquoise water near the rock formations of Cabo San Lucas, a modern villa in the same style on the cliff behind, elevated angle, vertical 4:5,
```
- **Mercado Guadalajara** · `numa/numa-market-gdl-16x9.jpg`: 16:9, 2560×1440.
```
Contemporary residential street in an upscale Guadalajara neighborhood: two-story homes in light stone and warm wood with large windows, blooming purple jacaranda trees, manicured gardens, wide 16:9,
```

### 5 · Fotos de Pau y Dany (REALES, no IA)
- `founders/founders-together-4x5.jpg`: 1600×2000.
- `founders/founder-pau-4x5.jpg`: 1200×1500.
- `founders/founder-dany-4x5.jpg`: 1200×1500.

---

## PRIORIDAD 2: mejoras opcionales (hoy hay una foto en su lugar)

- **Hero NUMA en video** · `numa/numa-hero-16x9.mp4` y `numa/numa-hero-9x16.mp4`, más sus pósters. Anima la foto `numa-estilo/01-cabos-fachada.jpg`:
```
Use @image1 as the first frame. Very slow cinematic drone push-in towards the villa, gentle ripples on the infinity pool, palms swaying softly, keep architecture identical, bright daylight, seamless loop, no people, no text.
```
- **Video de Creative Studio** · `services/hero-creative-16x9.mp4`: 16:9. Anima `productos/olma-02.jpg` con una luz que recorre el frasco.
- **Video de Social & Content** · `services/hero-social-16x9.mp4`: 16:9. Cortes rápidos con VELA, la gorra azul y RUIDO, estilo UGC premium.
- **Producción en locación** · `creative/on-location-3x2.jpg`: 3:2, 2400×1600. Cámara de cine filmando un platillo en un restaurante cálido, sin caras.
- **Toma con dron** · `creative/drone-16x9.mp4`: 16:9. Vuelo suave sobre la costa de Los Cabos.

---

## Lista de control antes de guardar

- [ ] Proporción exacta y tamaño al menos el mínimo.
- [ ] Productos idénticos a la referencia.
- [ ] NUMA con el mismo estilo de casas y luz que `numa-estilo/`.
- [ ] Sin texto inventado, sin dedos de más, sin objetos derretidos.
- [ ] Antes y después con el mismo encuadre.
- [ ] Guardado con el **nombre exacto** en su carpeta de `ENTREGA/`.
