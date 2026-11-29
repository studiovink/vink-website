# Fotos y videos que faltan: guía para Higgsfield

Cómo usarla: genera la pieza, expórtala con el **nombre exacto** y guárdala en `public/media/…` (o mándamela). Aparece sola en la web; no hay que tocar código.
Los prompts van en inglés porque los modelos responden mejor así. Las notas de dirección están en español.

**Flujo económico:** primero genera la **foto fija** y apruébala. Después anímala (imagen → video con Seedance o el modelo de video que uses). Así gastas créditos de video solo en tomas que ya funcionan.
**Estilo VINK para todo:** negro profundo, luz lateral dura, acento vino `#3F1521` (en objetos o luz, nunca como filtro), grano fino de película, nada de brillos "de IA", sin texto quemado.

> ⚠️ **No van con IA:** las fotos de Pau y Dany (`founders-*`) deben ser **fotos reales**, solo editadas. La toma en locación y el dron también deben ser **material real**, porque la web dice que VINK los graba en persona.

---

## Prioridad 1: lo que más se nota

### 1. Video del inicio (Hero)
Archivos: `public/media/hero/hero-vink-16x9.mp4` (1920×1080) y `hero-vink-9x16.mp4` (1080×1920). Opcional: póster con `-poster.jpg`.
Debe ser de 8 a 12 s en bucle limpio. Deja aire arriba a la izquierda y abajo para el texto. Va con un tinte vino encima, así que conviene que no sea muy colorido.

```
Cinematic slow-motion montage in a pitch-black studio: a frosted glass serum bottle rotating under a hard side light, a soda can splashing through ice, a cap spinning in mid-air, paper swatches and a camera lens catching a deep wine-red rim light (#3F1521). Seamless loop, 35mm film grain, high contrast, deep blacks, shallow depth of field, elegant and minimal, no text, no logos, negative space on the upper left and lower third.
```
Truco: genera 3 o 4 planos de 3 s (uno por objeto) a partir de tus fotos de VELA, Olma y The Sunday Club. Luego móntalos. La versión 9:16 se recompone con el sujeto al centro, nunca estirada.

### 2. Before / After de Creative Studio
Archivos: `public/media/creative/creative-before-4x5.jpg` y `creative-after-4x5.jpg` (1600×2000, **mismo encuadre**).
- **Before:** una foto **real** de un producto, tomada con el celular sobre una mesa con luz normal. Puede ser de cualquier producto que tengas a la mano.
- **After:** súbela como referencia y pide:
```
Use @image1 as the exact product reference. Keep the product shape, label, typography, colors and proportions 100% identical. Place it in a premium commercial set: dark stone pedestal, hard directional sunlight with long shadows, subtle wine-red (#3F1521) backdrop gradient, soft reflection on the surface. Same camera angle and framing as @image1, 4:5, photorealistic product photography, 85mm, f/5.6, no added text.
```
Revisa con lupa que la etiqueta no cambie ni una letra. Si cambia, corrige con retoque y no regeneres.

### 3. Video de Creative Studio (portada de la sección)
Archivo: `public/media/services/hero-creative-16x9.mp4` (1920×1080, 6 a 10 s). Mientras no exista, la web usa la foto de Olma.
```
Commercial film shot, 16:9: macro dolly-in on a frosted glass serum bottle on a dark pedestal, a beam of hard sunlight sweeps across it revealing the label, dust particles in the light, wine-red rim light, slow and confident camera move, 24fps cinematic motion blur, deep blacks, film grain, no text.
```
(Parte de tu foto `olma-05` o `olma-03` como imagen inicial.)

### 4. Video de Social & Content (portada de la sección)
Archivo: `public/media/services/hero-social-16x9.mp4` (1920×1080, 6 a 10 s). Mientras no exista, se usa la foto de VELA.
```
Fast-paced social media style montage, 16:9: a hand grabbing a soda can from a cooler, a model in sunglasses laughing at the camera, a cap thrown into a blue locker, a chips bag torn open — quick match cuts, natural daylight, vivid but tasteful colors, handheld energy, UGC feel with premium finish, no text, no on-screen UI.
```
(Usa tus fotos de VELA, The Sunday Club y RUIDO como referencias, un plano por marca.)

