# Zdjęcia do strony Hairly

Strona sama pokaże zdjęcie zamiast zaślepki, gdy wgrasz plik pod nazwą z tabeli.
Nic nie trzeba zmieniać w kodzie.

**Najprościej:** jeden plik `NAZWA.jpg` (lub `.jpeg`, `.png`, `.webp`) w folderze `public/`
albo `public/zdjecia/`, np. `public/hero.jpg`. Tak są teraz wgrane zdjęcia demo.

**Najszybciej działająca strona (opcjonalnie):** dwa rozmiary WebP, jak niżej.
Jeśli są, strona używa ich zamiast JPG.

## Wersja zoptymalizowana (WebP, dwa rozmiary)

1. Wygeneruj obraz w Gemini (prompty poniżej). Proporcje podane w tabeli.
2. Zapisz każde zdjęcie w **dwóch rozmiarach** (szerokość): **1600 px** i **800 px**,
   w formacie **WebP** (np. darmowe narzędzie [squoosh.app](https://squoosh.app), jakość ok. 75–80).
3. Nazwij pliki: `NAZWA-1600.webp` i `NAZWA-800.webp` (np. `hero-1600.webp`, `hero-800.webp`).
   Wystarczy też jeden z rozmiarów, ale dwa = szybsza strona na telefonie.
4. Wgraj do `public/zdjecia/` na GitHubie (Add file → Upload files). Strona zbuduje się sama.

## Lista plików

| Nazwa (bez `-1600.webp`) | Proporcje | Gdzie na stronie | Co ma przedstawiać |
|---|---|---|---|
| `hero` | 4:5 (pion) | Pierwszy ekran | Stylistka układa fale klientce przy oknie |
| `wnetrze` | 3:2 (poziom) | „Jak wygląda wizyta” | Wnętrze salonu w kamienicy |
| `metamorfoza-1-przed` | 4:5 | Metamorfozy | Długie, matowe, jednolicie ciemne włosy |
| `metamorfoza-1-po` | 4:5 | Metamorfozy | Te same włosy z karmelowym balayage |
| `metamorfoza-2-przed` | 4:5 | Metamorfozy | Mężczyzna: zarośnięte włosy, nierówna broda |
| `metamorfoza-2-po` | 4:5 | Metamorfozy | Ten sam mężczyzna: krótkie cieniowane boki, wyrównana broda |
| `metamorfoza-3-przed` | 4:5 | Metamorfozy | Przesuszone włosy ze zniszczonymi końcówkami |
| `metamorfoza-3-po` | 4:5 | Metamorfozy | Ta sama osoba: lśniący bob do ramion |
| `zespol-marta` | 4:5 | Zespół | Portret stylistki koloru, ok. 35 lat |
| `zespol-kuba` | 4:5 | Zespół | Portret barbera, ok. 30 lat |
| `zespol-ola` | 4:5 | Zespół | Portret stylistki upięć, ok. 28 lat |
| `og.jpg` *(jeden plik, JPG)* | 1200×630 px | Podgląd linku na Facebooku / Messengerze | Kadr wnętrza lub hero z miejscem na tło |

> `og.jpg` wgraj pod tą nazwą, w formacie JPG (działa też obecna nazwa `og.jpg.jpg`).

## Wspólny styl (dopisany już do każdego promptu)

Ciepłe złamane biele i piaskowe beże, akcenty głębokiej butelkowej zieleni, drobne detale
ze szczotkowanego mosiądzu, miękkie naturalne światło z okna, fotorealizm, bez napisów i logotypów.

## Prompty do Gemini (po angielsku)

### hero (4:5)
```
Photorealistic vertical photo, 4:5 aspect ratio. A hairstylist gently shaping soft loose waves in a woman's shoulder-length light brown hair, seen from a three-quarter angle, in a calm, small hair salon inside an old European tenement building. Soft natural daylight from a tall window on the left, warm off-white walls, sandy beige tones, a deep bottle-green velvet salon chair, a subtle brushed brass mirror frame edge in the background. Shallow depth of field, editorial lifestyle photography, natural skin texture, relaxed atmosphere. Calm, warm color palette: off-white, sand, deep bottle green, a touch of brass. No text, no logos, no watermarks, no brand names.
```

### wnetrze (3:2)
```
Photorealistic horizontal interior photo, 3:2 aspect ratio. A small, cozy hair salon in a renovated old tenement apartment: high ceiling with subtle stucco, a tall window with soft natural daylight, warm off-white walls, light oak herringbone floor, one deep bottle-green styling chair in front of a large round mirror with a thin brushed brass frame, a wooden shelf with a few unbranded amber glass bottles, a green plant. Empty room, tidy and calm, no people. Warm, airy, editorial interior photography. Palette: off-white, sand beige, bottle green, brass accents. No text, no logos, no labels on bottles, no watermarks.
```

### metamorfoza-1-przed (4:5)
```
Photorealistic vertical photo, 4:5 aspect ratio. Back view of a woman with long, straight, flat, uniformly dark brown hair with no shine and slightly dry ends, sitting in a hair salon chair. Plain warm off-white wall behind, soft natural daylight from the side, neutral expression of the hair, documentary "before" photo style but still clean and aesthetic. Palette: off-white, sand beige, hints of bottle green. No text, no logos, no watermarks.
```

### metamorfoza-1-po (4:5)
> Najlepiej: wgraj do Gemini wygenerowane zdjęcie „przed” i poproś o edycję tym promptem – kadr zostanie ten sam.
```
Edit this photo: keep the same woman, the same camera angle, framing, background and lighting. Change only the hair: long, healthy, glossy hair with a soft, natural caramel and honey balayage blended from a darker brown root, with gentle loose waves. Photorealistic, natural shine, soft daylight. Palette: off-white, sand beige, hints of bottle green. No text, no logos, no watermarks.
```

### metamorfoza-2-przed (4:5)
```
Photorealistic vertical photo, 4:5 aspect ratio. Side three-quarter view of a man around 30 sitting in a barber chair, with overgrown, messy medium-length brown hair covering his ears and an uneven, untrimmed beard. Warm off-white wall behind, soft natural window light, deep bottle-green barber cape. Clean, aesthetic "before" photo. No text, no logos, no watermarks.
```

### metamorfoza-2-po (4:5)
> Edycja zdjęcia „przed” w Gemini – ten sam kadr.
```
Edit this photo: keep the same man, the same pose, camera angle, background, lighting and bottle-green cape. Change only the hair and beard: a neat classic short haircut with a soft skin fade on the sides, textured top styled slightly back, and a short, evenly trimmed beard with clean lines. Photorealistic, natural look. No text, no logos, no watermarks.
```

### metamorfoza-3-przed (4:5)
```
Photorealistic vertical photo, 4:5 aspect ratio. Back three-quarter view of a woman with mid-back length, dry, frizzy, damaged medium-blonde hair with visible split ends and no shine, sitting in a hair salon. Warm off-white background, soft natural daylight, calm and clean "before" photo. Palette: off-white, sand beige, hints of bottle green. No text, no logos, no watermarks.
```

### metamorfoza-3-po (4:5)
> Edycja zdjęcia „przed” w Gemini – ten sam kadr.
```
Edit this photo: keep the same woman, the same angle, background and lighting. Change only the hair: a sleek, healthy, very glossy shoulder-length blunt bob in a warm medium-blonde shade, smooth and well-nourished, ends slightly turned in. Photorealistic, natural shine. No text, no logos, no watermarks.
```

### zespol-marta (4:5)
```
Photorealistic vertical portrait, 4:5 aspect ratio. A friendly female hair colorist around 35 years old, shoulder-length hair with a soft natural balayage, wearing a simple sand-beige linen shirt, standing in a calm hair salon in an old tenement building, gentle natural smile, looking at the camera. Soft natural window light, warm off-white wall, blurred bottle-green chair and a hint of brushed brass in the background. Editorial portrait, natural skin texture. No text, no logos, no name tags, no watermarks.
```

### zespol-kuba (4:5)
```
Photorealistic vertical portrait, 4:5 aspect ratio. A calm male barber around 30 years old with a neat short haircut and a well-groomed short beard, wearing a deep bottle-green work apron over an off-white t-shirt, arms relaxed, slight smile, looking at the camera, in a small cozy hair salon. Soft natural window light, warm off-white wall, a blurred round mirror with a thin brass frame in the background. Editorial portrait, natural skin texture. No text, no logos, no name tags, no watermarks.
```

### zespol-ola (4:5)
```
Photorealistic vertical portrait, 4:5 aspect ratio. A warm female hairstylist around 28 years old specializing in bridal updos, her own hair in an elegant soft low bun, wearing a simple off-white blouse, gentle smile, looking at the camera, in a calm, airy hair salon in an old tenement building. Soft natural daylight, sand-beige and off-white background, a blurred bottle-green velvet chair. Editorial portrait, natural skin texture. No text, no logos, no name tags, no watermarks.
```

### og.jpg (1200×630, JPG)
```
Photorealistic horizontal photo, 1200x630 (1.91:1) aspect ratio. A calm, small hair salon interior in an old tenement building, a deep bottle-green styling chair in front of a round mirror with a thin brushed brass frame, tall window with soft natural daylight, warm off-white walls and sand-beige tones, plenty of empty space on the left side. Editorial interior photography. No text, no logos, no watermarks.
```
