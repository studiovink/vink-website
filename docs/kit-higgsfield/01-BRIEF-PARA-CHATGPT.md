# Brief para ChatGPT: imágenes y videos de la web VINK + NUMA

> **Copia todo este texto en ChatGPT** junto con las imágenes de la carpeta `referencias/`.

---

Actúa como director de arte y productor de VINK Creative Studio, un estudio creativo de Los Cabos y Guadalajara. Voy a generar en **Higgsfield** las fotos y videos que faltan en nuestra web. Ayúdame a:
1. ajustar cada prompt (en inglés) a lo que veas en las referencias;
2. revisar cada resultado contra la lista de control;
3. decirme el nombre y tamaño exacto con que debo guardar cada archivo.

## Nuestro universo visual

- **VINK (web negra):** negro profundo #0A0A0A, crema #F7F5F2 y vino #3F1521 **solo como acento** (en un objeto, una tela o la luz, nunca como filtro). Luz lateral dura, sombras largas, grano fino de película, mucho espacio vacío. Editorial y minimalista, nada que "se vea IA" (sin brillos plásticos, sin fondos de fantasía, sin texto inventado).
- **Nuestros productos de portafolio**, que deben verse IGUAL que en las referencias (`referencias/productos/`): misma forma, etiqueta, letras y colores.
  - **VELA**: lata de soda natural, letras azules condensadas sobre crema, acento rosa "FRESA".
  - **Olma**: frasco de suero de vidrio esmerilado, tapa vino, letras serif "olma".
  - **The Sunday Club**: gorras crema/verde, amarilla y azul rey con bordados script.
  - **RUIDO**: bolsa de papas color vino con letras crema gigantes "RUI DO", "CHILE + LIMÓN".
  - **ZUNVO**: sobre de gel energético blanco con tapa verde/morada y letras negras "ZUNVO".
- **NUMA Real Estate (web blanca):** arquitectura y propiedades de lujo en Los Cabos y Guadalajara. Luz natural cálida (hora dorada), tonos tierra y terracota, blanco, verde muy suave #EEF1EA. Estilo revista de arquitectura: limpio, sin gente o con gente muy pequeña de espaldas, nada recargado.

## Reglas para todas las piezas

- La proporción es **exacta** y el tamaño, al menos el mínimo indicado. Si sale más chico, usar Upscale ×2. Nunca estirar.
- Sin texto, logos inventados, marcas de agua ni subtítulos.
- Los productos de referencia no cambian ni una letra. Si cambian, se corrige con retoque y no se vuelve a generar.
- Videos: MP4, 24 o 30 fps, sin audio, de 6 a 12 s, con el final empatando con el inicio (bucle).
- Primero se genera la **foto fija**. Cuando está aprobada, se **anima** (imagen → video), para no gastar créditos de video en tomas que no sirven.

---

## Lista de piezas

### A. VINK: inicio y servicios

**A1 · Video del inicio (hero)**
- Archivos: `hero/hero-vink-16x9.mp4` (1920×1080, ideal 2560×1440) y `hero/hero-vink-9x16.mp4` (1080×1920). Más un póster de cada uno (el primer cuadro en JPG): `hero-vink-16x9-poster.jpg` y `hero-vink-9x16-poster.jpg`.
- Idea: montaje de 4 o 5 planos de unos 2 s, uno por producto del portafolio, todos en el mismo set negro. La web le pone un tinte vino encima, así que conviene que no sea muy colorido. Deja aire arriba a la izquierda y abajo, porque ahí va el texto "VINK STUDIO".
- Prompt base, por plano y cambiando el producto con su referencia:
```
Use @image1 as the exact product reference (keep shape, label, typography and colors identical). Cinematic slow-motion product shot in a pitch-black studio: the product rotates slowly on a dark stone pedestal under a single hard side light, long shadow, subtle deep wine-red (#3F1521) rim light, floating dust in the light beam, 35mm film grain, deep blacks, shallow depth of field, minimal and editorial, no text, generous negative space on the upper left and bottom third.
```
- Orden sugerido: Olma → VELA (con hielo) → gorra Sunday Club girando en el aire → RUIDO (papas cayendo) → ZUNVO.

