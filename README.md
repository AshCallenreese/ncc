# Transfer Turino · NCC Bari

Sito statico Astro e Tailwind CSS. Usa Node.js 24 e npm.

- Installa le dipendenze con `npm ci`.
- Avvia l’ambiente di sviluppo con `npm run dev`.
- Compila con `npm run build` e apri il risultato con `npm run preview`.

Il tema iniziale è Natale. Imposta `PUBLIC_SITE_THEME=base` prima del comando di sviluppo o build per attivare il tema base. Il catalogo dei servizi e i contatti sono in `src/data/travel.ts`. Le immagini del Vito e degli itinerari sono illustrative. Il modulo prepara una richiesta WhatsApp che il visitatore invia dall’app. La pagina contatti offre anche il modulo aziendale esistente.

Per il lancio imposta `SITE_URL` con l’origine HTTPS definitiva e ricompila. La build produrrà URL canonici, sitemap e robots.txt per quel dominio.
