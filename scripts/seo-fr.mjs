/** French SEO content for Planit content pages. */

export const featureTruthFr = `
<div class="feature-truth">
  <p><strong>Ce que propose Planit aujourd'hui :</strong> des plans, des sondages de dates/lieux, des activités, des dépenses et des soldes, des invitations (code, lien ou QR), le chat du plan, les permissions, le partage de modèle, le calendrier, MIA et les notifications sur l'appareil.</p>
</div>
`;

const commonRelatedFr = [
  { href: 'organizar-viaje-con-amigos/', title: 'Organiser un voyage entre amis', desc: "De l'idée à l'itinéraire sans chaos" },
  { href: 'dividir-gastos/', title: 'Partager les dépenses', desc: 'Qui a payé quoi et comment régler' },
  { href: 'encuestas-fechas/', title: 'Sondages de dates', desc: 'Aligner le calendrier du groupe' },
  { href: 'mia-asistente-ia/', title: 'MIA · Assistant IA', desc: 'Construire le plan plus vite' },
];

export const miaDemoFr = {
  note: "Démo illustrative · rien n'est envoyé aux serveurs",
  placeholder: 'ex. Crée un plan de week-end à la plage',
  send: 'Envoyer',
  greeting: "Salut ! Je suis MIA (démo). Choisis une suggestion ou tape quelque chose comme tu le ferais dans l'app.",
  actionsLabel: 'Exemples d\'actions (dans l\'app, tu les confirmes) :',
  chips: { playa: 'Week-end à la plage', cumple: "Dîner d'anniversaire", viaje: 'Voyage avec sondages' },
  demos: {
    playa: {
      user: 'Crée un plan de week-end à la plage',
      reply: "C'est fait ! Je propose le plan « Week-end à la plage ». Je laisse des sondages ouverts pour les dates (15–17 août / 22–24 août) et le lieu (Sitges / Valence). Activités exemples : arrivée et check-in, paella, balade au coucher du soleil. Tu peux tout modifier avant d'inviter le groupe.",
      actions: ['Créer le plan', 'Sondage de dates', 'Sondage de lieu', '3 activités'],
    },
    cumple: {
      user: "Organise un dîner d'anniversaire",
      reply: 'Je mets en place « Dîner d\'anniversaire » avec des options de jour (ven/sam) et de lieu (maison / restaurant en centre-ville). J\'ajoute une activité « Cadeau collectif » et une dépense exemple « Gâteau » pour que vous puissiez la partager plus tard. Le groupe vote ; tu clôtures la décision.',
      actions: ['Créer le plan', 'Sondage de dates', 'Sondage de lieu', 'Activité', 'Dépense exemple'],
    },
    viaje: {
      user: 'Planifie un voyage avec des sondages de lieu et de dates',
      reply: "Je crée « Voyage entre amis » sans date ni destination fixe : plusieurs options à voter pour le lieu et la plage de dates, plus 2–3 activités vides à remplir (visite, dîner, train). Personne n'impose — c'est le groupe qui décide.",
      actions: ['Créer le plan', 'Sondage de dates', 'Sondage de lieu', 'Activités'],
    },
  },
};

