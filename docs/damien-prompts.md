# Damien — Prompts para Generación de Imágenes

**Estilo**: Ilustración digital anime 90s, sombras suaves, personalidad streetwear.
**Paleta**: Negro (#1a1a1a), amarillo (#fbbf24), cyan (#22d3ee), rojo (#b91c1c).
**Referencia**: Gato negro misterioso pero lindo, mascota de marca independiente de café y merch.
**Reference image**: C:\Users\ChillOutKet\Downloads\Gemini_Generated_Image_7opeib7opeib7ope.png (4 estados)
**Reference image**: C:\Users\ChillOutKet\Downloads\Gemini_Generated_Image_pdu05fpdu05fpdu0.png (pose confused)

---

## Base Prompt (usar al inicio de TODOS)

```
Digital illustration of a mysterious black cat named Damien, streetwear brand mascot, late 90s anime aesthetic. Semi-realistic with clean bold outlines, soft cel-shading with subtle shadows and highlights. Heterochromatic eyes: left eye bright yellow (#fbbf24), right eye cyan (#22d3ee). Black fur (#1a1a1a) with subtle blue-ish highlights. Simple whiskers as thin lines. TRANSPARENT BACKGROUND (PNG with alpha channel). NO TEXT, NO WORDS, NO LETTERS in the image. High quality anime illustration style, expressive character design, suitable for web UI. Isolated character only.
```

---

## POSES PARA GENERAR (Añadir después del Base Prompt)

### 1. Confused (Errores, sin resultados)
```
[BASE PROMPT] The cat has a tilted head, looking at an unplugged retro video game controller (NES style) on the floor. One eyebrow raised, a bold red question mark floating near its head. Expression: deeply puzzled, slightly judging. Front-facing, sitting posture. Soft shadow underneath.
```
**Uso**: 404 producto, error tienda, error producto, sin resultados de búsqueda

### 2. Startled (Error global 500)
```
[BASE PROMPT] The cat with wide open glowing eyes, fur standing up spiky along the back, ears flattened back. It is looking at a spilled cup of coffee with steam rising. Expression: shocked, dramatic anime reaction. Body slightly arched. A bold red exclamation mark floating near head. Dynamic lighting from the spill.
```
**Uso**: Error global (500), errores críticos

### 3. Nervous (Error checkout, auth, stock)
```
[BASE PROMPT] The cat looking down with a giant anime-style sweat drop on the side of its head, ears slightly back. It is holding an empty open wallet upside down. Expression: nervous, anxious, "yikes" moment. Sitting with paws together. Subtle worried shading on face.
```
**Uso**: Error checkout, error auth, sin stock

### 4. Thinking (Error cuenta, sin resultados)
```
[BASE PROMPT] The cat sitting like an anime villain, one paw raised to its chin, head slightly tilted, eyes narrowed looking upward. Expression: deep in thought, calculating, mysterious. Three minimalist dots (ellipsis) floating near head. Dramatic side lighting.
```
**Uso**: Error cuenta, sin resultados de categoría

### 5. Bored (Carrito vacío, sin pedidos)
```
[BASE PROMPT] The cat slouching heavily against a wall, half-closed droopy eyes, leaning its head on one paw. A steaming black coffee mug sits next to it. Expression: extremely bored, unbothered, moody teenager energy. Asymmetrical lazy posture. Cool blue-ish shadow.
```
**Uso**: Carrito vacío, sin pedidos, estados vacíos de espera

### 6. Shrugging (Sin suscripciones, sin planes)
```
[BASE PROMPT] The cat standing on its hind legs with both front paws raised in a casual shrug gesture, palms up. Expression: "not my problem", indifferent, slightly smug. Symmetrical front-facing pose. Clean outline, soft cel-shading.
```
**Uso**: Sin suscripciones, sin planes disponibles

### 7. Pointing (Carrito vacío - redirect)
```
[BASE PROMPT] The cat standing confidently, one paw extended pointing sharply to the right like an anime protagonist giving directions, body turned slightly. Expression: encouraging, bossy but helpful. Dynamic pose with subtle motion lines.
```
**Uso**: Checkout sin productos, guiar al usuario

### 8. Sleeping (Loading states)
```
[BASE PROMPT] The cat curled up in a perfect tight circle around a small glowing tamagotchi device, eyes closed as happy curved lines, tail wrapped around body. Minimalist "Zzz" floating above in anime style. Expression: peaceful, completely checked out. Soft warm shadow.
```
**Uso**: Loading states, estados de carga

### 9. Celebrating (Pedido confirmado)
```
[BASE PROMPT] The cat jumping slightly, both paws raised high in the air, mouth open in a tiny fanged smile showing excitement. Minimalist floating cherry blossom petals and stars scattered around. Expression: triumphant, hype, celebratory. Dynamic upward pose with confetti.
```
**Uso**: Confirmación de pedido, éxito

### 10. Happy (Cupón aplicado, toast positivo)
```
[BASE PROMPT] The cat sitting calmly with a subtle, cool smirk, holding a steaming black coffee mug with one paw. Eyes curved in satisfaction, one eye slightly more closed in a confident squint. Expression: pleased, approved, "you're welcome". Compact pose suitable for small icon.
```
**Uso**: Cupón aplicado, toasts positivos, éxitos menores

### 11. Waving Hello (Login, bienvenida)
```
[BASE PROMPT] The cat with one paw raised in a cool, understated two-finger salute/wave gesture. Expression: friendly but mysterious, welcoming with attitude. Front-facing, relaxed posture. Soft rim lighting on fur.
```
**Uso**: Login, bienvenida, onboarding

### 12. Waving Goodbye (Logout)
```
[BASE PROMPT] The cat walking away, body turned back, looking over its shoulder with a subtle smirk, raising one paw in a final wave. Expression: cool departure, "see you later". Dynamic pose suggesting movement. Backlit silhouette effect.
```
**Uso**: Logout, despedida

---

## PROMPT PARA EL JUEGO (404 Runner)

### Damien Runner - Sprite Sheet
```
16-bit retro gaming pixel art sprite sheet of a black cat named Damien running, side view, 4 distinct frames of run cycle. Heterochromatic eyes: left yellow, right cyan. Black fur. Clean pixel art style, limited color palette inspired by 90s anime, solid white background, flat lighting. Frames separated evenly: run1, run2, run3, run4.
```

### Damien Runner - Jump
```
16-bit retro gaming pixel art of a black cat jumping mid-air, side view, limbs extended dynamically. Heterochromatic eyes: left yellow, right cyan. Black fur. Clean pixel art style, solid white background.
```

### Damien Runner - Duck
```
16-bit retro gaming pixel art of a black cat sliding/ducking, side view, body compressed low to ground like an action game slide. Heterochromatic eyes: left yellow, right cyan. Black fur. Clean pixel art style, solid white background.
```

### Damien Runner - Dead
```
16-bit retro gaming pixel art of a black cat sitting defeated. Heterochromatic eyes replaced by graphic X marks (left yellow X, right cyan X). Black fur. Clean pixel art style, Game Over screen aesthetic, solid white background.
```

---

## ITEMS DEL JUEGO

### Coffee Bean (Colectable)
```
16-bit pixel art icon of a single roasted coffee bean, flat brown (#92400e) with a dark center line. Simple clean style, solid white background. No gradients, perfect for retro game collectible.
```

### Coffee Bag (Obstacle)
```
16-bit pixel art icon of a small specialty coffee bag, brown with a bold red stripe at the top. Simple clean style, flat colors, solid white background. Retro game obstacle.
```

### Merch Box (Obstacle)
```
16-bit pixel art icon of a small cardboard shipping box, flat gray with a black X taped on the front. Simple clean style, flat colors, solid white background. Retro game obstacle.
```

---

## COMPARACIÓN: ANTES vs AHORA

| Aspecto | Antes (flat) | Ahora (digital illustration) |
|---------|--------------|------------------------------|
| Sombras | "no shadows" | "soft cel-shading, subtle shadows" |
| Colores | "solid colors, no gradients" | "subtle highlights, blue-ish fur highlights" |
| Estilo | "flat editorial, vector art" | "late 90s anime aesthetic, expressive character" |
| Personalidad | Descripciones literales | "attitude", "moody teenager energy", "bossy but helpful" |
| Profundidad | 2D plano | "dynamic lighting", "rim lighting", "backlit silhouette" |

---

## NOTAS PARA GENERACIÓN

1. **Gemini**: Usar "Generate image" con los prompts arriba. El estilo anime 90s funciona bien
2. **Nanobanana/Ideogram**: Especificar "90s anime style, cel-shaded, expressive"
3. **Reference images**: Siempre pegar las imágenes de referencia para mantener consistencia
4. **Fondo SIEMPRE transparente**: Pedir "transparent background, PNG with alpha channel"
5. **SIN TEXTO**: Las imágenes NO deben tener texto - el texto va en el HTML/CSS del sitio
6. **Tamaños necesarios**:
   - Iconos (xs/sm): 24x24, 48x48 px
   - Páginas (md/lg): 96x96, 160x160 px
   - Hero (xl): 240x240 px
7. **Post-procesamiento**: Si el generador no da transparencia, usar remove.bg o similar
8. **Consistencia**: Pedir "same character design as reference" al generar cada pose

---

## ARCHIVO DE SALIDA esperado

```
/public/mascot/
├── confused.png
├── startled.png
├── nervous.png
├── thinking.png
├── bored.png
├── shrugging.png
├── pointing.png
├── sleeping.png
├── celebrating.png
├── happy.png
├── waving-hello.png
├── waving-goodbye.png
├── game/
│   ├── run-sprite-sheet.png
│   ├── jump.png
│   ├── duck.png
│   └── dead.png
└── items/
    ├── coffee-bean.png
    ├── coffee-bag.png
    └── merch-box.png
```
