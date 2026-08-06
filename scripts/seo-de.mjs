/** German SEO content for Planit content pages. */

export const featureTruthDe = `
<div class="feature-truth">
  <p><strong>Was Planit heute bietet:</strong> Pläne, Termin-/Ortsabstimmungen, Aktivitäten, Ausgaben und Salden, Einladungen (Code, Link oder QR), Plan-Chat, Berechtigungen, Vorlagen teilen, Kalender, MIA und Benachrichtigungen auf dem Gerät.</p>
</div>
`;

const commonRelatedDe = [
  { href: 'organizar-viaje-con-amigos/', title: 'Eine Reise mit Freunden organisieren', desc: 'Von der Idee zur Reiseroute ohne Chaos' },
  { href: 'dividir-gastos/', title: 'Ausgaben teilen', desc: 'Wer hat was bezahlt und wie wird abgerechnet' },
  { href: 'encuestas-fechas/', title: 'Terminabstimmungen', desc: 'Den Gruppenkalender ausrichten' },
  { href: 'mia-asistente-ia/', title: 'MIA · KI-Assistent', desc: 'Den Plan schneller erstellen' },
];

export const miaDemoDe = {
  note: 'Illustrative Demo · nichts wird an Server gesendet',
  placeholder: 'z. B. Erstelle einen Strand-Wochenendplan',
  send: 'Senden',
  greeting: 'Hallo! Ich bin MIA (Demo). Wähle einen Vorschlag oder tippe etwas, wie du es in der App tun würdest.',
  actionsLabel: 'Beispielaktionen (in der App bestätigst du sie):',
  chips: { playa: 'Strand-Wochenende', cumple: 'Geburtstagsessen', viaje: 'Reise mit Abstimmungen' },
  demos: {
    playa: {
      user: 'Erstelle einen Strand-Wochenendplan',
      reply: 'Erledigt! Ich schlage den Plan „Strand-Wochenende“ vor. Ich lasse Abstimmungen offen für Termine (15.–17. Aug. / 22.–24. Aug.) und Ort (Sitges / Valencia). Beispielaktivitäten: Ankunft und Check-in, Paella, Spaziergang bei Sonnenuntergang. Du kannst alles bearbeiten, bevor du die Gruppe einlädst.',
      actions: ['Plan erstellen', 'Terminabstimmung', 'Ortsabstimmung', '3 Aktivitäten'],
    },
    cumple: {
      user: 'Organisiere ein Geburtstagsessen',
      reply: 'Ich richte „Geburtstagsessen“ mit Tagesoptionen (Fr/Sa) und Ortsoptionen (zu Hause / Restaurant in der Innenstadt) ein. Ich füge eine Aktivität „Gruppengeschenk“ und eine Beispielausgabe „Kuchen“ hinzu, damit ihr sie später teilen könnt. Die Gruppe stimmt ab; du schließt die Entscheidung.',
      actions: ['Plan erstellen', 'Terminabstimmung', 'Ortsabstimmung', 'Aktivität', 'Beispielausgabe'],
    },
    viaje: {
      user: 'Plane eine Reise mit Orts- und Terminabstimmungen',
      reply: 'Ich erstelle „Reise mit Freunden“ ohne festen Termin oder Ziel: mehrere Optionen zur Abstimmung über Ort und Zeitraum, plus 2–3 leere Aktivitäten zum Ausfüllen (Besichtigung, Abendessen, Zug). Niemand bestimmt allein — die Gruppe entscheidet.',
      actions: ['Plan erstellen', 'Terminabstimmung', 'Ortsabstimmung', 'Aktivitäten'],
    },
  },
};