---

## Prioridad 2: NUMA Real Estate

Todas las imágenes de NUMA hechas con IA se marcarán como "Concept". Cuando tengan propiedades reales, conviene reemplazarlas con fotos reales.

### 5. Hero de NUMA (lo primero que se ve en la landing)
Archivos: `public/media/numa/numa-hero-16x9.mp4` (o `.jpg`) y `numa-hero-9x16.mp4`.
```
Golden-hour cinematic aerial of a minimalist luxury villa on a desert cliff above the Pacific in Los Cabos, warm terracotta and red-earth tones, infinity pool reflecting a burnt-orange sky, slow drone push-in, architectural photography style, calm and editorial, 16:9, no people, no text, soft haze, subtle film grain.
```
Pediste un fondo rojizo y cálido, y esta toma lo da. Deja el centro-izquierda limpio porque ahí va el logo de NUMA.

### 6. Segmentos (5 fotos verticales)
Archivos en `public/media/numa/`, todos de **1200×1500 (4:5)**. Bloque de estilo común (pégalo al final de cada prompt):
`architectural editorial photography, natural light, warm neutral palette, clean composition, magazine quality, photorealistic, no people, no text, 4:5`

| Archivo | Prompt |
|---|---|
| `numa-segment-hotels-4x5.jpg` | `Boutique resort pool deck at sunset in Los Cabos, white stucco architecture, palm shadows, loungers with linen towels, ocean on the horizon,` + estilo |
| `numa-segment-vacation-4x5.jpg` | `Bright vacation rental living room opening to a terrace with ocean view, natural wood, linen sofa, ceramic vases, morning light,` + estilo |
| `numa-segment-sale-4x5.jpg` | `Modern residential house facade in Guadalajara, concrete and wood, lush garden, warm afternoon light, wide front view,` + estilo |
| `numa-segment-land-4x5.jpg` | `Aerial top-down view of an empty desert lot by the coast with marked boundaries, dirt road, cacti, Pacific Ocean edge, drone photography,` + estilo |
| `numa-segment-yachts-4x5.jpg` | `Luxury white yacht anchored near the Arch of Cabo San Lucas rock formations, turquoise water, golden hour, slightly elevated angle,` + estilo |

### 7. Mercados (2 fotos horizontales)
Archivos: `numa-market-cabos-16x9.jpg` y `numa-market-gdl-16x9.jpg` (2000×1125).
```
Los Cabos: Wide panoramic view of the Cabo San Lucas coastline at golden hour, desert mountains meeting turquoise sea, the rock arch in the distance, modern villas on the hillside, editorial travel photography, 16:9, no text.
```
```
Guadalajara: Elegant residential neighborhood in Guadalajara at golden hour, tree-lined street with jacaranda trees, contemporary homes and low-rise buildings, warm light, editorial real estate photography, 16:9, no text.
```

---

## Prioridad 3: opcional

- **Aplicaciones de branding** (`public/media/branding/app-cards-4x3`, `app-menus-4x3`, `app-stationery-4x3`, 1600×1200): mockups de tarjetas, menú y papelería de cualquiera de tus marcas (por ejemplo, el menú de FUSO o las tarjetas de Olma). Las pestañas aparecen solas cuando subes la imagen.
- **Fotos reales (no IA):** Pau y Dany juntos y por separado (`founders-together-4x5`, `founder-pau-4x5`, `founder-dany-4x5`, 4:5). También una foto de grabación en locación (`creative/on-location-3x2`) y un clip de dron (`creative/drone-16x9`).

## Antes de subir: checklist rápida
- Las letras de logos y etiquetas no cambiaron.
- No hay manos con dedos de más ni objetos derretidos.
- La proporción es exacta (recompón, nunca estires).
- Videos: sin audio, de 6 a 12 s, en MP4 (H.264). Si pesan más de 15 MB, mándamelos y los optimizo.
