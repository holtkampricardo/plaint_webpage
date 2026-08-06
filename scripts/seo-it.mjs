/** Italian SEO content for Planit content pages. */

export const featureTruthIt = `
<div class="feature-truth">
  <p><strong>Cosa offre Planit oggi:</strong> piani, sondaggi su date/luoghi, attività, spese e saldi, inviti (codice, link o QR), chat del piano, permessi, condivisione modello, calendario, MIA e notifiche sul dispositivo.</p>
</div>
`;

const commonRelatedIt = [
  { href: 'organizar-viaje-con-amigos/', title: 'Organizzare un viaggio con amici', desc: "Dall'idea all'itinerario senza caos" },
  { href: 'dividir-gastos/', title: 'Dividere le spese', desc: 'Chi ha pagato cosa e come saldare' },
  { href: 'encuestas-fechas/', title: 'Sondaggi sulle date', desc: 'Allineare il calendario del gruppo' },
  { href: 'mia-asistente-ia/', title: 'MIA · Assistente IA', desc: 'Costruire il piano più in fretta' },
];

export const miaDemoIt = {
  note: 'Demo illustrativa · nulla viene inviato ai server',
  placeholder: 'es. Crea un piano per un weekend al mare',
  send: 'Invia',
  greeting: 'Ciao! Sono MIA (demo). Scegli un suggerimento o scrivi qualcosa come faresti nell\'app.',
  actionsLabel: "Esempi di azioni (nell'app le confermi):",
  chips: { playa: 'Weekend al mare', cumple: 'Cena di compleanno', viaje: 'Viaggio con sondaggi' },
  demos: {
    playa: {
      user: 'Crea un piano per un weekend al mare',
      reply: 'Fatto! Propongo il piano «Weekend al mare». Lascio sondaggi aperti per le date (15–17 ago / 22–24 ago) e il luogo (Sitges / Valencia). Attività di esempio: arrivo e check-in, paella, passeggiata al tramonto. Puoi modificare tutto prima di invitare il gruppo.',
      actions: ['Crea piano', 'Sondaggio date', 'Sondaggio luogo', '3 attività'],
    },
    cumple: {
      user: 'Organizza una cena di compleanno',
      reply: 'Imposto «Cena di compleanno» con opzioni di giorno (ven/sab) e di luogo (casa / ristorante in centro). Aggiungo un\'attività «Regalo di gruppo» e una spesa di esempio «Torta» così potete dividerla dopo. Il gruppo vota; tu chiudi la decisione.',
      actions: ['Crea piano', 'Sondaggio date', 'Sondaggio luogo', 'Attività', 'Spesa di esempio'],
    },
    viaje: {
      user: 'Pianifica un viaggio con sondaggi su luogo e date',
      reply: 'Creo «Viaggio con amici» senza data o destinazione fissa: diverse opzioni da votare per luogo e intervallo di date, più 2–3 attività vuote da compilare (visita, cena, treno). Nessuno impone — decide il gruppo.',
      actions: ['Crea piano', 'Sondaggio date', 'Sondaggio luogo', 'Attività'],
    },
  },
};