**A2 · Video de Creative Studio**
- Archivo: `services/hero-creative-16x9.mp4` (1920×1080), de 6 a 10 s.
- Referencia: `olma-05.jpg`.
```
Use @image1 as the exact product reference. Commercial film shot, 16:9: slow macro dolly-in on the frosted glass serum bottle on a dark pedestal, a beam of hard sunlight sweeps across it and reveals the label, warm shadows of window blinds, dust particles, wine-red rim light, confident slow camera move, 24fps cinematic motion blur, deep blacks, film grain, no text.
```

**A3 · Video de Social & Content**
- Archivo: `services/hero-social-16x9.mp4` (1920×1080), de 6 a 10 s.
- Referencias: `vela-01.jpg`, `the-sunday-club-04.jpg`, `ruido-03.jpg`.
```
Fast-paced social-media montage, 16:9, quick match cuts: a hand grabbing the soda can (@image1) from ice, a model in sunglasses wearing the blue cap (@image2) laughing at camera, the chips bag (@image3) torn open in the sun. Natural daylight, vivid but tasteful colors, handheld energy, premium UGC feel, keep all products identical to references, no text, no on-screen UI.
```

### B. VINK: antes / después (la idea)

**La idea:** mostrar que con una foto de celular sin producción hacemos una campaña. Usamos **ZUNVO**, porque es el producto más "comercial" del portafolio y el cambio se nota muchísimo.

- **ANTES** · `creative/creative-before-4x5.jpg` (1600×2000, 4:5)
```
Casual smartphone photo of the energy gel pouch (@image1, keep it identical) lying on a plain office desk next to a keyboard and a coffee mug, flat overhead fluorescent light, slightly off-center, no styling, realistic amateur phone photo, 4:5, no text.
```
- **DESPUÉS** · `creative/creative-after-4x5.jpg` (1600×2000, 4:5, **mismo encuadre y ángulo** que el ANTES; usa el ANTES como referencia de composición)
```
Use @image1 (the BEFORE photo) for exact framing and @image2 for the exact pouch design. Same camera angle and pouch position, now a premium sports-nutrition campaign: deep purple and lilac set, splashes of berry juice frozen mid-air, fresh red berries, water droplets on the pouch, hard studio key light with crisp highlights, subtle wine-red rim light, photorealistic, 4:5, no added text.
```
- Control: el sobre debe quedar en el MISMO lugar y tamaño en las dos fotos, para que el deslizador de la web se vea mágico.

### C. VINK: producción en locación y dron (Concept)

**C1 · Locación** · `creative/on-location-3x2.jpg` (2400×1600, 3:2)
```
Behind-the-scenes of a commercial shoot inside a warm modern restaurant: a cinema camera on a tripod and a softbox aimed at a plated pasta dish, monitor showing the shot, crew out of focus with no faces visible, warm practical lights, documentary photo, 3:2, no text, no logos.
```
**C2 · Dron** · `creative/drone-16x9.mp4` (1920×1080, de 6 a 10 s)
```
Smooth cinematic drone shot flying forward over the Los Cabos coastline at golden hour, desert mountains meeting turquoise water, a modern villa on the cliff, slow and stable movement, 16:9, no text.
```

### D. VINK Branding: aplicaciones de marca (Concept)