export const pagesDe = {
  soporte: {
    title: 'Planit Support — Hilfe & Kontakt | getplanit.app',
    description:
      'Planit Support: FAQ zur App und zur Warteliste. Kontakt hello@getplanit.app · Buildit Labs.',
    h1: 'Planit Support',
    lede: 'Fragen zur Warteliste oder zu den Funktionen der App? Klare Antworten und wie du uns erreichst.',
    eyebrow: 'Hilfe',
    bodyHtml: `
${featureTruthDe}
<h2>Kontakt</h2>
<p>Schreib uns an <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. Wir bemühen uns, innerhalb einer angemessenen Zeit zu antworten (internes Ziel: 48 Werkstunden).</p>
<h2>Produktstatus</h2>
<p>Planit befindet sich in der Entwicklung. Diese Seite ist die Warteliste für den Start auf <strong>iOS und Android</strong>. Es gibt noch keinen App Store / Google Play Link.</p>
<h2>Datenschutz und Bedingungen</h2>
<ul>
<li><a href="../privacidad/">Datenschutzrichtlinie</a></li>
<li><a href="../terminos/">Allgemeine Geschäftsbedingungen</a></li>
<li><a href="../aviso-legal/">Impressum</a></li>
<li><a href="../cookies/">Cookie-Richtlinie</a></li>
</ul>
<h2>Nützliche Anleitungen</h2>
<ul>
<li><a href="../que-es-planit/">Was ist Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Eine Reise mit Freunden organisieren</a></li>
<li><a href="../mia-asistente-ia/">Wie MIA hilft</a></li>
</ul>
`,
    faq: [
      {
        q: 'Wie trete ich der Warteliste bei?',
        a: 'Auf getplanit.app, im Bereich „Benachrichtige mich“: Hinterlasse deine E-Mail und akzeptiere die Bedingungen und den Datenschutz.',
      },
      {
        q: 'Wann startet die App?',
        a: 'Sobald sie im App Store und bei Google Play bereit ist. Wir schicken dir eine E-Mail, wenn du auf der Liste stehst.',
      },
      {
        q: 'Wie lösche ich meine Wartelisten-Daten?',
        a: 'Schreibe eine E-Mail an hello@getplanit.app und bitte um Abmeldung oder Löschung deiner E-Mail-Adresse.',
      },
      {
        q: 'Ist die App kostenlos?',
        a: 'Ja, beim Start. Ein möglicher zukünftiger Bezahlplan wird die Teilnahme an einem Plan, das Abstimmen oder das Einsehen von Schulden nicht blockieren.',
      },
    ],
    related: commonRelatedDe,
  },

  'organizar-despedida': {
    title: 'Einen Junggesellen-/Junggesellinnenabschied mit Freunden organisieren | Planit',
    description:
      'Organisiere einen Junggesellen- oder Junggesellinnenabschied mit Freunden: Termine und Ort abstimmen, Aktivitäten planen, Ausgaben teilen und per QR einladen. Planit.',
    h1: 'Einen Abschied organisieren, ohne sich im Gruppenchat zu verlieren',
    lede: 'Termine, Ort, Tagesplan und Airbnb- oder Abendessenrechnungen — raus aus dem endlosen WhatsApp-Thread.',
    eyebrow: 'Anwendungsfall',
    bodyHtml: `
${featureTruthDe}
<p>Ein Abschied ist ein Gruppenplan mit vielen Entscheidungen. In Planit kannst du:</p>
<ul>
<li><strong>Abstimmungen</strong> für Termin und Ort, bis du sie schließt</li>
<li><strong>Aktivitäten</strong> für den Tag (Brunch, Aktivität, Abendessen…)</li>
<li><strong>Geteilte Ausgaben</strong> und Salden am Ende</li>
<li><strong>Einladen</strong> per Link, Code oder QR</li>
<li><strong>Plan-Chat</strong> für das, was in keine Abstimmung passt</li>
<li>Optional: <strong>MIA</strong> nach einem Planentwurf fragen und ihn bearbeiten</li>
</ul>
<p>Wir verkaufen keine Pakete oder Buchungen: Du organisierst; Planit zentralisiert den Plan.</p>
`,
    faq: [
      {
        q: 'Funktioniert es für Junggesellen- und Junggesellinnenabschiede?',
        a: 'Ja. Gleicher Ablauf: privater Plan mit deiner Gruppe, Abstimmungen, Aktivitäten und Ausgaben.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Die MIA-Demo ausprobieren', desc: 'Planentwurf in Sekunden' },
      { href: 'organizar-finde/', title: 'Ein Wochenende organisieren', desc: 'Kurzer Ausflug' },
      ...commonRelatedDe.slice(0, 2),
    ],
  },

  'organizar-quedada': {
    title: 'App, um sich mit Freunden zu treffen | Planit',
    description:
      'Treffen mit Freunden organisieren: Tag und Ort abstimmen, per Link oder QR einladen und bei Bedarf Ausgaben teilen. Weniger Chaos als noch eine WhatsApp-Gruppe.',
    h1: 'Ein Treffen organisieren (wirklich)',
    lede: 'Ein Plan, die richtigen Leute, Termin und Ort festgelegt. Kein ewiger Gruppenchat.',
    eyebrow: 'Anwendungsfall',
    bodyHtml: `
${featureTruthDe}
<p>Für ein typisches Treffen in Planit:</p>
<ol>
<li>Erstelle den Plan (oder frage MIA).</li>
<li>Schlage Termin-/Ortsoptionen vor und die Gruppe stimmt ab.</li>
<li>Schließe die Entscheidung.</li>
<li>Falls es Abendessen oder Tickets gibt, erfasse Ausgaben und rechne ab.</li>
</ol>
<p>Ideal für Abendessen, Spiele, Feierabendgetränke oder „treffen wir uns dieses Wochenende?“.</p>
`,
    faq: [
      {
        q: 'Brauche ich das nur für ein Bier?',
        a: 'Wenn ihr zu zweit seid und euch schon einig seid, nein. Wenn ihr viele seid und nie einen Tag festlegt, ja, es hilft.',
      },
    ],
    related: commonRelatedDe,
  },

  'organizar-finde': {
    title: 'Ein Wochenende oder verlängertes Wochenende mit Freunden organisieren | Planit',
    description:
      'Organisiere ein Wochenende oder verlängertes Wochenende mit Freunden: Terminabstimmungen, Aktivitäten, Unterkunftsausgaben und Einladungen. Planit.',
    h1: 'Ein Wochenende oder verlängertes Wochenende mit Freunden organisieren',
    lede: 'Lege das lange Wochenende, den Ort und den Samstagsplan fest — und lass die Rechnungen vom Sonntag nicht auf WhatsApp liegen.',
    eyebrow: 'Anwendungsfall',
    bodyHtml: `
${featureTruthDe}
<p>Ein Gruppenwochenende vereint meist Unterkunft, Mahlzeiten und Pläne. In Planit lebt alles zusammen:</p>
<ul>
<li>Terminabstimmung für das verlängerte Wochenende</li>
<li>Aktivitäten nach Tag</li>
<li>Wohnungs-/Airbnb- und Abendessenausgaben</li>
<li>Lade den Rest per QR oder Link ein</li>
</ul>
<p>Probiere die <a href="../mia-asistente-ia/">MIA-Demo</a> mit „Strand-Wochenende“ — in der App erstellt sie einen Entwurf mit Optionen zur Abstimmung.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Längere Reise', desc: 'Gleiche Logik, mehr Tage' },
      { href: 'organizar-despedida/', title: 'Abschiedsfeier', desc: 'Wochenende mit mehr Logistik' },
      ...commonRelatedDe.slice(1, 3),
    ],
  },

  'mia-asistente-ia': {
    title: 'MIA — Planits KI-Assistent | Demo',
    description:
      'MIA ist Planits KI-Assistent: hilft dir, einen Plan mit Termin-/Ortsabstimmungen, Aktivitäten und Ausgaben zu erstellen. Probiere eine illustrative Demo im Browser.',
    h1: 'MIA, die Abkürzung zum Planerstellen',
    lede: 'In der App schlägt MIA einen Entwurf vor (Plan, Abstimmungsoptionen, Aktivitäten, Ausgaben). Du prüfst und bestätigst. Hier eine illustrative Demo.',
    eyebrow: 'KI-Assistent',
    bodyHtml: `
${featureTruthDe}
<p><strong>Was MIA in der App tatsächlich tut:</strong></p>
<ul>
<li>Einen neuen Plan mit Titel und Beschreibung erstellen</li>
<li><strong>Termin- und Ortsoptionen</strong> vorschlagen, über die die Gruppe abstimmt (sie schließt die Entscheidung nicht allein)</li>
<li>Beispiel-<strong>Aktivitäten</strong> und <strong>Ausgaben</strong> vorschlagen</li>
<li>Beim Bearbeiten eines offenen Plans helfen (Aktivität oder Ausgabe hinzufügen)</li>
<li>Spracherkennung (Mikrofon), wenn du sie auf dem Handy nutzt</li>
</ul>
<p><strong>Was sie nicht ist:</strong> Sie bucht keine Hotels, zahlt nicht für dich, organisiert nicht mit Fremden. Sie ist eine Abkürzung; die Gruppe entscheidet weiterhin.</p>
<p>Unten: <strong>Browser-Demo</strong> mit Beispielantworten (ruft keine echte KI auf; in der App nutzt sie das Modell und du bestätigst Aktionen).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">${miaDemoDe.note}</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="${miaDemoDe.placeholder}" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">${miaDemoDe.send}</button>
  </div>
</div>
`,
    faq: [
      {
        q: 'Ist die Demo dieselbe KI wie in der App?',
        a: 'Nein. Hier siehst du feste Beispiele, um den Ablauf zu verstehen. In der App generiert MIA echte Vorschläge, die du vor dem Speichern akzeptierst oder bearbeitest.',
      },
      {
        q: 'Wählt MIA den Termin allein aus?',
        a: 'Nein. Sie schlägt Abstimmungsoptionen vor; die Gruppe stimmt ab und jemand schließt die Entscheidung in Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Ein Wochenende organisieren', desc: 'Typischer MIA-Anwendungsfall' },
      { href: 'encuestas-fechas/', title: 'Abstimmungen', desc: 'Worüber die Gruppe als Nächstes abstimmt' },
      ...commonRelatedDe.slice(0, 2),
    ],
  },

  'que-es-planit': {
    title: 'Was ist Planit — App zum Organisieren von Plänen mit Freunden',
    description:
      'Planit ist die App zum Organisieren privater Pläne mit Freunden: Termine und Orte abstimmen, Aktivitäten, geteilte Ausgaben, Chat und KI (MIA). Kein Marktplatz, keine Fremden.',
    h1: 'Was ist Planit',
    lede: 'Planit ist das Betriebssystem für den Gruppenplan: Termine, Orte, Aktivitäten und Ausgaben aus dem WhatsApp-Chaos holen und an einem Ort bündeln.',
    eyebrow: 'Definition',
    bodyHtml: `
${featureTruthDe}
<p><strong>Planit</strong> ist eine mobile App (iOS und Android, in Vorbereitung) von <strong>Buildit Labs</strong> zum Organisieren <strong>privater Pläne mit deinen Leuten</strong>: Reisen, Treffen, Feiern, Abendessen oder Abschiede.</p>
<p>Es ist kein Netzwerk zum Leute-Kennenlernen oder eine Karte öffentlicher Pläne. Es ist für <strong>deine Crew</strong>: du lädst ein, stimmst ab, organisierst und regelst die Konten.</p>
<h2>Was enthalten ist (heute in der App)</h2>
<ul>
<li>Termin- und Ortsabstimmungen mit Entscheidungsschluss</li>
<li>Planaktivitäten</li>
<li>Geteilte Ausgaben und Abrechnungen („wer schuldet wem“)</li>
<li>Einladungen per Code, Link oder QR</li>
<li>Plan-Chat</li>
<li>Berechtigungen / Rollen</li>
<li>Eine Planvorlage teilen</li>
<li>Aktivitäten in den Handykalender exportieren</li>
<li>MIA-Assistent (KI), um den Plan schneller zu erstellen oder zu bearbeiten</li>
<li>Benachrichtigungen auf dem Gerät</li>
</ul>
`,
    faq: [
      {
        q: 'Ist Planit kostenlos?',
        a: 'Ja, beim Start. Es gibt eine Warteliste und später möglicherweise einen Bezahlplan, der die Teilnahme, das Abstimmen oder das Einsehen von Schulden nicht blockiert.',
      },
      {
        q: 'Ersetzt es WhatsApp?',
        a: 'Nein. Dort lebt der Plan. WhatsApp bleibt die Brücke, um die Gruppe zu benachrichtigen.',
      },
    ],
    related: commonRelatedDe,
  },

  'organizar-planes-con-amigos': {
    title: 'App zum Organisieren von Plänen mit Freunden | Planit',
    description:
      'Organisiere Pläne mit Freunden ohne endlose Threads: Termine und Orte abstimmen, Ausgaben teilen, per QR einladen und den gesamten Plan an einem Ort behalten. Planit-Warteliste.',
    h1: 'Pläne mit Freunden ohne Chaos organisieren',
    lede: 'Abendessen, Feiern, lange Wochenenden oder Treffen: Hör auf, der Gruppe im Chat hinterherzulaufen. Mit Planit hat der Plan einen Verantwortlichen, Abstimmungen und klare Konten.',
    eyebrow: 'Anwendungsfall',
    bodyHtml: `
<p>Die Organisation eines Plans mit Freunden stirbt meist in der WhatsApp-Gruppe: Termine vermischen sich mit Memes, niemand bestätigt und der Organisator brennt aus.</p>
<h2>Wie Planit das löst</h2>
<ol>
<li><strong>Erstelle den Plan</strong> mit einem Titel und dem, was du schon weißt.</li>
<li><strong>Lade ein</strong> per Link, Code oder QR.</li>
<li><strong>Stimme</strong> über Termin und Ort ab, bis die Entscheidung feststeht.</li>
<li><strong>Füge Aktivitäten und Ausgaben hinzu</strong>, während der Plan voranschreitet.</li>
</ol>
<h2>Ideal für</h2>
<ul>
<li>Gruppentreffen und Abendessen</li>
<li>Feiern und Geburtstage</li>
<li>Lange Wochenenden und Wochenenden</li>
<li>Jeden Plan, bei dem entschieden und geteilt werden muss</li>
</ul>
<p>Wenn du eine <a href="../organizar-viaje-con-amigos/">Gruppenreise</a> suchst, passt es auch: gleicher Ablauf, mehr Tiefe bei Aktivitäten und Ausgaben.</p>
`,
    faq: [
      {
        q: 'Muss jeder die App installieren?',
        a: 'Um am Plan teilzunehmen, ja. Der Einladungslink ist der schnellste Weg, die Gruppe einzubinden.',
      },
      {
        q: 'Ist es nur für Reisen?',
        a: 'Nein. Es funktioniert für jeden Plan mit Freunden: Treffen, Feiern, Abendessen oder Ausflüge.',
      },
    ],
    related: commonRelatedDe,
  },

  'organizar-viaje-con-amigos': {
    title: 'Wie man eine Reise mit Freunden organisiert | Planit App',
    description:
      'Organisiere eine Reise mit Freunden: Ziel und Termine abstimmen, die Reiseroute erstellen, Ausgaben teilen und Konten abrechnen. Alternative zu WhatsApp + Excel. Planit.',
    h1: 'Eine Reise mit Freunden organisieren, wirklich',
    lede: 'Schlage Optionen vor, stimme ab, lege Termine fest, füge Aktivitäten hinzu und teile das Airbnb ohne Drama. Alles außerhalb des endlosen Threads.',
    eyebrow: 'Gruppenreisen',
    bodyHtml: `
<p>Das Problem ist nicht „Hotels finden“. Es ist, <strong>6–10 Personen aufeinander abzustimmen</strong>, Buchungen nicht im Chat zu verlieren und bei der Rückkehr zu wissen, wer was bezahlt hat.</p>
<h2>Schritt für Schritt mit Planit</h2>
<ol>
<li>Erstelle die Reise und teile den Link mit der Gruppe.</li>
<li>Öffne Ziel- und Terminabstimmungen, bis du sie schließt.</li>
<li>Füge Aktivitäten hinzu (Flüge, Besichtigungen, Abendessen) mit Verantwortlichen.</li>
<li>Erfasse geteilte Ausgaben und prüfe die Salden.</li>
<li>Rechne ab, wenn ihr fertig seid.</li>
</ol>
<h2>Warum WhatsApp nicht ausreicht</h2>
<p>Im Chat vermischen sich Memes, Booking-Screenshots und „am 15. kann ich nicht“. Planit trennt <strong>entscheiden</strong>, <strong>organisieren</strong> und <strong>bezahlen</strong>.</p>
<p>Ausführlicher Leitfaden: <a href="../blog/como-organizar-viaje-con-amigos/">wie man eine Reise mit Freunden Schritt für Schritt organisiert</a>.</p>
`,
    faq: [
      {
        q: 'Bucht Planit Hotels oder Flüge?',
        a: 'Nein. Du buchst, wo du willst; Planit zentralisiert den Plan, die Entscheidungen und die Gruppenausgaben.',
      },
      {
        q: 'Kann ich einen Plan von einer anderen Reise kopieren?',
        a: 'Ja: Planvorlagen/-freigaben sind dafür gedacht, erfolgreiche Ausflüge wiederzuverwenden.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Schritt-für-Schritt-Leitfaden', desc: 'Vollständige Methode für die Gruppenreise' },
      { href: 'dividir-gastos/', title: 'Reiseausgaben teilen', desc: 'Ohne Unbehagen abrechnen' },
      { href: 'alternativa-a-tricount/', title: 'Mehr als Tricount', desc: 'Ausgaben + Plan + Abstimmungen' },
      { href: 'encuestas-fechas/', title: 'Termine ausrichten', desc: 'Abstimmungen, die Entscheidungen abschließen' },
    ],
  },

  'dividir-gastos': {
    title: 'Ausgaben unter Freunden und auf Reisen teilen | Planit',
    description:
      'App zum Teilen von Reise- und Planausgaben mit Freunden: erfasse, wer bezahlt hat, sieh Salden und rechne Konten ab. Alternative zu Tricount oder Splitwise allein.',
    h1: 'Ausgaben teilen ohne Unbehagen',
    lede: 'Unterkunft, Abendessen, Tickets und Benzin: erfasse Zahlungen, sieh, wer wem was schuldet, und schließe den Plan mit klaren Konten ab.',
    eyebrow: 'Geteilte Ausgaben',
    bodyHtml: `
<p>Reine Ausgaben-Apps lösen das Geldproblem, aber nicht den Plan. Planit kombiniert <strong>Organisation + Abrechnung</strong> an demselben Ort, an dem ihr bereits abstimmt und euch trefft.</p>
<h2>Was du tun kannst</h2>
<ul>
<li>Ausgaben mit Zahler und Teilnehmern hinzufügen</li>
<li>Salden sehen („ich schulde dir / man schuldet mir“)</li>
<li>Konten am Ende der Reise oder des Treffens abrechnen</li>
</ul>
<h2>Kostenlos im Web ausprobieren</h2>
<p>Während die App startet, nutze den <a href="../herramientas/quien-debe-a-quien/">Wer-schuldet-wem-Rechner</a>.</p>
<table>
<thead><tr><th></th><th>Nur Tricount / Splitwise</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Ausgaben teilen</td><td>Ja</td><td>Ja</td></tr>
<tr><td>Termine / Ort abstimmen</td><td>Nein</td><td>Ja</td></tr>
<tr><td>Reiseroute planen</td><td>Nein</td><td>Ja</td></tr>
<tr><td>Plan-Chat</td><td>Nein</td><td>Ja</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: 'Wickelt Planit Bankzahlungen ab?',
        a: 'Es verwaltet keine Bankzahlungen. Es berechnet Salden, damit du per Überweisung, Venmo oder wie du möchtest abrechnest.',
      },
      {
        q: 'Ist es eine Alternative zu Tricount?',
        a: 'Wenn du nur Ausgaben brauchst, reicht Tricount. Wenn du auch die Reise oder das Treffen organisierst, vermeidet Planit eine weitere lose App.',
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternative zu Tricount', desc: 'Wann Planit Sinn ergibt' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Web-Rechner', desc: 'Salden ohne Installation' },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Ausgaben-Leitfaden', desc: 'Faire Methode in der Gruppe' },
      { href: 'organizar-viaje-con-amigos/', title: 'Reise mit Freunden', desc: 'Der volle Kontext' },
    ],
  },

  'encuestas-fechas': {
    title: 'Terminabstimmung mit Freunden | Doodle-Alternative — Planit',
    description:
      'Termine mit Freunden ohne eine weitere Tabelle abstimmen: Verfügbarkeitsabstimmungen, Entscheidungsschluss und Planeinladung. Doodle-Alternative für echte Gruppen.',
    h1: 'Terminabstimmungen, die wirklich abgeschlossen werden',
    lede: 'Schlage Optionen vor, stimme ab und lege den Termin fest. Kein Hinterherlaufen in der Gruppe, keine endlosen Abstimmungen.',
    eyebrow: 'Gemeinsam entscheiden',
    bodyHtml: `
<p>Doodle funktioniert zum Abstimmen. Das Problem beginnt danach: Der Plan lebt weiterhin auf WhatsApp. Planit platziert die Abstimmung <strong>innerhalb des Plans</strong> (Ort, Aktivitäten, Ausgaben).</p>
<h2>Ablauf</h2>
<ol>
<li>Der Organisator schlägt Termine (oder Orte) vor.</li>
<li>Die Gruppe stimmt ab.</li>
<li>Die Gewinneroption wird geschlossen.</li>
<li>Ihr macht im selben Plan mit Aktivitäten und Ausgaben weiter.</li>
</ol>
<p>Web-Tool: <a href="../herramientas/encuesta-fechas/">Terminabstimmungs-Generator</a>, um ihn auf WhatsApp zu teilen, während die App startet.</p>
`,
    faq: [
      {
        q: 'Ist es besser als Doodle?',
        a: 'Um nur einen Termin abzustimmen, reicht Doodle. Wenn die Abstimmung eine Reise oder Feier auslöst, vermeidet Planit den Tool-Wechsel.',
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternative zu Doodle', desc: 'Klarer Vergleich' },
      { href: 'herramientas/encuesta-fechas/', title: 'Web-Generator', desc: 'Teile jetzt Optionen' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Termine-Leitfaden', desc: 'Tricks für mehr Stimmen' },
      { href: 'organizar-planes-con-amigos/', title: 'Pläne organisieren', desc: 'Überblick' },
    ],
  },

  'planit-vs-whatsapp': {
    title: 'Planit vs. WhatsApp zum Organisieren von Plänen mit Freunden',
    description:
      'WhatsApp ist Chat. Planit ist der Ort, an dem der Plan lebt: Abstimmungen, Aktivitäten und Ausgaben. Vergleich für wenn du mehr als den Gruppenchat brauchst.',
    h1: 'WhatsApp koordiniert. Planit organisiert.',
    lede: 'Wir ersetzen den Chat nicht: Wir befreien ihn von der lästigen Arbeit, Termine, Listen und Schulden abzustimmen.',
    eyebrow: 'Vergleich',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Unterhaltung</td><td>Ausgezeichnet</td><td>Plan-Chat (fokussiert)</td></tr>
<tr><td>Termine / Ort abstimmen</td><td>Chaotisch</td><td>Abstimmungen mit Abschluss</td></tr>
<tr><td>Wer schuldet wem</td><td>Verlorene Notizen</td><td>Ausgaben und Salden</td></tr>
<tr><td>Planstatus</td><td>Muss nachfragen</td><td>Für alle sichtbar</td></tr>
<tr><td>Gruppe einladen</td><td>Zum Chat hinzufügen</td><td>Link / QR zum Plan</td></tr>
</tbody>
</table>
<p>Nutze WhatsApp, um zu benachrichtigen („tritt dem Plan bei“). Nutze Planit, damit der Plan nicht in 200 Nachrichten verloren geht.</p>
<p>Lies auch: <a href="../blog/dejar-de-organizar-por-whatsapp/">hör auf, Pläne nur über WhatsApp zu organisieren</a>.</p>
`,
    faq: [
      {
        q: 'Muss ich die Leute von WhatsApp wegholen?',
        a: 'Nein. Planit existiert daneben: Der Chat bleibt sozial; der Plan hat seinen eigenen Raum.',
      },
    ],
    related: commonRelatedDe,
  },

  'alternativa-a-doodle': {
    title: 'Doodle-Alternative, um sich mit Freunden zu treffen | Planit',
    description:
      'Suchst du eine Doodle-Alternative für Freunde: Planit kombiniert Terminabstimmungen mit dem vollständigen Plan (Ort, Ausgaben, Aktivitäten). Warteliste.',
    h1: 'Doodle-Alternative (für echte Pläne)',
    lede: 'Einen Kalendertermin abzustimmen ist nur der Anfang. Planit macht weiter, wenn du den Rest organisieren musst.',
    eyebrow: 'Vergleich',
    bodyHtml: `
<p><strong>Doodle</strong> glänzt bei Verfügbarkeiten. Es stößt an Grenzen, wenn dieselbe Gruppe auch einen Ort wählen, Ausgaben teilen oder eine Reiseroute pflegen muss.</p>
<h2>Wann Planit nutzen</h2>
<ul>
<li>Reise oder Ausflug mit Freunden</li>
<li>Abschied / Feier mit mehreren Entscheidungen</li>
<li>Wiederkehrende Treffen, bei denen immer dieselbe Person organisiert</li>
</ul>
<h2>Wann bei Doodle bleiben</h2>
<ul>
<li>Du brauchst nur einen Termin (einmaliges Treffen, Kurs, Vorstandssitzung)</li>
<li>Es gibt keine geteilten Ausgaben oder Reiseroute</li>
</ul>
`,
    faq: [
      {
        q: 'Kann ich nur die Abstimmung machen?',
        a: 'Ja, aber der Wert von Planit zeigt sich, wenn der Plan nach der Abstimmung weitergeht.',
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Terminabstimmungen', desc: 'Wie sie in Planit funktionieren' },
      { href: 'herramientas/encuesta-fechas/', title: 'Web-Generator', desc: 'Während die App startet' },
      ...commonRelatedDe.slice(0, 2),
    ],
  },

  'alternativa-a-tricount': {
    title: 'Tricount-Alternative für Reisen mit Freunden | Planit',
    description:
      'Tricount-Alternative, die auch die Reise organisiert: Abstimmungen, Aktivitäten und Ausgaben in einer App. Planit für Freundesgruppen.',
    h1: 'Tricount-Alternative (Plan inklusive)',
    lede: 'Tricount teilt Rechnungen. Planit teilt Rechnungen und schließt auch Termine, Aktivitäten und Einladungen für dieselbe Reise ab.',
    eyebrow: 'Vergleich',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Ausgaben und Salden</td><td>Kernfunktion</td><td>Ja</td></tr>
<tr><td>Mehrwährungen</td><td>Stark</td><td>In Entwicklung</td></tr>
<tr><td>Die Reise organisieren</td><td>Nein</td><td>Ja</td></tr>
<tr><td>Abstimmungen</td><td>Nein</td><td>Ja</td></tr>
</tbody>
</table>
<p>Wenn du bereits Tricount nutzt und nur Ausgaben willst, musst du nicht wechseln. Wenn das Problem „die ganze Reise“ ist, vermeidet Planit die Verkettung dreier Apps.</p>
`,
    faq: [
      {
        q: 'Importiert es Ausgaben von Tricount?',
        a: 'Beim Start nicht. Du startest den Plan in Planit oder erfasst Ausgaben dort während der Reise.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Ausgaben teilen', desc: 'Funktionsdetail' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Rechner', desc: 'Jetzt Aufteilen ausprobieren' },
      { href: 'organizar-viaje-con-amigos/', title: 'Reise mit Freunden', desc: 'Vollständiger Anwendungsfall' },
      { href: 'alternativa-a-doodle/', title: 'Alternative zu Doodle', desc: 'Die Terminseite' },
    ],
  },

  'blog/como-organizar-viaje-con-amigos': {
    title: 'Wie man eine Reise mit Freunden Schritt für Schritt organisiert (2026) | Planit',
    description:
      'Leitfaden zur Organisation einer Gruppenreise: Ziel, Termine, Budget, Buchungen, Reiseroute und Ausgaben. Klare Methode + wie Planit hilft.',
    h1: 'Wie man eine Reise mit Freunden Schritt für Schritt organisiert',
    lede: 'Eine einfache Methode, damit die Reise zustande kommt: entscheiden, verpflichten, organisieren und abrechnen.',
    eyebrow: 'Leitfaden · Reisen',
    bodyHtml: `
<p>Aktualisiert am 06.08.2026. Für Freundesgruppen erstellt.</p>
<h2>1. Benenne einen Organisator (oder zwei)</h2>
<p>Ohne Planverantwortlichen treibt niemand voran. Der Organisator zahlt nicht für alles — er hält nur den Faden fest.</p>
<h2>2. Lege Termine vor dem Ziel fest (oder umgekehrt, aber eines zuerst)</h2>
<p>Zwei offene Variablen gleichzeitig killen den Plan. Nutze eine <a href="../../encuestas-fechas/">Terminabstimmung</a> mit einer Frist.</p>
<h2>3. Budget pro Person</h2>
<p>Einigt euch auf eine Spanne (Unterkunft + Mahlzeiten + Spaß). Vermeidet Groll während der Reise.</p>
<h2>4. Ein Ort für Buchungen und Plan</h2>
<p>Screenshots auf WhatsApp gehen verloren. Zentralisiere Links, Zeiten und Verantwortliche.</p>
<h2>5. Ausgaben ab Tag 1</h2>
<p>Warte nicht bis zum Flughafen auf dem Rückweg. Erfasse sofort und <a href="../../dividir-gastos/">rechne</a> am Ende ab.</p>
<h2>6. Flexibel Tag für Tag</h2>
<p>Lass Lücken. Die perfekte Reiseroute auf dem Papier ist das Erste, was die Gruppe zerbricht.</p>
`,
    faq: [
      {
        q: 'Was ist eine gute Gruppengröße?',
        a: '4–8 ist meist der Sweet Spot. Mehr als 10 braucht definitiv Rollen und Abstimmungen.',
      },
    ],
    related: commonRelatedDe,
  },

  'blog/como-repartir-gastos-viaje': {
    title: 'Wie man Reiseausgaben mit Freunden teilt | Planit',
    description:
      'Wie man Reiseausgaben in der Gruppe fair teilt: was geteilt wird, wie man es erfasst und wie man ohne Unbehagen abrechnet.',
    h1: 'Wie man Reiseausgaben mit Freunden teilt',
    lede: 'Klare Regeln + laufende Erfassung = null Drama bei der Rückkehr.',
    eyebrow: 'Leitfaden · Ausgaben',
    bodyHtml: `
<h2>Einigt euch, was geteilt wird</h2>
<p>Airbnb ja, persönliche Genüsse nein (sofern die Gruppe nichts anderes sagt).</p>
<h2>Eine Person muss nicht alles vorstrecken</h2>
<p>Wechselt euch bei großen Zahlungen ab oder rechnet sofort ab.</p>
<h2>Erfasse, solange es frisch ist</h2>
<p>Foto der Quittung + Betrag am selben Tag. Das kollektive Gedächtnis ist ein schlechter Buchhalter.</p>
<h2>Einfache Abrechnung</h2>
<p>Minimiere am Ende die Überweisungen: A schuldet B, C ist quitt usw. Probiere den <a href="../../herramientas/quien-debe-a-quien/">Rechner</a>.</p>
`,
    faq: [],
    related: commonRelatedDe,
  },

  'blog/como-cuadrar-fechas-con-amigos': {
    title: 'Wie man Termine mit Freunden abstimmt (ohne daran zu verzweifeln)',
    description:
      'Tricks, damit die Terminabstimmung funktioniert: Fristen, wenige Optionen und Abschluss. Praktische Alternative zu endlosem Doodle.',
    h1: 'Wie man Termine mit Freunden abstimmt',
    lede: 'Weniger Optionen, klare Frist und jemand, der abschließt. So stimmen Leute tatsächlich ab.',
    eyebrow: 'Leitfaden · Termine',
    bodyHtml: `
<ul>
<li>Maximal 3–5 Optionen</li>
<li>Abstimmungsfrist (48–72 Std.)</li>
<li>Der Organisator schließt ab, auch ohne Einstimmigkeit</li>
<li>Nach der Abstimmung bleibt der Plan am selben Ort</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Erstelle eine Abstimmung</a> oder nutze <a href="../../encuestas-fechas/">Planit</a>, sobald es verfügbar ist.</p>
`,
    faq: [],
    related: commonRelatedDe,
  },

  'blog/dejar-de-organizar-por-whatsapp': {
    title: 'Hör auf, Pläne nur über WhatsApp zu organisieren',
    description:
      'Anzeichen, dass die WhatsApp-Gruppe für Reisen oder Treffen nicht mehr ausreicht, und was stattdessen genutzt werden sollte.',
    h1: 'Hör auf, Pläne nur über WhatsApp zu organisieren',
    lede: 'Chat ist perfekt zum Reden. Als Plandatenbank ist er furchtbar.',
    eyebrow: 'Leitfaden · Gewohnheiten',
    bodyHtml: `
<h2>Warnsignale</h2>
<ul>
<li>Du fragst jede Woche dasselbe erneut</li>
<li>Entscheidungen versinken ganz oben</li>
<li>Ausgaben leben in verstreuten Notizen</li>
<li>Der Organisator ist ausgebrannt</li>
</ul>
<p>Vergleich: <a href="../../planit-vs-whatsapp/">Planit vs. WhatsApp</a>.</p>
`,
    faq: [],
    related: commonRelatedDe,
  },
};

export const blogIndexDe = {
  title: 'Leitfäden zum Organisieren von Plänen und Reisen mit Freunden | Planit',
  description:
    'Planit-Blog: wie man Gruppenreisen organisiert, Ausgaben teilt, Termine abstimmt und das WhatsApp-Chaos hinter sich lässt.',
  h1: 'Planit-Leitfäden',
  lede: 'Praktische Inhalte für den Gruppenorganisator.',
  eyebrow: 'Blog',
  bodyHtml: `
<p>Praktische Leitfäden zum Organisieren von Plänen und Reisen mit Freunden — ohne Influencer-Geschwafel.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>Wie man eine Reise mit Freunden organisiert</strong><span>Schritt für Schritt von der Idee bis zur Abrechnung</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>Wie man Reiseausgaben teilt</strong><span>Faire Methode ohne Unbehagen</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>Wie man Termine mit Freunden abstimmt</strong><span>Damit die Abstimmung nicht stirbt</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Aufhören, über WhatsApp zu organisieren</strong><span>Wenn der Chat nicht ausreicht</span></a>
</div>
`,
  faq: [],
  related: [],
};

export const toolsDe = {
  'herramientas/quien-debe-a-quien': {
    title: 'Wer-schuldet-wem-Rechner — Ausgaben teilen | Planit',
    description:
      'Kostenloser Rechner, um zu sehen, wer wem bei einer Reise oder einem Plan mit Freunden etwas schuldet. Keine Anmeldung. Von Planit erstellt.',
    h1: 'Wer schuldet wem',
    lede: 'Füge hinzu, was jede Person bezahlt hat. Wir zeigen Salden und minimale Überweisungen.',
    eyebrow: 'Kostenloses Tool',
    bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Name</label>
      <input id="person-name" type="text" placeholder="Alex" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Bezahlt (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Hinzufügen</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Berechnen</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>Willst du das in der Reise, mit Abstimmungen und Reiseroute? <a href="../../dividir-gastos/">Sieh, wie Planit Ausgaben teilt</a>.</p>
`,
    faq: [
      {
        q: 'Speichert ihr diese Daten?',
        a: 'Nein. Alles läuft in deinem Browser. Wir senden keine Beträge an einen Server.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Ausgaben in Planit teilen', desc: 'Die In-App-Version' },
      { href: 'alternativa-a-tricount/', title: 'Vs. Tricount', desc: 'Vergleich' },
    ],
  },

  'herramientas/encuesta-fechas': {
    title: 'Terminabstimmungs-Generator für Freunde | Planit',
    description:
      'Erstelle in Sekunden eine Terminabstimmungsnachricht für WhatsApp. Schnelle Doodle-Alternative, während Planit startet.',
    h1: 'Terminabstimmungs-Generator',
    lede: 'Gib den Plan und die Optionen ein. Kopiere eine fertige Nachricht für die Gruppe.',
    eyebrow: 'Kostenloses Tool',
    bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Planname</label>
  <input id="poll-title" type="text" placeholder="Langes Wochenende in Valencia">
  <label for="poll-options">Optionen (eine pro Zeile)</label>
  <textarea id="poll-options" rows="5" placeholder="12.–15. März&#10;19.–22. März&#10;2.–5. April"></textarea>
  <label for="poll-deadline">Abstimmungsfrist (optional)</label>
  <input id="poll-deadline" type="text" placeholder="Freitag um 20:00 Uhr">
  <button type="button" class="btn-primary" id="build-poll">Nachricht generieren</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Kopieren</button>
</div>
<p>Sobald Planit live ist, lebt die Abstimmung <a href="../../encuestas-fechas/">innerhalb des Plans</a> mit echtem Abschluss — nicht nur einer Nachricht.</p>
`,
    faq: [],
    related: [
      { href: 'encuestas-fechas/', title: 'Abstimmungen in Planit', desc: 'Vollständiges Produkt' },
      { href: 'alternativa-a-doodle/', title: 'Vs. Doodle', desc: 'Vergleich' },
    ],
  },

  'herramientas/mensaje-whatsapp': {
    title: 'WhatsApp-Nachrichtengenerator zur Planeinladung | Planit',
    description:
      'Erstelle eine WhatsApp-fertige Nachricht und lade deine Gruppe ein, den Plan in Planit zu organisieren (Link, Code oder QR, sobald du die App hast).',
    h1: 'WhatsApp-Nachricht zur Planeinladung',
    lede: 'WhatsApp benachrichtigt. Planit organisiert. Kopiere einen klaren Text für die Gruppe.',
    eyebrow: 'Kostenloses Tool',
    bodyHtml: `
${featureTruthDe}
<p>In der App lädst du per <strong>Link, Code oder QR</strong> ein. In der Zwischenzeit gibt dir dieser Generator eine saubere Nachricht für den Chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Planname</label>
  <input id="wa-plan" type="text" placeholder="Langes Wochenende in Valencia">
  <label for="wa-detail">Optionales Detail</label>
  <input id="wa-detail" type="text" placeholder="Wir stimmen dort Termine ab und teilen Ausgaben">
  <label for="wa-link">Link oder Code (falls vorhanden)</label>
  <input id="wa-link" type="text" placeholder="https://… oder Code ABC123">
  <button type="button" class="btn-primary" id="wa-build">Nachricht generieren</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Kopieren</button>
</div>
`,
    faq: [
      {
        q: 'Wird die Nachricht automatisch gesendet?',
        a: 'Nein. Es wird nur der Text generiert; du fügst ihn in WhatsApp ein. In der App macht die native Freigabe dasselbe mit dem echten Planlink.',
      },
    ],
    related: [
      { href: 'planit-vs-whatsapp/', title: 'Planit vs. WhatsApp', desc: 'Warum Chat nicht ausreicht' },
      { href: 'organizar-quedada/', title: 'Ein Treffen organisieren', desc: 'Anwendungsfall' },
    ],
  },
};
