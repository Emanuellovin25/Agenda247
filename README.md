# Agenda24/7 · site de prezentare

Pagină statică (HTML/CSS/JS, fără build) pentru Agenda24/7, recepționera AI „Ximena” pentru cabinete dentare din Mexic. Tot textul e în spaniolă mexicană.

## Rulare locală

Orice server static din acest folder, de exemplu:

```bash
npx serve .
```

Apoi deschide `index.html`. Pagina nu merge din `file://`, pentru că modulele JS au nevoie de http.

## Demo-ul live (`/demo`)

`demo.html` e telefonul simulat din demo-urile clinicilor: butonul verde pornește un apel WebRTC cu Ximena (agentul master dentar din VOICE AI, cu clinica fictivă „Sonrisa Clara Dental”). Tokenul vine din aplicația VOICE AI: `vercel.json` face rewrite de la `/api/ximena-token` la `https://voice-ai-steel-tau.vercel.app/api/site-demo/token`, deci pagina rămâne pe site. Local (`npx serve`) rewrite-ul nu există: apelul merge doar pe Vercel; ecranele se pot vedea cu `demo?phone=ringing|live|ended`.

## Placeholdere de completat

Toate sunt în `site-config.js`, într-un singur loc:

| Câmp | Ce e | Până se completează |
| --- | --- | --- |
| `demoUrl` | pagina demo-ului live „Habla con Ximena” (meniu, hero, butoanele de sub video și de la final) | `/demo` — pagina `demo.html` de pe site |
| `whatsapp` | numărul de WhatsApp, doar cifre, cu prefix de țară (ex. `5215512345678`) | `https://wa.me/` fără număr |
| `email` | adresa de contact din subsol | `hola@agenda247.example` |
| `price` | textul de preț din întrebarea „¿Cuánto cuesta?” | „Una mensualidad fija por consultorio. Escríbenos por WhatsApp…” |

Tot de completat:

- **Domeniul canonic.** În `index.html` e `<link rel="canonical">` comentat; trebuie pus domeniul final, iar `og:url` adăugat.
- **`share.jpg`.** Acum e o captură a hero-ului; se poate înlocui cu o imagine de 1200×630.
- **Fotografia din secțiunea „Llamadas perdidas”.** Fațada unui cabinet „DENTISTA” din Dolores Hidalgo, Guanajuato: `assets/img/photo-mx-dentista*.jpg`, de Juan Carlos Fonseca Mata pe Wikimedia Commons, CC BY-SA 4.0 (creditul e în `credits.html`). Se poate înlocui cu o fotografie proprie.
- **Datele din machetele UI sunt ilustrative, nu reale:** prețurile $700 și $3,500, numerele mascate („55 ···· 3381”) și inițialele pacienților.
