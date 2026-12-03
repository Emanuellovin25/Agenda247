# Agenda24/7 · site de prezentare

Pagină statică (HTML/CSS/JS, fără build) pentru Agenda24/7, recepționera AI „Ximena” pentru cabinete dentare din Mexic. Tot textul e în spaniolă mexicană.

## Rulare locală

Orice server static din acest folder, de exemplu:

```bash
npx serve .
```

Apoi deschide `index.html`. Pagina nu merge din `file://`, pentru că modulele JS au nevoie de http.

## Placeholdere de completat

Toate sunt în `site-config.js`, într-un singur loc:

| Câmp | Ce e | Până se completează |
| --- | --- | --- |
| `demoUrl` | linkul demo-ului live „Escucha a Ximena” (meniu, hero, butonul mare de la final) | `https://demo.agenda247.example/` |
| `whatsapp` | numărul de WhatsApp, doar cifre, cu prefix de țară (ex. `5215512345678`) | `https://wa.me/` fără număr |
| `email` | adresa de contact din subsol | `hola@agenda247.example` |
| `price` | textul de preț din întrebarea „¿Cuánto cuesta?” | „Una mensualidad fija por consultorio. Escríbenos por WhatsApp…” |

Tot de completat:

- **Domeniul canonic.** În `index.html` e `<link rel="canonical">` comentat; trebuie pus domeniul final, iar `og:url` adăugat.
- **`share.jpg`.** Acum e o captură a hero-ului; se poate înlocui cu o imagine de 1200×630.
- **Fotografia din secțiunea „Llamadas perdidas”.** E temporară: `assets/img/photo-f190774262*.jpg`, un dentist în timpul unei proceduri, de pe Wikimedia Commons, CC BY-SA 4.0 (creditul e în `credits.html`). De înlocuit cu o fotografie proprie.
- **Datele din machetele UI sunt ilustrative, nu reale:** prețurile $700 și $3,500, numerele mascate („55 ···· 3381”) și inițialele pacienților.
