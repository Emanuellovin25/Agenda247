# Agenda24/7 · video explicativ (60 s, vertical 9:16)

20 cadre de câte 3 s. Începe cu durerea (pacienți pierduți), apoi se aude vocea reală a lui Ximena într-un apel, apoi naratorul (voce masculină, spaniolă mexicană, ca să nu se confunde cu Ximena) explică ce face ea. CTA: demo-ul de pe pagina web.

- **AI** = clip generat cu orice model text-to-video (Veo, Kling, Runway etc.); promptul e același. Generezi 4–5 s și tai la 3 s în montaj. Fără AI, aceste cadre se pot face și așa:
  - **3D LOCAL** (Three.js în Remotion, randat la noi): #7, 9, 10, 11, 12
  - **STOCK** (clipuri gratuite de pe Pexels/Pixabay): #1, 3, 15, 17, 18
  - #13 (personajul) e singurul care chiar are nevoie de AI; altfel punem un clip stock cu o pacientă care zâmbește la telefon
- **LOCAL** = făcut de noi în HTML/CSS (text, UI, logo): #2, 4, 5, 6, 8, 14, 16, 19, 20. AI-ul nu scrie corect textul pe ecrane

## Prompt de stil (se pune la începutul fiecărui prompt AI)

```text
Hyperreal 3D CGI explainer shot, macro lens, shallow depth of field, glossy clean materials,
soft white studio light with a cobalt blue (#1A4BE0) accent glow, minimal modern dental clinic,
fast smooth camera move, satisfying physical motion, vertical 9:16, 3 seconds of action.
No text, no letters, no numbers, no logos, screens show only abstract shapes and light.
```

Pentru consistență: mai întâi facem o imagine-cheie a telefonului „Ximena” (telefon alb cu undă de sunet albastră pe ecran) și o folosim ca imagine de referință / primul cadru la toate clipurile în care apare telefonul.

---

## A · Durerea (0:00–0:06)

| # | Timp | Imagine | Tip | Audio |
|---|---|---|---|---|
| 1 | 0:00–0:03 | Macro: mâini cu mănuși și freză; în spate un telefon sună neobservat | AI / STOCK | Narator: „Cada vez que no contestas el teléfono…” |
| 2 | 0:03–0:06 | Ecran de telefon: apeluri pierdute care se adună și se fac roșii; ultimul se transformă în „Llamando a otro consultorio…” | LOCAL | Narator: „…ese paciente le marca a otro consultorio.” |

Prompt #1:
```text
[stil] Extreme macro of a dentist's blue-gloved hands holding a dental drill over a patient,
in the blurred background a smartphone on the counter vibrates and lights up, rack focus
from the drill to the ringing phone, tense mood.
```

## B · Vocea reală (0:06–0:15)

Audio: apelul real cu Ximena. Subtitrări arse în imagine, mari, cuvânt cu cuvânt.

| # | Timp | Imagine | Tip | Audio |
|---|---|---|---|---|
| 3 | 0:06–0:09 | Telefon pe birou noaptea, ecranul se aprinde, vibrează | AI / STOCK | **Ximena**: „Consultorio Dental Sonrisa, habla Ximena. ¿En qué le puedo ayudar?” |
| 4 | 0:09–0:12 | Undă de sunet care pulsează pe vocea pacientului, fundal închis | LOCAL | **Pacient**: „Hola, ¿cuánto cuesta una limpieza?” |
| 5 | 0:12–0:15 | Unda devine albastră pe vocea lui Ximena | LOCAL | **Ximena**: „Cuesta setecientos pesos. ¿Le aparto el martes a las diez?” |

Prompt #3:
```text
[stil] Close-up of a white smartphone lying on a dark wooden desk at night, the screen
lights up with a pulsing cobalt blue sound-wave glow, the phone vibrates and slides slightly,
camera slowly pushes in, moody blue ambient light.
```

