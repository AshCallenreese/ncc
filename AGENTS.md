# Repository Guidelines

## Obiettivo del progetto

Crea `ncc`, il sito web di Transfer Turino, azienda di noleggio con conducente (NCC). Il sito deve permettere ai visitatori di capire quali trasferimenti offre l’azienda e di contattarla o chiedere un preventivo.

Usa [il sito attuale di Transfer Turino](https://www.transferturino.it/) come riferimento per servizi, destinazioni, flotta e recapiti. Organizza i contenuti attorno a home, servizi, flotta, destinazioni, chi siamo e contatti. Dai risalto alle azioni di chiamata, contatto via WhatsApp e richiesta di preventivo.

## Interfaccia mobile-first

Progetta prima per smartphone, poi adatta la stessa interfaccia a tablet e desktop. Su schermi piccoli, usa testi leggibili, una navigazione compatta e pulsanti facili da toccare. Su desktop, sfrutta lo spazio per disporre i contenuti su più colonne dove serve. Ottimizza le immagini e verifica che le pagine si leggano senza scorrimento orizzontale.

## Identità visiva e temi

Usa il blu petrolio `#006591` e il nero come colori aziendali. Definisci un tema base utilizzabile tutto l’anno e centralizza i valori di colori, sfondi e accenti in variabili CSS. Collegale alle utility semantiche di Tailwind con `@theme inline`, in modo che classi come `bg-surface` e `text-accent` si adattino al tema attivo.

Predisponi temi intercambiabili per stagioni e festività, per esempio estate e Natale. Ogni tema può personalizzare accenti, sfondi e decorazioni dalla propria configurazione. Permetti di attivare un tema da un unico punto senza modificare pagine o componenti. Usa il tema base quando non è selezionato un tema stagionale. Controlla contrasto, leggibilità e visibilità dei pulsanti in ogni tema.

## SEO locale e indicizzazione

Ottimizza la home per chi cerca «NCC Bari». Usa la frase in modo naturale nel titolo della pagina e nei testi pertinenti. Come titolo SEO usa `NCC Bari e transfer aeroporto | Transfer Turino`. Come apertura della home usa «Transfer Turino offre un servizio di noleggio con conducente a Bari per trasferimenti da e per l’aeroporto di Bari-Palese, viaggi di lavoro, eventi ed escursioni.» Dedica ai servizi principali pagine con titoli e meta description specifici, destinazioni effettivamente servite e indicazioni per richiedere un preventivo.

Configura `ncctransferturino` come nome del nuovo dominio usando l’estensione effettiva al momento del lancio. Rendi i contenuti principali disponibili nell’HTML, usa link interni navigabili e mantieni gli stessi URL con ogni tema. In produzione, controlla `robots.txt` e verifica che le pagine pubbliche rispondano con `200`, siano prive di `noindex` e abbiano URL canonici sul nuovo dominio.

Al lancio, pubblica `sitemap.xml`, inviala in Google Search Console e richiedi l’indicizzazione della home e delle pagine principali. Monitora lo stato di indicizzazione e le impressioni per «NCC Bari». Se il nuovo sito sostituisce `transferturino.it` e puoi gestire il vecchio dominio, imposta reindirizzamenti `301` da ciascun vecchio URL alla pagina corrispondente.

## Framework, sviluppo e verifica

Usa Tailwind CSS per gli stili e i layout responsive. Il framework consigliato è Astro in modalità statica con TypeScript. Con Astro, integra Tailwind tramite `@tailwindcss/vite` e importa `@import "tailwindcss";` nel foglio di stile globale.

Organizza il progetto in componenti riutilizzabili e contenuti per sezione. Nel README indica la versione del runtime e i comandi effettivi per installare le dipendenze, avviare il sito in locale, eseguire i controlli e generare la build.

Prima di consegnare, verifica su smartphone e desktop la navigazione, i link di contatto, il percorso per richiedere un preventivo e il passaggio dal tema base a un tema stagionale e viceversa.
