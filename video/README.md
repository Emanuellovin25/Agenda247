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

Vocea e generată cu edge-tts (gratuit), câte un fișier pe rând în `public/audio/`: naratorul cu `es-MX-JorgeNeural`, Ximena cu `es-MX-DaliaNeural`. Fiecare cadru durează cât fraza lui plus o pauză scurtă (minimum 2,2 s), calculat în `src/timing.ts`.

După ce schimbi textul în `src/lines.json`:

```bash
python3 -m venv .venv && .venv/bin/pip install edge-tts   # o singură dată
.venv/bin/python scripts/tts.py
npm run render
```

Pentru vocea reală a lui Ximena din demo: înlocuiește `public/audio/03.mp3` cu înregistrarea, rulează din nou `scripts/tts.py` doar dacă ai schimbat textul, și actualizează `frames` pentru 03 în `src/audio.json` (durata în secunde × 30).