## C · Dezvăluirea (0:15–0:24)

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 6 | 0:15–0:18 | Unda se oprește; text mare care apare: **„No es una persona.”** | LOCAL | „Esa llamada no la contestó una persona.” |
| 7 | 0:18–0:21 | Telefonul plutește și se rotește, unda albastră pe ecran | 3D LOCAL | „La contestó Ximena, recepcionista con IA.” |
| 8 | 0:21–0:24 | Pe ecranul telefonului, eticheta cu numele se schimbă rapid ca un rulou de slot machine: Ximena → Lupita → Sofía → Mariana → se oprește pe un câmp gol cu cursor care clipește | LOCAL | „Y el nombre se lo eliges tú.” |

Prompt #7:
```text
[stil] A white smartphone floating and slowly rotating in a clean white studio, its screen
glowing with a pulsing cobalt blue sound wave, camera orbits around it, premium product shot.
```

## D · Ce face Ximena (0:24–0:48)

### Răspunde la întrebări

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 9 | 0:24–0:27 | Iconițe 3D (etichetă de preț, ceas, scut) se rotesc în jurul unui dinte lucios | 3D LOCAL | „Resuelve precios, horarios y seguros,” |
| 10 | 0:27–0:30 | Iconițele se transformă una câte una în bife albastre | 3D LOCAL | „solo con la información de tu consultorio.” |

Prompt #9:
```text
[stil] A glossy white 3D tooth floating in the center, three soft blue 3D icons orbit around it:
a price tag, a clock and a shield, they spin quickly and catch the light, camera orbits the tooth.
```
Prompt #10:
```text
[stil] Three floating blue 3D icons around a glossy tooth pop one by one and morph into
glowing checkmark shapes with a satisfying bounce, clean white background.
```

### Califică

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 11 | 0:30–0:33 | Bile colorate cad într-o pâlnie de sticlă și sunt sortate pe trei culoare; cea roșie (urgența) ia culoarul rapid | 3D LOCAL | „Pregunta el motivo y detecta urgencias.” |

Prompt #11:
```text
[stil] Glossy white, blue and red spheres drop into a transparent glass funnel machine and get
sorted into three glowing tracks, the red sphere shoots ahead on its own fast lane, side tracking camera.
```

### Încurajează programarea

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 12 | 0:33–0:36 | Un semn de întrebare 3D albastru care oscilează nehotărât | 3D LOCAL | „¿Solo llamó para preguntar precios?” |
| 13 | 0:36–0:39 | Pacientă 3D stilizată la telefon: din îngrijorată zâmbește și dă thumbs up | AI | „Ximena le propone un horario para venir.” |

Prompt #12:
```text
[stil] A glossy cobalt blue 3D question mark floating and wobbling hesitantly above a white
surface, slowly spinning, soft shadow, then it snaps upright.
```
Prompt #13:
```text
[stil] A friendly stylized 3D young Mexican woman with a smartphone at her ear, her doubtful
face turns into a relieved smile and she gives a thumbs up, soft studio light.
```

### Programează

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 14 | 0:39–0:42 | Calendar tip Google: un slot liber se aprinde și cardul „Limpieza · M. Ruiz · Martes 10:00” zboară în el | LOCAL | „Y aparta la cita en tu Google Calendar.” |

### Trimite notificare cu toate datele

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 15 | 0:42–0:45 | Telefonul doctorului pe tava de instrumente se aprinde și vibrează | AI / STOCK | „Al instante te llega a tu celular,” |
| 16 | 0:45–0:48 | Prim-plan cu notificarea: **Nueva cita** · Limpieza · M. Ruiz · 55 1234 5678 · Martes 10:00 · Preguntó: precio de limpieza · Llegó por Google Maps | LOCAL | „con nombre, teléfono, motivo y hora.” |

Prompt #15:
```text
[stil] A smartphone lying on a stainless steel dental instrument tray lights up and vibrates,
a blue glow spreads across the tray, camera tilts down onto the phone screen, top-down finish.
```

## E · 24/7 + CTA (0:48–1:00)

| # | Timp | Imagine | Tip | Narator |
|---|---|---|---|---|
| 17 | 0:48–0:51 | Time-lapse: lumina din cabinet trece de la zi la noapte, telefonul se aprinde de mai multe ori | AI / STOCK | „De día, de noche o en domingo:” |
| 18 | 0:51–0:54 | Cabinet gol noaptea, doar telefonul strălucește cu unda albastră | AI / STOCK | „ninguna llamada se queda sin contestar.” |
| 19 | 0:54–0:57 | Unda de sunet se strânge și devine logo-ul Agenda24/7 | LOCAL | „Agenda veinticuatro siete.” |
| 20 | 0:57–1:00 | Card final: buton mare **„Habla con Ximena”** + adresa paginii demo; dedesubt, mic: „¿Te gustó? La configuramos con los datos de tu consultorio por WhatsApp.” | LOCAL | „Habla con Ximena ahora, gratis.” |