export const pagesIt = {
  soporte: {
    title: 'Assistenza Planit — Aiuto e contatti | getplanit.app',
    description:
      "Assistenza Planit: domande frequenti sull'app e sulla lista d'attesa. Contatto hello@getplanit.app · Buildit Labs.",
    h1: 'Assistenza Planit',
    lede: "Domande sulla lista d'attesa o su cosa fa l'app? Risposte chiare e come contattarci.",
    eyebrow: 'Aiuto',
    bodyHtml: `
${featureTruthIt}
<h2>Contatti</h2>
<p>Scrivici a <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. Cerchiamo di rispondere entro un tempo ragionevole (obiettivo interno: 48 ore lavorative).</p>
<h2>Stato del prodotto</h2>
<p>Planit è in sviluppo. Questo sito è la lista d'attesa per il lancio su <strong>iOS e Android</strong>. Non c'è ancora un link App Store / Google Play.</p>
<h2>Privacy e termini</h2>
<ul>
<li><a href="../privacidad/">Informativa sulla privacy</a></li>
<li><a href="../terminos/">Termini e condizioni</a></li>
<li><a href="../aviso-legal/">Note legali</a></li>
<li><a href="../cookies/">Politica sui cookie</a></li>
</ul>
<h2>Guide utili</h2>
<ul>
<li><a href="../que-es-planit/">Cos'è Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Organizzare un viaggio con amici</a></li>
<li><a href="../mia-asistente-ia/">Come aiuta MIA</a></li>
</ul>
`,
    faq: [
      {
        q: "Come mi iscrivo alla lista d'attesa?",
        a: 'Su getplanit.app, nella sezione «Avvisami»: lascia la tua email e accetta i termini e la privacy.',
      },
      {
        q: "Quando viene lanciata l'app?",
        a: "Quando sarà pronta su App Store e Google Play. Ti invieremo un'email se sei in lista.",
      },
      {
        q: "Come cancello i miei dati dalla lista d'attesa?",
        a: 'Invia un\'email a hello@getplanit.app chiedendo di cancellarti o rimuovere la tua email.',
      },
      {
        q: "L'app è gratuita?",
        a: "Sì al lancio. Un eventuale futuro piano a pagamento non bloccherà l'ingresso in un piano, il voto o la consultazione dei debiti.",
      },
    ],
    related: commonRelatedIt,
  },

  'organizar-despedida': {
    title: "Organizzare un addio al celibato/nubilato con gli amici | Planit",
    description:
      "Organizza un addio al celibato o al nubilato con gli amici: vota date e luogo, pianifica attività, dividi le spese e invita con QR. Planit.",
    h1: 'Organizzare un addio senza perdersi nella chat di gruppo',
    lede: "Date, luogo, programma della giornata e conti di Airbnb o cena — fuori dal filo infinito di WhatsApp.",
    eyebrow: "Caso d'uso",
    bodyHtml: `
${featureTruthIt}
<p>Un addio al celibato/nubilato è un piano di gruppo con molte decisioni. In Planit puoi:</p>
<ul>
<li><strong>Sondaggi</strong> per data e luogo finché non li chiudi</li>
<li><strong>Attività</strong> per la giornata (brunch, attività, cena…)</li>
<li><strong>Spese condivise</strong> e saldi alla fine</li>
<li><strong>Invitare</strong> con link, codice o QR</li>
<li><strong>Chat del piano</strong> per ciò che non rientra in un sondaggio</li>
<li>Opzionale: chiedere a <strong>MIA</strong> una bozza di piano e modificarla</li>
</ul>
<p>Non vendiamo pacchetti o prenotazioni: tu organizzi; Planit centralizza il piano.</p>
`,
    faq: [
      {
        q: 'Funziona sia per addii al celibato che al nubilato?',
        a: 'Sì. Stesso flusso: piano privato con il tuo gruppo, sondaggi, attività e spese.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Prova la demo di MIA', desc: 'Bozza di piano in pochi secondi' },
      { href: 'organizar-finde/', title: 'Organizzare un weekend', desc: 'Gita breve' },
      ...commonRelatedIt.slice(0, 2),
    ],
  },

  'organizar-quedada': {
    title: "App per organizzare ritrovi con gli amici | Planit",
    description:
      'Organizza ritrovi con gli amici: vota giorno e luogo, invita con link o QR e dividi le spese se serve. Meno caos di un altro gruppo WhatsApp.',
    h1: 'Organizzare un ritrovo (per davvero)',
    lede: 'Un piano, le persone giuste, data e luogo fissati. Niente più chat di gruppo eterna.',
    eyebrow: "Caso d'uso",
    bodyHtml: `
${featureTruthIt}
<p>Per un tipico ritrovo in Planit:</p>
<ol>
<li>Crea il piano (o chiedi a MIA).</li>
<li>Proponi opzioni di data/luogo e il gruppo vota.</li>
<li>Chiudi la decisione.</li>
<li>Se c'è una cena o dei biglietti, registra le spese e saldate i conti.</li>
</ol>
<p>Ideale per cene, giochi, aperitivi dopo il lavoro o «ci vediamo questo weekend?».</p>
`,
    faq: [
      {
        q: 'Serve anche solo per un aperitivo?',
        a: "Se siete in due e siete già d'accordo, no. Se siete in tanti e non fissate mai un giorno, sì, aiuta.",
      },
    ],
    related: commonRelatedIt,
  },

  'organizar-finde': {
    title: 'Organizzare un weekend o un ponte con gli amici | Planit',
    description:
      'Organizza un weekend o un ponte con gli amici: sondaggi sulle date, attività, spese di alloggio e inviti. Planit.',
    h1: 'Organizzare un weekend o un ponte con gli amici',
    lede: "Blocca il ponte, il luogo e il programma del sabato — e non lasciare i conti della domenica su WhatsApp.",
    eyebrow: "Caso d'uso",
    bodyHtml: `
${featureTruthIt}
<p>Un weekend di gruppo di solito mescola alloggio, pasti e piani. In Planit tutto vive insieme:</p>
<ul>
<li>Sondaggio sulle date per il ponte</li>
<li>Attività per giorno</li>
<li>Spese di appartamento/Airbnb e cena</li>
<li>Invita il resto del gruppo con QR o link</li>
</ul>
<p>Prova la <a href="../mia-asistente-ia/">demo di MIA</a> con «weekend al mare» — nell'app crea una bozza con opzioni da votare.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Viaggio più lungo', desc: 'Stessa logica, più giorni' },
      { href: 'organizar-despedida/', title: "Festa d'addio", desc: 'Weekend con più logistica' },
      ...commonRelatedIt.slice(1, 3),
    ],
  },

  'mia-asistente-ia': {
    title: "MIA — L'assistente IA di Planit | Demo",
    description:
      "MIA è l'assistente IA di Planit: ti aiuta a creare un piano con sondaggi su date/luoghi, attività e spese. Prova una demo illustrativa nel browser.",
    h1: 'MIA, la scorciatoia per costruire il piano',
    lede: "Nell'app, MIA propone una bozza (piano, opzioni da votare, attività, spese). Tu rivedi e confermi. Ecco una demo illustrativa.",
    eyebrow: 'Assistente IA',
    bodyHtml: `
${featureTruthIt}
<p><strong>Cosa fa davvero MIA nell'app:</strong></p>
<ul>
<li>Creare un nuovo piano con titolo e descrizione</li>
<li>Proporre <strong>opzioni di data e luogo</strong> da votare per il gruppo (non chiude la decisione da sola)</li>
<li>Suggerire <strong>attività</strong> e <strong>spese</strong> di esempio</li>
<li>Aiutare a modificare un piano aperto (aggiungere attività o spesa)</li>
<li>Dettatura vocale (microfono) quando la usi da cellulare</li>
</ul>
<p><strong>Cosa non è:</strong> non prenota hotel, non paga al posto tuo, non organizza con sconosciuti. È una scorciatoia; a decidere è sempre il gruppo.</p>
<p>Di seguito: <strong>demo nel browser</strong> con risposte di esempio (non chiama una vera IA; nell'app usa il modello e tu confermi le azioni).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">${miaDemoIt.note}</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="${miaDemoIt.placeholder}" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">${miaDemoIt.send}</button>
  </div>
</div>
`,
    faq: [
      {
        q: "La demo è la stessa IA che c'è nell'app?",
        a: "No. Qui vedi esempi fissi per capire il flusso. Nell'app MIA genera proposte reali che accetti o modifichi prima di salvare.",
      },
      {
        q: 'MIA sceglie la data da sola?',
        a: 'No. Propone opzioni di sondaggio; il gruppo vota e qualcuno chiude la decisione in Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Organizzare un weekend', desc: "Caso d'uso tipico di MIA" },
      { href: 'encuestas-fechas/', title: 'Sondaggi', desc: 'Su cosa vota il gruppo dopo' },
      ...commonRelatedIt.slice(0, 2),
    ],
  },

  'que-es-planit': {
    title: "Cos'è Planit — App per organizzare piani con gli amici",
    description:
      "Planit è l'app per organizzare piani privati con gli amici: votare date e luoghi, attività, spese condivise, chat e IA (MIA). Niente marketplace né sconosciuti.",
    h1: "Cos'è Planit",
    lede: "Planit è il sistema operativo del piano di gruppo: toglie date, luoghi, attività e spese dal caos di WhatsApp e li mette in un unico posto.",
    eyebrow: 'Definizione',
    bodyHtml: `
${featureTruthIt}
<p><strong>Planit</strong> è un'app mobile (iOS e Android, in arrivo) di <strong>Buildit Labs</strong> per organizzare <strong>piani privati con la tua gente</strong>: viaggi, ritrovi, feste, cene o addii al celibato/nubilato.</p>
<p>Non è un social per conoscere persone né una mappa di piani pubblici. È per <strong>la tua compagnia</strong>: inviti, voti, organizzi e saldi i conti.</p>
<h2>Cosa è incluso (nell'app oggi)</h2>
<ul>
<li>Sondaggi su date e luoghi con chiusura della decisione</li>
<li>Attività del piano</li>
<li>Spese condivise e saldi («chi deve a chi»)</li>
<li>Inviti tramite codice, link o QR</li>
<li>Chat del piano</li>
<li>Permessi / ruoli</li>
<li>Condividere un modello di piano</li>
<li>Esportare le attività nel calendario del telefono</li>
<li>Assistente MIA (IA) per costruire o modificare il piano più in fretta</li>
<li>Notifiche sul dispositivo</li>
</ul>
`,
    faq: [
      {
        q: 'Planit è gratuito?',
        a: "Sì al lancio. C'è una lista d'attesa e, in seguito, un possibile piano a pagamento che non bloccherà l'ingresso, il voto o la consultazione dei debiti.",
      },
      {
        q: 'Sostituisce WhatsApp?',
        a: "No. È dove vive il piano. WhatsApp resta il ponte per avvisare il gruppo.",
      },
    ],
    related: commonRelatedIt,
  },

  'organizar-planes-con-amigos': {
    title: 'App per organizzare piani con gli amici | Planit',
    description:
      "Organizza piani con gli amici senza fili di discussione infiniti: vota date e luoghi, dividi le spese, invita con QR e tieni tutto il piano in un unico posto. Lista d'attesa Planit.",
    h1: 'Organizzare piani con gli amici senza caos',
    lede: "Cene, feste, ponti o ritrovi: smetti di rincorrere il gruppo in chat. Con Planit il piano ha un responsabile, sondaggi e conti chiari.",
    eyebrow: "Caso d'uso",
    bodyHtml: `
<p>Organizzare un piano con gli amici di solito muore nel gruppo WhatsApp: le date si mescolano ai meme, nessuno conferma e chi organizza si esaurisce.</p>
<h2>Come Planit lo risolve</h2>
<ol>
<li><strong>Crea il piano</strong> con un titolo e ciò che già sai.</li>
<li><strong>Invita</strong> con link, codice o QR.</li>
<li><strong>Vota</strong> data e luogo finché non chiudi la decisione.</li>
<li><strong>Aggiungi attività e spese</strong> man mano che il piano procede.</li>
</ol>
<h2>Ottimo per</h2>
<ul>
<li>Ritrovi e cene di gruppo</li>
<li>Feste e compleanni</li>
<li>Ponti e weekend</li>
<li>Qualsiasi piano in cui bisogna decidere e dividere</li>
</ul>
<p>Se cerchi un <a href="../organizar-viaje-con-amigos/">viaggio di gruppo</a>, va bene anche questo: stesso flusso, più profondità in attività e spese.</p>
`,
    faq: [
      {
        q: "Tutti devono installare l'app?",
        a: "Per partecipare al piano, sì. Il link di invito è il modo più veloce per far entrare il gruppo.",
      },
      {
        q: 'È solo per i viaggi?',
        a: 'No. Funziona per qualsiasi piano con gli amici: ritrovi, feste, cene o gite.',
      },
    ],
    related: commonRelatedIt,
  },

  'organizar-viaje-con-amigos': {
    title: "Come organizzare un viaggio con gli amici | App Planit",
    description:
      "Organizza un viaggio con gli amici: vota destinazione e date, costruisci l'itinerario, dividi le spese e salda i conti. Alternativa a WhatsApp + Excel. Planit.",
    h1: 'Organizzare un viaggio con gli amici, per davvero',
    lede: "Proponi opzioni, vota, blocca le date, aggiungi attività e dividi l'Airbnb senza drammi. Tutto fuori dal filo infinito.",
    eyebrow: 'Viaggi di gruppo',
    bodyHtml: `
<p>Il problema non è «trovare hotel». È <strong>allineare 6-10 persone</strong>, non perdere le prenotazioni in chat e sapere chi ha pagato cosa al ritorno.</p>
<h2>Passo dopo passo con Planit</h2>
<ol>
<li>Crea il viaggio e condividi il link con il gruppo.</li>
<li>Apri sondaggi su destinazione e date finché non li chiudi.</li>
<li>Aggiungi attività (voli, visite, cene) con responsabili.</li>
<li>Registra le spese condivise e controlla i saldi.</li>
<li>Salda i conti quando avete finito.</li>
</ol>
<h2>Perché WhatsApp non basta</h2>
<p>In chat si mescolano meme, screenshot di Booking e «il 15 non posso». Planit separa <strong>decidere</strong>, <strong>organizzare</strong> e <strong>pagare</strong>.</p>
<p>Guida completa: <a href="../blog/como-organizar-viaje-con-amigos/">come organizzare un viaggio con gli amici passo dopo passo</a>.</p>
`,
    faq: [
      {
        q: 'Planit prenota hotel o voli?',
        a: 'No. Prenoti dove vuoi; Planit centralizza il piano, le decisioni e le spese di gruppo.',
      },
      {
        q: 'Posso copiare un piano da un altro viaggio?',
        a: 'Sì: i modelli/la condivisione di piani servono proprio a riutilizzare gite riuscite.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Guida passo dopo passo', desc: 'Metodo completo per il viaggio di gruppo' },
      { href: 'dividir-gastos/', title: 'Dividere le spese di viaggio', desc: 'Saldare senza imbarazzo' },
      { href: 'alternativa-a-tricount/', title: 'Più di Tricount', desc: 'Spese + piano + sondaggi' },
      { href: 'encuestas-fechas/', title: 'Allineare le date', desc: 'Sondaggi che chiudono le decisioni' },
    ],
  },

  'dividir-gastos': {
    title: 'Dividere le spese tra amici e in viaggio | Planit',
    description:
      'App per dividere le spese di viaggio e del piano con gli amici: registra chi ha pagato, vedi i saldi e salda i conti. Alternativa a Tricount o Splitwise da soli.',
    h1: 'Dividere le spese senza imbarazzo',
    lede: 'Alloggio, cene, biglietti e benzina: registra i pagamenti, vedi chi deve a chi e chiudi il piano con conti chiari.',
    eyebrow: 'Spese condivise',
    bodyHtml: `
<p>Le app di sole spese risolvono i soldi, ma non il piano. Planit combina <strong>organizzazione + saldo</strong> nello stesso posto dove già votate e vi ritrovate.</p>
<h2>Cosa puoi fare</h2>
<ul>
<li>Aggiungere spese con pagatore e partecipanti</li>
<li>Vedere i saldi («ti devo / mi devono»)</li>
<li>Saldare i conti alla fine del viaggio o del ritrovo</li>
</ul>
<h2>Provalo gratis sul web</h2>
<p>Mentre l'app non è ancora lanciata, usa il <a href="../herramientas/quien-debe-a-quien/">calcolatore chi deve a chi</a>.</p>
<table>
<thead><tr><th></th><th>Solo Tricount / Splitwise</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Dividere le spese</td><td>Sì</td><td>Sì</td></tr>
<tr><td>Votare date / luogo</td><td>No</td><td>Sì</td></tr>
<tr><td>Pianificare l'itinerario</td><td>No</td><td>Sì</td></tr>
<tr><td>Chat del piano</td><td>No</td><td>Sì</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: 'Planit gestisce i pagamenti bancari?',
        a: 'Non gestisce pagamenti bancari. Calcola i saldi in modo che tu saldi con bonifico, Venmo o come preferisci.',
      },
      {
        q: 'È un\'alternativa a Tricount?',
        a: "Se ti servono solo le spese, Tricount basta. Se organizzi anche il viaggio o il ritrovo, Planit evita un'altra app separata.",
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternativa a Tricount', desc: 'Quando Planit ha senso' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calcolatore web', desc: 'Saldi senza installare nulla' },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Guida alle spese', desc: 'Metodo equo in gruppo' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viaggio con amici', desc: 'Il contesto completo' },
    ],
  },

  'encuestas-fechas': {
    title: 'Sondaggio sulle date con gli amici | Alternativa a Doodle — Planit',
    description:
      "Allinea le date con gli amici senza un altro foglio di calcolo: sondaggi di disponibilità, chiusura della decisione e invito al piano. Alternativa a Doodle pensata per gruppi reali.",
    h1: 'Sondaggi sulle date che si chiudono davvero',
    lede: "Proponi opzioni, vota e blocca la data. Basta rincorrere le persone nel gruppo o sondaggi infiniti.",
    eyebrow: 'Decidere insieme',
    bodyHtml: `
<p>Doodle funziona per votare. Il problema inizia dopo: il piano continua a vivere su WhatsApp. Planit mette il sondaggio <strong>dentro il piano</strong> (luogo, attività, spese).</p>
<h2>Flusso</h2>
<ol>
<li>Chi organizza propone le date (o i luoghi).</li>
<li>Il gruppo vota.</li>
<li>L'opzione vincente viene chiusa.</li>
<li>Continuate nello stesso piano con attività e spese.</li>
</ol>
<p>Strumento web: <a href="../herramientas/encuesta-fechas/">generatore di sondaggio sulle date</a> da condividere su WhatsApp mentre l'app non è ancora lanciata.</p>
`,
    faq: [
      {
        q: 'È meglio di Doodle?',
        a: "Per votare solo un orario, Doodle va bene. Se il voto avvia un viaggio o una festa, Planit evita di cambiare strumento.",
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternativa a Doodle', desc: 'Confronto chiaro' },
      { href: 'herramientas/encuesta-fechas/', title: 'Generatore web', desc: 'Condividi opzioni adesso' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Guida alle date', desc: 'Trucchi per ottenere voti' },
      { href: 'organizar-planes-con-amigos/', title: 'Organizzare piani', desc: "Panoramica" },
    ],
  },

  'planit-vs-whatsapp': {
    title: 'Planit vs WhatsApp per organizzare piani con gli amici',
    description:
      "WhatsApp è chat. Planit è dove vive il piano: sondaggi, attività e spese. Confronto per quando serve più di una chat di gruppo.",
    h1: 'WhatsApp coordina. Planit organizza.',
    lede: "Non sostituiamo la chat: la liberiamo dal lavoro sporco di allineare date, liste e debiti.",
    eyebrow: 'Confronto',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Conversazione</td><td>Eccellente</td><td>Chat del piano (focalizzata)</td></tr>
<tr><td>Votare date / luogo</td><td>Caotico</td><td>Sondaggi con chiusura</td></tr>
<tr><td>Chi deve a chi</td><td>Note perse</td><td>Spese e saldi</td></tr>
<tr><td>Stato del piano</td><td>Bisogna chiedere</td><td>Visibile a tutti</td></tr>
<tr><td>Invitare il gruppo</td><td>Aggiungere alla chat</td><td>Link / QR al piano</td></tr>
</tbody>
</table>
<p>Usa WhatsApp per avvisare («entra nel piano»). Usa Planit perché il piano non si perda tra 200 messaggi.</p>
<p>Leggi anche: <a href="../blog/dejar-de-organizar-por-whatsapp/">smettere di organizzare i piani solo su WhatsApp</a>.</p>
`,
    faq: [
      {
        q: 'Devo far uscire le persone da WhatsApp?',
        a: 'No. Planit coesiste: la chat resta sociale; il piano ha il suo spazio.',
      },
    ],
    related: commonRelatedIt,
  },

  'alternativa-a-doodle': {
    title: 'Alternativa a Doodle per incontrarsi con gli amici | Planit',
    description:
      "Cerchi un'alternativa a Doodle per amici: Planit combina sondaggi sulle date con il piano completo (luogo, spese, attività). Lista d'attesa.",
    h1: 'Alternativa a Doodle (per piani veri)',
    lede: 'Votare uno slot di calendario è solo l\'inizio. Planit continua quando serve organizzare il resto.',
    eyebrow: 'Confronto',
    bodyHtml: `
<p><strong>Doodle</strong> brilla sulla disponibilità. Mostra i suoi limiti quando lo stesso gruppo deve anche scegliere un luogo, dividere le spese o tenere un itinerario.</p>
<h2>Quando usare Planit</h2>
<ul>
<li>Viaggio o gita con gli amici</li>
<li>Addio al celibato/nubilato / festa con più decisioni</li>
<li>Ritrovi ricorrenti in cui è sempre la stessa persona a organizzare</li>
</ul>
<h2>Quando restare su Doodle</h2>
<ul>
<li>Ti serve solo uno slot (riunione unica, lezione, consiglio)</li>
<li>Non ci sono spese condivise né itinerario</li>
</ul>
`,
    faq: [
      {
        q: 'Posso fare solo il sondaggio?',
        a: 'Sì, ma il valore di Planit emerge quando il piano continua dopo il voto.',
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Sondaggi sulle date', desc: 'Come funzionano in Planit' },
      { href: 'herramientas/encuesta-fechas/', title: 'Generatore web', desc: "Mentre l'app non è ancora lanciata" },
      ...commonRelatedIt.slice(0, 2),
    ],
  },

  'alternativa-a-tricount': {
    title: 'Alternativa a Tricount per i viaggi con gli amici | Planit',
    description:
      'Alternativa a Tricount che organizza anche il viaggio: sondaggi, attività e spese in una sola app. Planit per gruppi di amici.',
    h1: 'Alternativa a Tricount (piano incluso)',
    lede: 'Tricount divide i conti. Planit divide i conti e chiude anche date, attività e inviti per lo stesso viaggio.',
    eyebrow: 'Confronto',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Spese e saldi</td><td>Core</td><td>Sì</td></tr>
<tr><td>Multi-valuta</td><td>Solido</td><td>In evoluzione</td></tr>
<tr><td>Organizzare il viaggio</td><td>No</td><td>Sì</td></tr>
<tr><td>Sondaggi</td><td>No</td><td>Sì</td></tr>
</tbody>
</table>
<p>Se usi già Tricount e vuoi solo le spese, non serve cambiare. Se il problema è «tutto il viaggio», Planit evita di concatenare tre app.</p>
`,
    faq: [
      {
        q: 'Importa le spese da Tricount?',
        a: 'Non al lancio. Inizi il piano in Planit oppure registri lì le spese durante il viaggio.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Dividere le spese', desc: 'Dettaglio della funzionalità' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calcolatore', desc: 'Prova a dividere adesso' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viaggio con amici', desc: "Caso d'uso completo" },
      { href: 'alternativa-a-doodle/', title: 'Alternativa a Doodle', desc: 'Il lato date' },
    ],
  },

  'blog/como-organizar-viaje-con-amigos': {
    title: 'Come organizzare un viaggio con gli amici passo dopo passo (2026) | Planit',
    description:
      "Guida per organizzare un viaggio di gruppo: destinazione, date, budget, prenotazioni, itinerario e spese. Metodo chiaro + come aiuta Planit.",
    h1: 'Come organizzare un viaggio con gli amici passo dopo passo',
    lede: 'Un metodo semplice perché il viaggio si faccia davvero: decidere, impegnarsi, organizzare e saldare.',
    eyebrow: 'Guida · Viaggi',
    bodyHtml: `
<p>Aggiornato al 06-08-2026. Pensato per gruppi di amici.</p>
<h2>1. Nomina un organizzatore (o due)</h2>
<p>Senza un responsabile del piano, nessuno spinge. Chi organizza non paga per tutto — tiene solo le fila.</p>
<h2>2. Blocca le date prima della destinazione (o viceversa, ma una cosa alla volta)</h2>
<p>Due variabili aperte insieme uccidono il piano. Usa un <a href="../../encuestas-fechas/">sondaggio sulle date</a> con una scadenza.</p>
<h2>3. Budget a persona</h2>
<p>Concordate un intervallo (alloggio + pasti + divertimento). Evita risentimenti a metà viaggio.</p>
<h2>4. Un solo posto per prenotazioni e piano</h2>
<p>Gli screenshot su WhatsApp si perdono. Centralizza link, orari e responsabili.</p>
<h2>5. Spese dal primo giorno</h2>
<p>Non aspettare l'aeroporto al ritorno. Registra sul momento e <a href="../../dividir-gastos/">salda</a> alla fine.</p>
<h2>6. Flessibile giorno per giorno</h2>
<p>Lascia degli spazi vuoti. L'itinerario perfetto sulla carta è la prima cosa che il gruppo rompe.</p>
`,
    faq: [
      {
        q: 'Qual è una buona dimensione del gruppo?',
        a: '4–8 è di solito il punto ideale. Oltre le 10 persone servono davvero ruoli e sondaggi.',
      },
    ],
    related: commonRelatedIt,
  },

  'blog/como-repartir-gastos-viaje': {
    title: 'Come dividere le spese di viaggio con gli amici | Planit',
    description:
      'Come dividere in modo equo le spese di viaggio in gruppo: cosa condividere, come registrare e come saldare senza imbarazzo.',
    h1: 'Come dividere le spese di viaggio con gli amici',
    lede: 'Regole chiare + registrazione continua = zero drammi al ritorno.',
    eyebrow: 'Guida · Spese',
    bodyHtml: `
<h2>Concordate cosa è condiviso</h2>
<p>Airbnb sì, gusti personali no (salvo diverso accordo del gruppo).</p>
<h2>Una sola persona non deve anticipare tutto</h2>
<p>Alternate i pagamenti grandi o saldate sul momento.</p>
<h2>Registra mentre è fresco</h2>
<p>Foto della ricevuta + importo lo stesso giorno. La memoria collettiva è una pessima contabile.</p>
<h2>Saldo semplice</h2>
<p>Alla fine, riducete al minimo i bonifici: A deve a B, C è pari, ecc. Prova il <a href="../../herramientas/quien-debe-a-quien/">calcolatore</a>.</p>
`,
    faq: [],
    related: commonRelatedIt,
  },

  'blog/como-cuadrar-fechas-con-amigos': {
    title: 'Come allineare le date con gli amici (senza morirci dietro)',
    description:
      'Trucchi per far funzionare il sondaggio sulle date: scadenze, poche opzioni e chiusura. Alternativa pratica ai Doodle infiniti.',
    h1: 'Come allineare le date con gli amici',
    lede: "Meno opzioni, scadenza chiara e qualcuno che chiude. È così che le persone votano davvero.",
    eyebrow: 'Guida · Date',
    bodyHtml: `
<ul>
<li>Massimo 3–5 opzioni</li>
<li>Scadenza per il voto (48–72 h)</li>
<li>Chi organizza chiude anche senza unanimità</li>
<li>Dopo il voto, il piano resta nello stesso posto</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Genera un sondaggio</a> oppure usa <a href="../../encuestas-fechas/">Planit</a> quando sarà disponibile.</p>
`,
    faq: [],
    related: commonRelatedIt,
  },

  'blog/dejar-de-organizar-por-whatsapp': {
    title: 'Smettere di organizzare i piani solo su WhatsApp',
    description:
      'I segnali che il gruppo WhatsApp non basta più per viaggi o ritrovi, e cosa mettere al suo posto.',
    h1: 'Smettere di organizzare i piani solo su WhatsApp',
    lede: 'La chat è perfetta per parlare. È pessima come database del piano.',
    eyebrow: 'Guida · Abitudini',
    bodyHtml: `
<h2>Segnali di allarme</h2>
<ul>
<li>Chiedi di nuovo la stessa cosa ogni settimana</li>
<li>Le decisioni si perdono in cima</li>
<li>Le spese vivono in appunti sparsi</li>
<li>Chi organizza è esaurito</li>
</ul>
<p>Confronto: <a href="../../planit-vs-whatsapp/">Planit vs WhatsApp</a>.</p>
`,
    faq: [],
    related: commonRelatedIt,
  },
};

export const blogIndexIt = {
  title: 'Guide per organizzare piani e viaggi con gli amici | Planit',
  description:
    'Blog di Planit: come organizzare viaggi di gruppo, dividere le spese, allineare le date e lasciarsi alle spalle il caos di WhatsApp.',
  h1: 'Guide Planit',
  lede: "Contenuti pratici per chi organizza il gruppo.",
  eyebrow: 'Blog',
  bodyHtml: `
<p>Guide pratiche per organizzare piani e viaggi con gli amici — senza fronzoli da influencer.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>Come organizzare un viaggio con gli amici</strong><span>Passo dopo passo dall'idea al saldo dei conti</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>Come dividere le spese di viaggio</strong><span>Metodo equo senza imbarazzo</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>Come allineare le date con gli amici</strong><span>Perché il sondaggio non muoia</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Smettere di organizzare su WhatsApp</strong><span>Quando la chat non basta più</span></a>
</div>
`,
  faq: [],
  related: [],
};

export const toolsIt = {
  'herramientas/quien-debe-a-quien': {
    title: 'Calcolatore chi deve a chi — dividere le spese | Planit',
    description:
      'Calcolatore gratuito per vedere chi deve a chi in un viaggio o piano con gli amici. Senza registrazione. Creato da Planit.',
    h1: 'Chi deve a chi',
    lede: 'Aggiungi quanto ha pagato ciascuna persona. Mostriamo saldi e bonifici minimi.',
    eyebrow: 'Strumento gratuito',
    bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Nome</label>
      <input id="person-name" type="text" placeholder="Alex" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Pagato (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Aggiungi</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Calcola</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>Vuoi averlo nel viaggio, con sondaggi e itinerario? <a href="../../dividir-gastos/">Guarda come Planit divide le spese</a>.</p>
`,
    faq: [
      {
        q: 'Conservate questi dati?',
        a: 'No. Tutto avviene nel tuo browser. Non inviamo importi a nessun server.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Dividere le spese in Planit', desc: "La versione nell'app" },
      { href: 'alternativa-a-tricount/', title: 'Vs Tricount', desc: 'Confronto' },
    ],
  },

  'herramientas/encuesta-fechas': {
    title: 'Generatore di sondaggio sulle date per amici | Planit',
    description:
      'Crea un messaggio di sondaggio sulle date per WhatsApp in pochi secondi. Alternativa rapida a Doodle mentre Planit non è ancora lanciato.',
    h1: 'Generatore di sondaggio sulle date',
    lede: 'Inserisci il piano e le opzioni. Copia un messaggio pronto per il gruppo.',
    eyebrow: 'Strumento gratuito',
    bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Nome del piano</label>
  <input id="poll-title" type="text" placeholder="Ponte a Valencia">
  <label for="poll-options">Opzioni (una per riga)</label>
  <textarea id="poll-options" rows="5" placeholder="12–15 mar&#10;19–22 mar&#10;2–5 apr"></textarea>
  <label for="poll-deadline">Scadenza per il voto (opzionale)</label>
  <input id="poll-deadline" type="text" placeholder="Venerdì alle 20:00">
  <button type="button" class="btn-primary" id="build-poll">Genera messaggio</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copia</button>
</div>
<p>Quando Planit sarà online, il sondaggio vivrà <a href="../../encuestas-fechas/">dentro il piano</a> con una vera chiusura — non solo un messaggio.</p>
`,
    faq: [],
    related: [
      { href: 'encuestas-fechas/', title: 'Sondaggi in Planit', desc: 'Prodotto completo' },
      { href: 'alternativa-a-doodle/', title: 'Vs Doodle', desc: 'Confronto' },
    ],
  },

  'herramientas/mensaje-whatsapp': {
    title: 'Generatore di messaggi WhatsApp per invitare al piano | Planit',
    description:
      "Crea un messaggio pronto per WhatsApp e invita il tuo gruppo a organizzare il piano in Planit (link, codice o QR quando avrai l'app).",
    h1: 'Messaggio WhatsApp per invitare al piano',
    lede: 'WhatsApp avvisa. Planit organizza. Copia un testo chiaro per il gruppo.',
    eyebrow: 'Strumento gratuito',
    bodyHtml: `
${featureTruthIt}
<p>Nell'app inviti con <strong>link, codice o QR</strong>. Nel frattempo, questo generatore ti dà un messaggio pulito per la chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Nome del piano</label>
  <input id="wa-plan" type="text" placeholder="Ponte a Valencia">
  <label for="wa-detail">Dettaglio opzionale</label>
  <input id="wa-detail" type="text" placeholder="Votiamo le date lì e dividiamo le spese">
  <label for="wa-link">Link o codice (se lo hai)</label>
  <input id="wa-link" type="text" placeholder="https://… o codice ABC123">
  <button type="button" class="btn-primary" id="wa-build">Genera messaggio</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copia</button>
</div>
`,
    faq: [
      {
        q: 'Questo invia il messaggio automaticamente?',
        a: "No. Genera solo il testo; lo incolli tu su WhatsApp. Nell'app, la condivisione nativa fa lo stesso con il vero link del piano.",
      },
    ],
    related: [
      { href: 'planit-vs-whatsapp/', title: 'Planit vs WhatsApp', desc: 'Perché la chat non basta' },
      { href: 'organizar-quedada/', title: 'Organizzare un ritrovo', desc: "Caso d'uso" },
    ],
  },
};
