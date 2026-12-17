export const phone = '+393343063582';
export const email = 'info@transferturino.it';
export const whatsapp = 'https://wa.me/' + phone.slice(1);
export const christmas = (import.meta.env.PUBLIC_SITE_THEME ?? 'natale') === 'natale';
export const requestUrl = (choice: string) => '/contatti/?servizio=' + encodeURIComponent(choice) + '#preventivo';

export const services = [
  { slug: 'transfer-aeroporto', title: 'Transfer aeroporto', subtitle: 'Da e per Bari-Palese', intro: 'Dagli arrivi di Bari-Palese alla porta del tuo hotel, con un autista che segue il tuo volo.', heading: 'Dopo il ritiro bagagli', body: 'Comunica il numero del volo quando chiedi il preventivo. Il conducente verifica l’atterraggio e ti attende agli arrivi con un cartello nominativo.', items: ['Collegamenti per Bari centro, porto e stazione', 'Transfer verso Matera, la Valle d’Itria e il Salento', 'Seggiolino per bambini su richiesta'] },
  { slug: 'tour-escursioni', title: 'Tour ed escursioni', subtitle: 'Puglia e Basilicata', intro: 'Parti dal tuo alloggio per una giornata fra i trulli della Valle d’Itria, i Sassi di Matera o le terrazze della costa.', heading: 'Costruisci la tua giornata', body: 'Scegli un itinerario dal catalogo oppure indica le tappe che ti interessano. Concorda con il conducente i tempi di visita e il punto di rientro.', items: ['Partenza dall’hotel o dall’aeroporto', 'Guida turistica certificata su richiesta', 'Soste in masseria e degustazioni da concordare'] },
  { slug: 'eventi-business', title: 'Eventi e business', subtitle: 'Matrimoni, congressi e delegazioni', intro: 'Un unico riferimento per gli spostamenti di sposi, invitati e ospiti aziendali tra aeroporto, hotel e sede dell’evento.', heading: 'Dall’accoglienza al rientro', body: 'Condividi il programma, il numero di ospiti e gli orari. Possiamo organizzare le navette in più turni o tenere una vettura a disposizione durante l’evento.', items: ['Auto con conducente per le tappe del matrimonio', 'Navette per ospiti, relatori e delegazioni', 'Accoglienza negli aeroporti di Bari e Brindisi'] },
  { slug: 'lungo-raggio', title: 'Transfer a lungo raggio', subtitle: 'Da Bari verso tutta Italia', intro: 'Un viaggio privato da indirizzo a indirizzo, anche quando la destinazione è fuori regione.', heading: 'Un percorso concordato prima di partire', body: 'Indica indirizzi, bagagli e soste desiderate. Potrai valutare la proposta per l’intero tragitto prima di confermare il viaggio.', items: ['Bari e Roma, inclusi gli scali della capitale', 'Napoli, porto e Costiera Amalfitana', 'Firenze, Milano e altre destinazioni su richiesta'] },
];

export const tours = [
  ['Trulli e scogliere', 'Alberobello · Monopoli · Polignano a Mare', '8 ore', '3'],
  ['Sassi e Sassi', 'Matera', 'Durata da concordare', '0'],
  ['Trilogia del Salento', 'Ostuni · Lecce · Otranto', 'Durata da concordare', '1'],
  ['Anticoblu', 'Bari · Polignano a Mare', '6 ore', '2'],
  ['Bianco sotterraneo', 'Ostuni · Alberobello · Grotte di Castellana', 'Durata da concordare', '3'],
  ['Pietramare', 'Matera · Castel del Monte · Trani', 'Durata da concordare', '0'],
  ['Impronte del sud', 'Bari · Trani · Matera', '8 ore', '0'],
  ['Terramare', 'Polignano a Mare · Giro in barca · Monopoli', 'Durata da concordare', '2'],
  ['Bellezze pugliesi', 'Polignano a Mare · Alberobello', '6 ore', '3'],
  ['Costa splendida', 'Monopoli · Polignano a Mare', '6 ore', '2'],
  ['Vecchio incanto', 'Bari · Trani', '6 ore', ''],
  ['Bellabianca', 'Ostuni · Alberobello', '6 ore', '1'],
].map(([title, route, duration, image]) => ({ title, route, duration, image }));