Prompt #17:
```text
[stil] Time-lapse of an empty modern dental clinic reception, daylight through the window
quickly turns to sunset and night, a smartphone on the desk lights up with blue glow several times.
```
Prompt #18:
```text
[stil] Empty dental clinic at night, dark and calm, the only light is a smartphone on the
reception desk glowing with a pulsing cobalt blue sound wave, slow push-in.
```

---

## Text final pentru voce

Numerele sunt scrise în litere, ca să le citească bine orice TTS. Naratorul îi vorbește dentistului cu „tú”; Ximena le vorbește pacienților cu „usted”. Fiecare rând = un cadru de ~3 s.

**Narator, deschiderea (0:00–0:06):**
```text
Cada vez que no contestas el teléfono…
ese paciente le marca a otro consultorio.
```

**Apelul cu Ximena (0:06–0:15):**
```text
XIMENA: Consultorio Dental Sonrisa, habla Ximena. ¿En qué le puedo ayudar?
PACIENTE: Hola, ¿cuánto cuesta una limpieza?
XIMENA: Cuesta setecientos pesos. ¿Le aparto el martes a las diez?
```

**Narator (0:15–1:00):**
```text
Esa llamada no la contestó una persona.
La contestó Ximena, recepcionista con IA.
Y el nombre se lo eliges tú.
Resuelve precios, horarios y seguros,
solo con la información de tu consultorio.
Pregunta el motivo y detecta urgencias.
¿Solo llamó para preguntar precios?
Ximena le propone un horario para venir.
Y aparta la cita en tu Google Calendar.
Al instante te llega a tu celular,
con nombre, teléfono, motivo y hora.
De día, de noche o en domingo:
ninguna llamada se queda sin contestar.
Agenda veinticuatro siete.
Habla con Ximena ahora, gratis.
```

Variante pentru cadrele #12–13 (încurajează programarea):
- „¿Lo está pensando?” / „Ximena le aparta un horario, para que no lo pierda.”
- „No solo da información:” / „invita a cada paciente a agendar.”

De verificat înainte de voce:
- „Consultorio Dental Sonrisa” e un nume inventat; se pune cel din demo-ul real.
- „Gratis” în CTA doar dacă demo-ul chiar e gratuit și fără cont.
- „Ninguna llamada se queda sin contestar” doar dacă Ximena poate răspunde și la mai multe apeluri deodată.

## Producție (Remotion)

Tot video-ul e un proiect Remotion (React → MP4), în `video/`:

- câte o componentă pe cadru, 3 s = 90 de cadre la 30 fps, 1080×1920
- cadrele 3D LOCAL cu `@remotion/three`, un singur `ThreeCanvas` activ odată (altfel crapă WebGL la randare)
- cadrele LOCAL (notificare, calendar, rulou cu nume, logo, card final) ca HTML/CSS normal, cu fontul și culorile site-ului
- clipurile stock sau AI intră cu `<OffthreadVideo>`, iar audio-ul cu `<Audio>`: apelul cu Ximena, naratorul, muzica
- duratele cadrelor se potrivesc după fișierele audio primite (`audioConfig.ts`)
- subtitrări arse în imagine, cuvânt cu cuvânt
- randare: `npx remotion render`

## Voce

Vocile le face clientul după textul de mai sus și le trimite ca fișiere.

- **Narator:** voce masculină es-MX, ideal un fișier pe rând (sau un singur fișier, pe care îl tăiem noi).
- **Ximena:** apelul real din demo (sau refăcut cu vocea ei reală), cu pacientul inclus.

## Ce lipsește

- Fișierele audio: narator + apelul cu Ximena.
- Adresa paginii demo, pentru cardul final.
- Alegerea pentru cadrele AI: le generezi tu cu un tool la alegere și mi le trimiți, sau le fac eu local (3D Three.js + stock).