export const pagesFr = {
  soporte: {
    title: 'Assistance Planit — Aide et contact | getplanit.app',
    description:
      "Assistance Planit : FAQ sur l'app et la liste d'attente. Contact hello@getplanit.app · Buildit Labs.",
    h1: 'Assistance Planit',
    lede: "Des questions sur la liste d'attente ou sur ce que fait l'app ? Des réponses claires et comment nous joindre.",
    eyebrow: 'Aide',
    bodyHtml: `
${featureTruthFr}
<h2>Contact</h2>
<p>Écrivez-nous à <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. Nous visons à répondre dans un délai raisonnable (objectif interne : 48 heures ouvrées).</p>
<h2>Statut du produit</h2>
<p>Planit est en développement. Ce site est la liste d'attente pour le lancement sur <strong>iOS et Android</strong>. Il n'y a pas encore de lien App Store / Google Play.</p>
<h2>Confidentialité et conditions</h2>
<ul>
<li><a href="../privacidad/">Politique de confidentialité</a></li>
<li><a href="../terminos/">Conditions générales</a></li>
<li><a href="../aviso-legal/">Mentions légales</a></li>
<li><a href="../cookies/">Politique de cookies</a></li>
</ul>
<h2>Guides utiles</h2>
<ul>
<li><a href="../que-es-planit/">Qu'est-ce que Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Organiser un voyage entre amis</a></li>
<li><a href="../mia-asistente-ia/">Comment MIA aide</a></li>
</ul>
`,
    faq: [
      {
        q: "Comment rejoindre la liste d'attente ?",
        a: 'Sur getplanit.app, dans la section « Me prévenir » : laissez votre email et acceptez les conditions et la confidentialité.',
      },
      {
        q: "Quand l'app sera-t-elle lancée ?",
        a: "Quand elle sera prête sur l'App Store et Google Play. Nous vous enverrons un email si vous êtes sur la liste.",
      },
      {
        q: "Comment supprimer mes données de la liste d'attente ?",
        a: 'Envoyez un email à hello@getplanit.app en demandant à vous désinscrire ou à supprimer votre email.',
      },
      {
        q: "L'app est-elle gratuite ?",
        a: "Oui au lancement. Un futur plan payant éventuel ne bloquera pas la participation à un plan, le vote ou la consultation des dettes.",
      },
    ],
    related: commonRelatedFr,
  },

  'organizar-despedida': {
    title: 'Organiser un enterrement de vie de garçon/jeune fille entre amis | Planit',
    description:
      "Organisez un enterrement de vie de garçon ou de jeune fille entre amis : votez les dates et le lieu, planifiez des activités, partagez les dépenses et invitez par QR. Planit.",
    h1: 'Organiser un enterrement de vie de célibataire sans se perdre dans le groupe de discussion',
    lede: "Dates, lieu, programme de la journée et factures Airbnb ou dîner — hors du fil WhatsApp interminable.",
    eyebrow: "Cas d'usage",
    bodyHtml: `
${featureTruthFr}
<p>Un enterrement de vie de célibataire est un plan de groupe avec beaucoup de décisions. Dans Planit, vous pouvez :</p>
<ul>
<li><strong>Sondages</strong> pour la date et le lieu jusqu'à ce que vous les clôturiez</li>
<li><strong>Activités</strong> pour la journée (brunch, activité, dîner…)</li>
<li><strong>Dépenses partagées</strong> et soldes à la fin</li>
<li><strong>Inviter</strong> par lien, code ou QR</li>
<li><strong>Chat du plan</strong> pour ce qui ne rentre pas dans un sondage</li>
<li>En option : demander à <strong>MIA</strong> un brouillon de plan et le modifier</li>
</ul>
<p>Nous ne vendons ni forfaits ni réservations : vous organisez ; Planit centralise le plan.</p>
`,
    faq: [
      {
        q: 'Cela fonctionne-t-il pour les enterrements de vie de garçon et de jeune fille ?',
        a: 'Oui. Même flux : plan privé avec votre groupe, sondages, activités et dépenses.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Essayer la démo MIA', desc: 'Brouillon de plan en quelques secondes' },
      { href: 'organizar-finde/', title: 'Organiser un week-end', desc: 'Escapade courte' },
      ...commonRelatedFr.slice(0, 2),
    ],
  },

  'organizar-quedada': {
    title: 'App pour organiser des sorties entre amis | Planit',
    description:
      'Organisez des sorties entre amis : votez le jour et le lieu, invitez par lien ou QR et partagez les dépenses si besoin. Moins de chaos qu\'un énième groupe WhatsApp.',
    h1: 'Organiser une sortie (pour de vrai)',
    lede: 'Un seul plan, les bonnes personnes, date et lieu verrouillés. Fini le groupe de discussion éternel.',
    eyebrow: "Cas d'usage",
    bodyHtml: `
${featureTruthFr}
<p>Pour une sortie typique dans Planit :</p>
<ol>
<li>Créez le plan (ou demandez à MIA).</li>
<li>Proposez des options de date/lieu et le groupe vote.</li>
<li>Clôturez la décision.</li>
<li>S'il y a un dîner ou des billets, enregistrez les dépenses et réglez les comptes.</li>
</ol>
<p>Idéal pour les dîners, jeux, afterworks ou « on se voit ce week-end ? ».</p>
`,
    faq: [
      {
        q: "En ai-je besoin pour prendre un verre ?",
        a: "Si vous êtes deux et déjà d'accord, non. Si vous êtes nombreux et ne fixez jamais de jour, oui, ça aide.",
      },
    ],
    related: commonRelatedFr,
  },

  'organizar-finde': {
    title: 'Organiser un week-end ou un long week-end entre amis | Planit',
    description:
      'Organisez un week-end ou un long week-end entre amis : sondages de dates, activités, dépenses de logement et invitations. Planit.',
    h1: 'Organiser un week-end ou un long week-end entre amis',
    lede: "Verrouillez le long week-end, le lieu et le programme du samedi — et ne laissez pas les factures du dimanche traîner sur WhatsApp.",
    eyebrow: "Cas d'usage",
    bodyHtml: `
${featureTruthFr}
<p>Un week-end de groupe combine généralement logement, repas et activités. Dans Planit, tout est réuni :</p>
<ul>
<li>Sondage de dates pour le long week-end</li>
<li>Activités par jour</li>
<li>Dépenses d'appartement/Airbnb et de dîner</li>
<li>Invitez le reste du groupe par QR ou lien</li>
</ul>
<p>Essayez la <a href="../mia-asistente-ia/">démo MIA</a> avec « week-end à la plage » — dans l'app, elle crée un brouillon avec des options à voter.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Voyage plus long', desc: 'Même logique, plus de jours' },
      { href: 'organizar-despedida/', title: 'Enterrement de vie de célibataire', desc: 'Week-end avec plus de logistique' },
      ...commonRelatedFr.slice(1, 3),
    ],
  },

  'mia-asistente-ia': {
    title: 'MIA — Assistant IA de Planit | Démo',
    description:
      "MIA est l'assistant IA de Planit : il vous aide à créer un plan avec des sondages de dates/lieux, des activités et des dépenses. Essayez une démo illustrative dans le navigateur.",
    h1: 'MIA, le raccourci pour construire le plan',
    lede: "Dans l'app, MIA propose un brouillon (plan, options à voter, activités, dépenses). Vous vérifiez et confirmez. Voici une démo illustrative.",
    eyebrow: 'Assistant IA',
    bodyHtml: `
${featureTruthFr}
<p><strong>Ce que MIA fait réellement dans l'app :</strong></p>
<ul>
<li>Créer un nouveau plan avec titre et description</li>
<li>Proposer des <strong>options de dates et de lieux</strong> à voter par le groupe (elle ne clôture pas la décision seule)</li>
<li>Suggérer des <strong>activités</strong> et des <strong>dépenses</strong> exemples</li>
<li>Aider à modifier un plan ouvert (ajouter une activité ou une dépense)</li>
<li>Dictée vocale (microphone) sur mobile</li>
</ul>
<p><strong>Ce qu'elle n'est pas :</strong> elle ne réserve pas d'hôtels, ne paie pas à votre place, n'organise pas avec des inconnus. C'est un raccourci ; le groupe décide toujours.</p>
<p>Ci-dessous : <strong>démo navigateur</strong> avec des réponses exemples (n'appelle pas de vraie IA ; dans l'app elle utilise le modèle et vous confirmez les actions).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">${miaDemoFr.note}</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="${miaDemoFr.placeholder}" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">${miaDemoFr.send}</button>
  </div>
</div>
`,
    faq: [
      {
        q: "La démo est-elle la même IA que dans l'app ?",
        a: "Non. Ici, vous voyez des exemples fixes pour comprendre le flux. Dans l'app, MIA génère de vraies propositions que vous acceptez ou modifiez avant d'enregistrer.",
      },
      {
        q: 'MIA choisit-elle la date toute seule ?',
        a: 'Non. Elle propose des options de sondage ; le groupe vote et quelqu\'un clôture la décision dans Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Organiser un week-end', desc: "Cas d'usage typique de MIA" },
      { href: 'encuestas-fechas/', title: 'Sondages', desc: 'Ce que le groupe vote ensuite' },
      ...commonRelatedFr.slice(0, 2),
    ],
  },

  'que-es-planit': {
    title: "Qu'est-ce que Planit — App pour organiser des plans entre amis",
    description:
      "Planit est l'app pour organiser des plans privés entre amis : votez les dates et les lieux, activités, dépenses partagées, chat et IA (MIA). Ni marketplace ni inconnus.",
    h1: "Qu'est-ce que Planit",
    lede: "Planit est le système d'exploitation du plan de groupe : sortez les dates, lieux, activités et dépenses du chaos WhatsApp et regroupez-les au même endroit.",
    eyebrow: 'Définition',
    bodyHtml: `
${featureTruthFr}
<p><strong>Planit</strong> est une app mobile (iOS et Android, à venir) de <strong>Buildit Labs</strong> pour organiser des <strong>plans privés avec vos proches</strong> : voyages, sorties, fêtes, dîners ou enterrements de vie de célibataire.</p>
<p>Ce n'est pas un réseau pour rencontrer des gens ni une carte de plans publics. C'est pour <strong>votre bande</strong> : vous invitez, votez, organisez et réglez les comptes.</p>
<h2>Ce qui est inclus (dans l'app aujourd'hui)</h2>
<ul>
<li>Sondages de dates et de lieux avec clôture de décision</li>
<li>Activités du plan</li>
<li>Dépenses partagées et règlements (« qui doit à qui »)</li>
<li>Invitations par code, lien ou QR</li>
<li>Chat du plan</li>
<li>Permissions / rôles</li>
<li>Partager un modèle de plan</li>
<li>Exporter les activités vers le calendrier du téléphone</li>
<li>Assistant MIA (IA) pour construire ou modifier le plan plus vite</li>
<li>Notifications sur l'appareil</li>
</ul>
`,
    faq: [
      {
        q: 'Planit est-il gratuit ?',
        a: "Oui au lancement. Il y a une liste d'attente et, plus tard, un éventuel plan payant qui ne bloquera pas la participation, le vote ou la consultation des dettes.",
      },
      {
        q: 'Remplace-t-il WhatsApp ?',
        a: "Non. C'est là que vit le plan. WhatsApp reste le pont pour prévenir le groupe.",
      },
    ],
    related: commonRelatedFr,
  },

  'organizar-planes-con-amigos': {
    title: 'App pour organiser des plans entre amis | Planit',
    description:
      "Organisez des plans entre amis sans fils de discussion interminables : votez dates et lieux, partagez les dépenses, invitez par QR et gardez tout le plan au même endroit. Liste d'attente Planit.",
    h1: 'Organiser des plans entre amis sans chaos',
    lede: "Dîners, fêtes, longs week-ends ou sorties : arrêtez de courir après le groupe dans le chat. Avec Planit, le plan a un responsable, des sondages et des comptes clairs.",
    eyebrow: "Cas d'usage",
    bodyHtml: `
<p>Organiser un plan entre amis meurt souvent dans le groupe WhatsApp : les dates se mélangent avec les mèmes, personne ne confirme et l'organisateur s'épuise.</p>
<h2>Comment Planit résout ça</h2>
<ol>
<li><strong>Créez le plan</strong> avec un titre et ce que vous savez déjà.</li>
<li><strong>Invitez</strong> par lien, code ou QR.</li>
<li><strong>Votez</strong> la date et le lieu jusqu'à clôturer la décision.</li>
<li><strong>Ajoutez activités et dépenses</strong> au fur et à mesure que le plan avance.</li>
</ol>
<h2>Parfait pour</h2>
<ul>
<li>Sorties et dîners de groupe</li>
<li>Fêtes et anniversaires</li>
<li>Longs week-ends et week-ends</li>
<li>Tout plan où il faut décider et partager</li>
</ul>
<p>Si vous cherchez un <a href="../organizar-viaje-con-amigos/">voyage de groupe</a>, ça marche aussi : même flux, plus de profondeur dans les activités et les dépenses.</p>
`,
    faq: [
      {
        q: "Tout le monde doit-il installer l'app ?",
        a: "Pour participer au plan, oui. Le lien d'invitation est le moyen le plus rapide de faire entrer le groupe.",
      },
      {
        q: 'Est-ce seulement pour les voyages ?',
        a: 'Non. Ça fonctionne pour tout plan entre amis : sorties, fêtes, dîners ou escapades.',
      },
    ],
    related: commonRelatedFr,
  },

  'organizar-viaje-con-amigos': {
    title: 'Comment organiser un voyage entre amis | App Planit',
    description:
      "Organisez un voyage entre amis : votez la destination et les dates, construisez l'itinéraire, partagez les dépenses et réglez les comptes. Alternative à WhatsApp + Excel. Planit.",
    h1: 'Organiser un voyage entre amis, pour de vrai',
    lede: "Proposez des options, votez, verrouillez les dates, ajoutez des activités et partagez l'Airbnb sans drame. Tout ça hors du fil interminable.",
    eyebrow: 'Voyages de groupe',
    bodyHtml: `
<p>Le problème n'est pas de « trouver des hôtels ». C'est <strong>d'aligner 6 à 10 personnes</strong>, de ne pas perdre les réservations dans le chat et de savoir qui a payé quoi au retour.</p>
<h2>Étape par étape avec Planit</h2>
<ol>
<li>Créez le voyage et partagez le lien avec le groupe.</li>
<li>Ouvrez des sondages de destination et de dates jusqu'à les clôturer.</li>
<li>Ajoutez des activités (vols, visites, dîners) avec des responsables.</li>
<li>Enregistrez les dépenses partagées et vérifiez les soldes.</li>
<li>Réglez les comptes une fois terminé.</li>
</ol>
<h2>Pourquoi WhatsApp ne suffit pas</h2>
<p>Dans le chat, les mèmes, les captures d'écran Booking et les « je ne peux pas le 15 » se mélangent. Planit sépare <strong>décider</strong>, <strong>organiser</strong> et <strong>payer</strong>.</p>
<p>Guide complet : <a href="../blog/como-organizar-viaje-con-amigos/">comment organiser un voyage entre amis étape par étape</a>.</p>
`,
    faq: [
      {
        q: 'Planit réserve-t-il des hôtels ou des vols ?',
        a: 'Non. Vous réservez où vous voulez ; Planit centralise le plan, les décisions et les dépenses de groupe.',
      },
      {
        q: "Puis-je copier un plan d'un autre voyage ?",
        a: 'Oui : les modèles/partages de plan sont faits pour réutiliser des escapades qui ont bien marché.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Guide étape par étape', desc: 'Méthode complète pour le voyage de groupe' },
      { href: 'dividir-gastos/', title: 'Partager les dépenses de voyage', desc: 'Régler sans gêne' },
      { href: 'alternativa-a-tricount/', title: 'Plus que Tricount', desc: 'Dépenses + plan + sondages' },
      { href: 'encuestas-fechas/', title: 'Aligner les dates', desc: 'Des sondages qui clôturent les décisions' },
    ],
  },

  'dividir-gastos': {
    title: 'Partager les dépenses entre amis et en voyage | Planit',
    description:
      "App pour partager les dépenses de voyage et de plan entre amis : enregistrez qui a payé, voyez les soldes et réglez les comptes. Alternative à Tricount ou Splitwise seuls.",
    h1: 'Partager les dépenses sans gêne',
    lede: 'Logement, dîners, billets et essence : enregistrez les paiements, voyez qui doit à qui et clôturez le plan avec des comptes clairs.',
    eyebrow: 'Dépenses partagées',
    bodyHtml: `
<p>Les apps de dépenses seules résolvent l'argent, mais pas le plan. Planit combine <strong>organisation + règlement</strong> au même endroit où vous votez et vous retrouvez déjà.</p>
<h2>Ce que vous pouvez faire</h2>
<ul>
<li>Ajouter des dépenses avec le payeur et les participants</li>
<li>Voir les soldes (« je te dois / on me doit »)</li>
<li>Régler les comptes à la fin du voyage ou de la sortie</li>
</ul>
<h2>Essayez-le gratuitement sur le web</h2>
<p>En attendant le lancement de l'app, utilisez le <a href="../herramientas/quien-debe-a-quien/">calculateur qui doit à qui</a>.</p>
<table>
<thead><tr><th></th><th>Tricount / Splitwise seuls</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Partager les dépenses</td><td>Oui</td><td>Oui</td></tr>
<tr><td>Voter les dates / le lieu</td><td>Non</td><td>Oui</td></tr>
<tr><td>Planifier l'itinéraire</td><td>Non</td><td>Oui</td></tr>
<tr><td>Chat du plan</td><td>Non</td><td>Oui</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: 'Planit gère-t-il les paiements bancaires ?',
        a: 'Il ne gère pas les paiements bancaires. Il calcule les soldes pour que vous régliez par virement, Venmo ou comme vous préférez.',
      },
      {
        q: 'Est-ce une alternative à Tricount ?',
        a: "Si vous avez seulement besoin des dépenses, Tricount suffit. Si vous organisez aussi le voyage ou la sortie, Planit évite d'enchaîner une autre app séparée.",
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternative à Tricount', desc: 'Quand Planit a du sens' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculateur web', desc: "Soldes sans rien installer" },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Guide des dépenses', desc: 'Méthode équitable en groupe' },
      { href: 'organizar-viaje-con-amigos/', title: 'Voyage entre amis', desc: 'Le contexte complet' },
    ],
  },

  'encuestas-fechas': {
    title: 'Sondage de dates entre amis | Alternative à Doodle — Planit',
    description:
      'Alignez les dates entre amis sans un autre tableur : sondages de disponibilité, clôture de décision et invitation au plan. Alternative à Doodle conçue pour de vrais groupes.',
    h1: 'Des sondages de dates qui se clôturent vraiment',
    lede: "Proposez des options, votez et verrouillez la date. Fini de courir après les gens dans le groupe ou les sondages sans fin.",
    eyebrow: 'Décider ensemble',
    bodyHtml: `
<p>Doodle fonctionne pour voter. Le problème commence après : le plan continue de vivre sur WhatsApp. Planit place le sondage <strong>à l'intérieur du plan</strong> (lieu, activités, dépenses).</p>
<h2>Déroulement</h2>
<ol>
<li>L'organisateur propose des dates (ou des lieux).</li>
<li>Le groupe vote.</li>
<li>L'option gagnante est clôturée.</li>
<li>Vous continuez dans le même plan avec activités et dépenses.</li>
</ol>
<p>Outil web : <a href="../herramientas/encuesta-fechas/">générateur de sondage de dates</a> à partager sur WhatsApp en attendant le lancement de l'app.</p>
`,
    faq: [
      {
        q: 'Est-ce mieux que Doodle ?',
        a: "Pour voter juste un créneau, Doodle convient. Si le vote démarre un voyage ou une fête, Planit évite de changer d'outil.",
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternative à Doodle', desc: 'Comparaison claire' },
      { href: 'herramientas/encuesta-fechas/', title: 'Générateur web', desc: 'Partagez des options maintenant' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Guide des dates', desc: 'Astuces pour obtenir des votes' },
      { href: 'organizar-planes-con-amigos/', title: 'Organiser des plans', desc: "Vue d'ensemble" },
    ],
  },

  'planit-vs-whatsapp': {
    title: 'Planit vs WhatsApp pour organiser des plans entre amis',
    description:
      "WhatsApp c'est le chat. Planit, c'est là que vit le plan : sondages, activités et dépenses. Comparaison pour quand vous avez besoin de plus qu'un groupe de discussion.",
    h1: 'WhatsApp coordonne. Planit organise.',
    lede: 'Nous ne remplaçons pas le chat : nous le libérons de la corvée d\'aligner dates, listes et dettes.',
    eyebrow: 'Comparaison',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Conversation</td><td>Excellente</td><td>Chat du plan (ciblé)</td></tr>
<tr><td>Voter les dates / le lieu</td><td>Chaotique</td><td>Sondages avec clôture</td></tr>
<tr><td>Qui doit à qui</td><td>Notes perdues</td><td>Dépenses et soldes</td></tr>
<tr><td>Statut du plan</td><td>Il faut demander</td><td>Visible pour tous</td></tr>
<tr><td>Inviter le groupe</td><td>Ajouter au chat</td><td>Lien / QR vers le plan</td></tr>
</tbody>
</table>
<p>Utilisez WhatsApp pour prévenir (« rejoins le plan »). Utilisez Planit pour que le plan ne se perde pas dans 200 messages.</p>
<p>À lire aussi : <a href="../blog/dejar-de-organizar-por-whatsapp/">arrêter d'organiser des plans uniquement sur WhatsApp</a>.</p>
`,
    faq: [
      {
        q: "Dois-je faire quitter WhatsApp aux gens ?",
        a: 'Non. Planit coexiste : le chat reste social ; le plan a son propre espace.',
      },
    ],
    related: commonRelatedFr,
  },

  'alternativa-a-doodle': {
    title: 'Alternative à Doodle pour se retrouver entre amis | Planit',
    description:
      "Vous cherchez une alternative à Doodle entre amis : Planit combine sondages de dates avec le plan complet (lieu, dépenses, activités). Liste d'attente.",
    h1: 'Alternative à Doodle (pour de vrais plans)',
    lede: "Voter un créneau dans un calendrier n'est que le début. Planit continue quand il faut organiser le reste.",
    eyebrow: 'Comparaison',
    bodyHtml: `
<p><strong>Doodle</strong> brille sur les disponibilités. Il montre ses limites quand le même groupe doit aussi choisir un lieu, partager des dépenses ou suivre un itinéraire.</p>
<h2>Quand utiliser Planit</h2>
<ul>
<li>Voyage ou escapade entre amis</li>
<li>Enterrement de vie de célibataire / fête avec plusieurs décisions</li>
<li>Sorties récurrentes où c'est toujours la même personne qui organise</li>
</ul>
<h2>Quand rester sur Doodle</h2>
<ul>
<li>Vous avez juste besoin d'un créneau (réunion ponctuelle, cours, conseil)</li>
<li>Il n'y a ni dépenses partagées ni itinéraire</li>
</ul>
`,
    faq: [
      {
        q: 'Puis-je faire seulement le sondage ?',
        a: "Oui, mais la valeur de Planit apparaît quand le plan continue après le vote.",
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Sondages de dates', desc: 'Comment ça marche dans Planit' },
      { href: 'herramientas/encuesta-fechas/', title: 'Générateur web', desc: "En attendant le lancement de l'app" },
      ...commonRelatedFr.slice(0, 2),
    ],
  },

  'alternativa-a-tricount': {
    title: 'Alternative à Tricount pour les voyages entre amis | Planit',
    description:
      'Alternative à Tricount qui organise aussi le voyage : sondages, activités et dépenses dans une seule app. Planit pour les groupes d\'amis.',
    h1: 'Alternative à Tricount (plan inclus)',
    lede: 'Tricount partage les factures. Planit partage les factures et clôture aussi les dates, activités et invitations pour le même voyage.',
    eyebrow: 'Comparaison',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Dépenses et soldes</td><td>Cœur du produit</td><td>Oui</td></tr>
<tr><td>Multi-devises</td><td>Solide</td><td>En évolution</td></tr>
<tr><td>Organiser le voyage</td><td>Non</td><td>Oui</td></tr>
<tr><td>Sondages</td><td>Non</td><td>Oui</td></tr>
</tbody>
</table>
<p>Si vous utilisez déjà Tricount et ne voulez que les dépenses, pas besoin de changer. Si la douleur, c'est « tout le voyage », Planit évite d'enchaîner trois apps.</p>
`,
    faq: [
      {
        q: 'Importe-t-il les dépenses de Tricount ?',
        a: "Pas au lancement. Vous démarrez le plan dans Planit ou y enregistrez les dépenses pendant le voyage.",
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Partager les dépenses', desc: 'Détail de la fonctionnalité' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculateur', desc: 'Essayez de partager maintenant' },
      { href: 'organizar-viaje-con-amigos/', title: 'Voyage entre amis', desc: "Cas d'usage complet" },
      { href: 'alternativa-a-doodle/', title: 'Alternative à Doodle', desc: 'Le côté des dates' },
    ],
  },

  'blog/como-organizar-viaje-con-amigos': {
    title: 'Comment organiser un voyage entre amis étape par étape (2026) | Planit',
    description:
      'Guide pour organiser un voyage de groupe : destination, dates, budget, réservations, itinéraire et dépenses. Méthode claire + comment Planit aide.',
    h1: 'Comment organiser un voyage entre amis étape par étape',
    lede: 'Une méthode simple pour que le voyage ait lieu : décider, s\'engager, organiser et régler.',
    eyebrow: 'Guide · Voyages',
    bodyHtml: `
<p>Mis à jour le 06/08/2026. Conçu pour les groupes d'amis.</p>
<h2>1. Nommez un organisateur (ou deux)</h2>
<p>Sans responsable du plan, personne ne pousse. L'organisateur ne paie pas tout — il garde simplement le fil.</p>
<h2>2. Verrouillez les dates avant la destination (ou l'inverse, mais une chose à la fois)</h2>
<p>Deux variables ouvertes en même temps tuent le plan. Utilisez un <a href="../../encuestas-fechas/">sondage de dates</a> avec une échéance.</p>
<h2>3. Budget par personne</h2>
<p>Mettez-vous d'accord sur une fourchette (logement + repas + loisirs). Ça évite les ressentiments en cours de voyage.</p>
<h2>4. Un seul endroit pour les réservations et le plan</h2>
<p>Les captures d'écran sur WhatsApp se perdent. Centralisez liens, horaires et responsables.</p>
<h2>5. Dépenses dès le premier jour</h2>
<p>N'attendez pas l'aéroport du retour. Enregistrez sur le moment et <a href="../../dividir-gastos/">réglez</a> à la fin.</p>
<h2>6. Flexible jour par jour</h2>
<p>Laissez des espaces libres. L'itinéraire parfait sur le papier est la première chose que le groupe casse.</p>
`,
    faq: [
      {
        q: "Quelle est une bonne taille de groupe ?",
        a: '4 à 8 est généralement le bon équilibre. Plus de 10 personnes nécessite vraiment des rôles et des sondages.',
      },
    ],
    related: commonRelatedFr,
  },

  'blog/como-repartir-gastos-viaje': {
    title: 'Comment partager les dépenses de voyage entre amis | Planit',
    description:
      'Comment partager équitablement les dépenses de voyage en groupe : quoi partager, comment enregistrer et comment régler sans gêne.',
    h1: 'Comment partager les dépenses de voyage entre amis',
    lede: 'Règles claires + enregistrement continu = zéro drame au retour.',
    eyebrow: 'Guide · Dépenses',
    bodyHtml: `
<h2>Mettez-vous d'accord sur ce qui est partagé</h2>
<p>Airbnb oui, plaisirs personnels non (sauf avis contraire du groupe).</p>
<h2>Une seule personne ne doit pas tout avancer</h2>
<p>Faites tourner les gros paiements ou réglez sur le moment.</p>
<h2>Enregistrez à chaud</h2>
<p>Photo du reçu + montant le jour même. La mémoire collective est une mauvaise comptable.</p>
<h2>Règlement simple</h2>
<p>À la fin, minimisez les virements : A doit à B, C est quitte, etc. Essayez le <a href="../../herramientas/quien-debe-a-quien/">calculateur</a>.</p>
`,
    faq: [],
    related: commonRelatedFr,
  },

  'blog/como-cuadrar-fechas-con-amigos': {
    title: 'Comment aligner les dates entre amis (sans y laisser sa santé)',
    description:
      "Astuces pour faire fonctionner le sondage de dates : échéances, peu d'options et clôture. Alternative pratique aux Doodle sans fin.",
    h1: 'Comment aligner les dates entre amis',
    lede: "Moins d'options, échéance claire et quelqu'un qui clôture. C'est comme ça que les gens votent vraiment.",
    eyebrow: 'Guide · Dates',
    bodyHtml: `
<ul>
<li>Maximum 3 à 5 options</li>
<li>Échéance de vote (48–72 h)</li>
<li>L'organisateur clôture même sans unanimité</li>
<li>Après le vote, le plan reste au même endroit</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Générez un sondage</a> ou utilisez <a href="../../encuestas-fechas/">Planit</a> quand il sera disponible.</p>
`,
    faq: [],
    related: commonRelatedFr,
  },

  'blog/dejar-de-organizar-por-whatsapp': {
    title: "Arrêter d'organiser des plans uniquement sur WhatsApp",
    description:
      "Les signes que le groupe WhatsApp ne suffit plus pour les voyages ou les sorties, et quoi mettre à la place.",
    h1: "Arrêter d'organiser des plans uniquement sur WhatsApp",
    lede: 'Le chat est parfait pour discuter. Il est terrible comme base de données du plan.',
    eyebrow: 'Guide · Habitudes',
    bodyHtml: `
<h2>Signes avant-coureurs</h2>
<ul>
<li>Vous reposez la même question chaque semaine</li>
<li>Les décisions se perdent tout en haut</li>
<li>Les dépenses vivent dans des notes éparses</li>
<li>L'organisateur est épuisé</li>
</ul>
<p>Comparaison : <a href="../../planit-vs-whatsapp/">Planit vs WhatsApp</a>.</p>
`,
    faq: [],
    related: commonRelatedFr,
  },
};

export const blogIndexFr = {
  title: 'Guides pour organiser des plans et des voyages entre amis | Planit',
  description:
    "Blog Planit : comment organiser des voyages de groupe, partager les dépenses, aligner les dates et laisser le chaos WhatsApp derrière soi.",
  h1: 'Guides Planit',
  lede: "Du contenu pratique pour l'organisateur du groupe.",
  eyebrow: 'Blog',
  bodyHtml: `
<p>Des guides pratiques pour organiser des plans et des voyages entre amis — sans blabla d'influenceur.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>Comment organiser un voyage entre amis</strong><span>Étape par étape, de l'idée au règlement des comptes</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>Comment partager les dépenses de voyage</strong><span>Méthode équitable sans gêne</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>Comment aligner les dates entre amis</strong><span>Pour que le sondage ne meure pas</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Arrêter d'organiser sur WhatsApp</strong><span>Quand le chat ne suffit plus</span></a>
</div>
`,
  faq: [],
  related: [],
};

export const toolsFr = {
  'herramientas/quien-debe-a-quien': {
    title: 'Calculateur qui doit à qui — partager les dépenses | Planit',
    description:
      'Calculateur gratuit pour voir qui doit à qui sur un voyage ou un plan entre amis. Sans inscription. Créé par Planit.',
    h1: 'Qui doit à qui',
    lede: 'Ajoutez ce que chaque personne a payé. Nous montrons les soldes et les virements minimums.',
    eyebrow: 'Outil gratuit',
    bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Nom</label>
      <input id="person-name" type="text" placeholder="Alex" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Payé (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Ajouter</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Calculer</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>Vous voulez ça dans le voyage, avec sondages et itinéraire ? <a href="../../dividir-gastos/">Voyez comment Planit partage les dépenses</a>.</p>
`,
    faq: [
      {
        q: 'Stockez-vous ces données ?',
        a: "Non. Tout se passe dans votre navigateur. Nous n'envoyons aucun montant à un serveur.",
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Partager les dépenses dans Planit', desc: "La version dans l'app" },
      { href: 'alternativa-a-tricount/', title: 'Vs Tricount', desc: 'Comparaison' },
    ],
  },

  'herramientas/encuesta-fechas': {
    title: 'Générateur de sondage de dates entre amis | Planit',
    description:
      'Créez un message de sondage de dates pour WhatsApp en quelques secondes. Alternative rapide à Doodle en attendant le lancement de Planit.',
    h1: 'Générateur de sondage de dates',
    lede: 'Saisissez le plan et les options. Copiez un message prêt pour le groupe.',
    eyebrow: 'Outil gratuit',
    bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Nom du plan</label>
  <input id="poll-title" type="text" placeholder="Long week-end à Valence">
  <label for="poll-options">Options (une par ligne)</label>
  <textarea id="poll-options" rows="5" placeholder="12–15 mars&#10;19–22 mars&#10;2–5 avril"></textarea>
  <label for="poll-deadline">Échéance de vote (optionnel)</label>
  <input id="poll-deadline" type="text" placeholder="Vendredi à 20h00">
  <button type="button" class="btn-primary" id="build-poll">Générer le message</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copier</button>
</div>
<p>Quand Planit sera en ligne, le sondage vivra <a href="../../encuestas-fechas/">à l'intérieur du plan</a> avec une vraie clôture — pas juste un message.</p>
`,
    faq: [],
    related: [
      { href: 'encuestas-fechas/', title: 'Sondages dans Planit', desc: 'Produit complet' },
      { href: 'alternativa-a-doodle/', title: 'Vs Doodle', desc: 'Comparaison' },
    ],
  },

  'herramientas/mensaje-whatsapp': {
    title: 'Générateur de message WhatsApp pour inviter au plan | Planit',
    description:
      'Créez un message prêt pour WhatsApp et invitez votre groupe à organiser le plan dans Planit (lien, code ou QR quand vous avez l\'app).',
    h1: 'Message WhatsApp pour inviter au plan',
    lede: 'WhatsApp prévient. Planit organise. Copiez un texte clair pour le groupe.',
    eyebrow: 'Outil gratuit',
    bodyHtml: `
${featureTruthFr}
<p>Dans l'app, vous invitez par <strong>lien, code ou QR</strong>. En attendant, ce générateur vous donne un message propre pour le chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Nom du plan</label>
  <input id="wa-plan" type="text" placeholder="Long week-end à Valence">
  <label for="wa-detail">Détail optionnel</label>
  <input id="wa-detail" type="text" placeholder="On y vote les dates et on partage les dépenses">
  <label for="wa-link">Lien ou code (si vous l'avez)</label>
  <input id="wa-link" type="text" placeholder="https://… ou code ABC123">
  <button type="button" class="btn-primary" id="wa-build">Générer le message</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copier</button>
</div>
`,
    faq: [
      {
        q: 'Est-ce que ça envoie le message automatiquement ?',
        a: "Non. Ça génère seulement le texte ; vous le collez dans WhatsApp. Dans l'app, le partage natif fait la même chose avec le vrai lien du plan.",
      },
    ],
    related: [
      { href: 'planit-vs-whatsapp/', title: 'Planit vs WhatsApp', desc: 'Pourquoi le chat ne suffit pas' },
      { href: 'organizar-quedada/', title: 'Organiser une sortie', desc: "Cas d'usage" },
    ],
  },
};