Las tres a 4:3, archivos de 2000×1500 (mínimo 1600×1200), estilo mockup editorial sobre superficie negra o piedra oscura, luz lateral.
- **D1 · Tarjetas (Olma)** · `branding/app-cards-4x3.jpg`. Referencias: `olma-*.jpg`.
```
Editorial mockup of business cards for the skincare brand in @image1: cream cotton paper cards with the "olma" serif wordmark in wine color, one card flipped showing a frosted texture, the serum bottle partly in frame, dark stone surface, hard side light with long shadows, 4:3, photorealistic.
```
- **D2 · Menú (FUSO)** · `branding/app-menus-4x3.jpg`. Referencia: `web-actual/05-web-studio.jpg` (colores de FUSO: berenjena #36223D, mantequilla #F1D66A, lavanda #C5B2E2).
```
Editorial mockup of a restaurant menu for the pasta bar "FUSO": aubergine (#36223D) menu cover with bold condensed butter-yellow (#F1D66A) lettering, open inner page with lavender accents, on a dark wood table next to a plate of rigatoni and a spritz, warm side light, 4:3, photorealistic, menu text kept minimal and legible.
```
- **D3 · Papelería (The Sunday Club)** · `branding/app-stationery-4x3.jpg`. Referencias: `the-sunday-club-*.jpg`.
```
Editorial stationery mockup for the cap brand in @image1: letterhead, envelope, round stickers, hang tags and tissue paper in cream, forest green, butter yellow and royal blue, script embroidery-style logo, one cap partly in frame, flat lay on dark stone, hard side light, 4:3, photorealistic.
```

### E. NUMA Real Estate (Concept)

Bloque de estilo común (pégalo al final de cada prompt de NUMA):
`architectural editorial photography, natural warm light, warm neutral and terracotta palette, clean composition, luxury real estate magazine quality, photorealistic, no text, no logos`

**E1 · Hero de NUMA** · `numa/numa-hero-16x9.mp4` (1920×1080) + `numa/numa-hero-9x16.mp4` (1080×1920) + pósters `.jpg`. Si prefieres foto fija: `numa-hero-16x9.jpg` (2560×1440).
```
Golden-hour cinematic drone push-in towards a minimalist luxury villa on a desert cliff above the Pacific in Los Cabos, warm terracotta and red-earth tones, infinity pool reflecting a burnt-orange sky, soft haze, calm and editorial, 16:9, no people, subtle film grain, keep the center-left area clean for a logo.
```
**E2 · Segmentos**: cinco fotos verticales **4:5**, archivos de 1600×2000 (mínimo 1200×1500).

| Archivo | Prompt (+ bloque de estilo) |
|---|---|
| `numa/numa-segment-hotels-4x5.jpg` | `Boutique resort pool deck at sunset in Los Cabos, white stucco architecture, palm shadows, linen loungers, ocean on the horizon, 4:5,` |
| `numa/numa-segment-vacation-4x5.jpg` | `Bright vacation rental living room opening to a terrace with ocean view, natural oak, linen sofa, ceramic vases, morning light, 4:5,` |
| `numa/numa-segment-sale-4x5.jpg` | `Contemporary residential house in Guadalajara, board-formed concrete and warm wood facade, lush tropical garden, late-afternoon light, 4:5,` |
| `numa/numa-segment-land-4x5.jpg` | `Aerial top-down drone photo of an empty coastal desert lot with marked boundary stakes, dirt access road, cacti, the Pacific Ocean edge, 4:5,` |
| `numa/numa-segment-yachts-4x5.jpg` | `Luxury white motor yacht anchored near the rock arch of Cabo San Lucas, turquoise water, golden hour, slightly elevated angle, 4:5,` |

**E3 · Mercados**: dos fotos horizontales **16:9**, archivos de 2560×1440 (mínimo 2000×1125).
- `numa/numa-market-cabos-16x9.jpg`
```
Wide panoramic view of the Cabo San Lucas coastline at golden hour, desert mountains meeting turquoise sea, the rock arch in the distance, modern villas on the hillside, 16:9,
```
- `numa/numa-market-gdl-16x9.jpg`
```
Elegant residential street in Guadalajara at golden hour, blooming jacaranda trees, contemporary homes and low-rise buildings, warm light, 16:9,
```

---

## Lista de control (antes de guardar cada pieza)

- [ ] Proporción exacta y tamaño al menos el mínimo.
- [ ] Productos idénticos a la referencia: forma, letras y colores.
- [ ] Sin texto inventado, logos raros, manos con dedos de más ni objetos derretidos.
- [ ] Antes y después con el mismo encuadre.
- [ ] Videos en bucle, sin audio, de 6 a 12 s, en MP4.
- [ ] Guardado con el **nombre exacto** dentro de su carpeta de `ENTREGA/`.
