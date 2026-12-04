# Agenda24/7 · video explicativ

Video vertical de 60 s (1080×1920, 30 fps) făcut în Remotion: 20 de cadre de câte 3 s, cu subtitrări arse în imagine. Textul, ordinea și prompturile sunt în `storyboard.md` și `prompts.md`.

## Comenzi

```bash
npm install
npm run studio     # previzualizare și editare în browser
npm run render     # scrie out/agenda247-explainer.mp4
node stills.mjs 60 # câte un cadru din fiecare shot în out/stills/
```

Randarea folosește Google Chrome din `/Applications` (vezi `remotion.config.ts`).

## Unde se schimbă

- `src/script.ts`: textul subtitrărilor, câte un rând pe cadru
- `src/scenes/A.tsx`, `B.tsx`, `C.tsx`: cadrele 1–6, 7–13 și 14–20
- `src/theme.ts`: culorile site-ului și durata unui cadru

## Vocea

Vocea e generată cu ElevenLabs (`eleven_multilingual_v2`), câte un fișier pe rând în `public/audio/`:

- **Ximena:** Ana María (feminină, accent mexican), `m7yTemJqdIqrcNleANfX`
- **Narator:** Enrique Mondragón (masculină, accent mexican), `iDEmt5MnqUotdwCIVplo`

Fiecare frază primește și frazele vecine ale aceluiași vorbitor (`previous_text` / `next_text`), ca intonația să curgă ca într-o singură lectură. ElevenLabs întoarce și momentul fiecărei litere: scriptul scrie timpii cuvintelor în `src/audio.json`, iar subtitrarea aprinde fiecare cuvânt când e rostit. Fiecare cadru durează cât fraza lui plus o pauză scurtă (minimum 2,2 s), calculat în `src/timing.ts`.

Cheia și (opțional) alte voci stau în `video/.env`, care nu intră în git:

```text
ELEVENLABS_API_KEY=...
XIMENA_VOICE_ID=...      # gol = Ana María
NARRADOR_VOICE_ID=...    # gol = Enrique Mondragón
```

Cheia are nevoie de permisiunile Text to Speech și Voices (read). După ce schimbi textul în `src/lines.json`:

```bash
python3 scripts/eleven.py          # toate frazele (≈ 720 de caractere din credite)
python3 scripts/eleven.py 3 8      # doar rândurile 3 și 8
python3 scripts/eleven.py --reprocess   # refă tăierea din voce/raw, fără credite
npm run render
```

Un rând din `src/lines.json` își poate da propriile setări: `settings` (stabilitate, stil), `model`, `tts` (textul rostit, cu indicații ca `[cheerful]`), `gain_db` (volum) și `hold` (lungimea minimă a cadrului, în cadre). Replica Ximenei (rândul 3) folosește `eleven_v3` cu `[cheerful]`, ca să sune vie; e coborâtă cu 5 dB la nivelul celorlalte și ținută la 150 de cadre, ca muzica să rămână pe loc. Variantele mai calme stau în `voce/03-calm.mp3` și `voce/03-v2-lively.mp3`.

Fișierele brute (sunetul netăiat și timpii literelor) rămân în `voce/raw/`, în afara git. Vechiul `scripts/tts.py` (edge-tts, gratuit) încă merge, dar scrie `audio.json` fără timpi pe cuvânt.

## Muzica și efectele

- **Muzica:** o piesă ElevenLabs Music (`music_v1`, 96 BPM) generată dintr-un plan pe secțiuni potrivit cadrelor: intro tensionat până apare Ximena (13,2 s), groove până la logo (47,4 s), apoi final. Originalul stă în `voce/music/eleven.mp3`. Piesa se stingea pe la 51 s, așa că `scripts/music_fit.py` repetă 2 măsuri din groove, tăiate pe bătaie, ca finalul să cadă pe ultimul cadru. Rezultatul e `public/music/bed.mp3`. Muzica scade automat sub voce (`musicVolume` din `src/sound.ts`).
- **Efectele:** sintetizate local de `scripts/sound.py` în `public/sfx/` (apel, foșnet pe tăieturi, pop pe bife, notificare, sunet clar la Ximena și la logo, click). Ce efect cade pe ce cadru se schimbă în lista `CUES` din `src/sound.ts`.

```bash
/opt/homebrew/bin/python3.11 scripts/music_fit.py   # după ce se schimbă lungimea cadrelor
/opt/homebrew/bin/python3.11 scripts/sound.py       # efectele (adaugă --music pentru un fundal sintetizat de rezervă)
```

Ambele scripturi au nevoie de numpy. Cheia ElevenLabs are nevoie și de permisiunea Music pentru o piesă nouă.
