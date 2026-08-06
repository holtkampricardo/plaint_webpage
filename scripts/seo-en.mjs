/** English SEO content for Planit content pages. */

export const featureTruthEn = `
<div class="feature-truth">
  <p><strong>What's in Planit today:</strong> plans, date/place polls, activities, expenses and balances, invites (code, link or QR), plan chat, permissions, share template, calendar, MIA and on-device notifications.</p>
</div>
`;

const commonRelatedEn = [
  { href: 'organizar-viaje-con-amigos/', title: 'Organize a trip with friends', desc: 'From idea to itinerary without chaos' },
  { href: 'dividir-gastos/', title: 'Split expenses', desc: 'Who paid what and how to settle' },
  { href: 'encuestas-fechas/', title: 'Date polls', desc: 'Align the group calendar' },
  { href: 'mia-asistente-ia/', title: 'MIA · AI assistant', desc: 'Build the plan faster' },
];

export const miaDemoEn = {
  note: 'Illustrative demo · nothing sent to servers',
  placeholder: 'e.g. Create a beach weekend plan',
  send: 'Send',
  greeting: 'Hi! I\'m MIA (demo). Pick a suggestion or type something like you\'d ask in the app.',
  actionsLabel: 'Example actions (in the app you confirm them):',
  chips: { playa: 'Beach weekend', cumple: 'Birthday dinner', viaje: 'Trip with polls' },
  demos: {
    playa: {
      user: 'Create a beach weekend plan',
      reply: 'Done! I suggest the plan «Beach weekend». I leave open polls for dates (Aug 15–17 / Aug 22–24) and place (Sitges / Valencia). Sample activities: arrival and check-in, paella, sunset walk. You can edit everything before inviting the group.',
      actions: ['Create plan', 'Date poll', 'Place poll', '3 activities'],
    },
    cumple: {
      user: 'Organize a birthday dinner',
      reply: 'I set up «Birthday dinner» with day options (Fri/Sat) and place options (home / downtown restaurant). I add a «Group gift» activity and a sample expense «Cake» so you can split later. The group votes; you close the decision.',
      actions: ['Create plan', 'Date poll', 'Place poll', 'Activity', 'Sample expense'],
    },
    viaje: {
      user: 'Plan a trip with place and date polls',
      reply: 'I create «Trip with friends» with no fixed date or destination: several options to vote on place and date range, plus 2–3 empty activities for you to fill in (visit, dinner, train). Nobody imposes — the group decides.',
      actions: ['Create plan', 'Date poll', 'Place poll', 'Activities'],
    },
  },
};

export const pagesEn = {
  soporte: {
    title: 'Planit Support — Help & contact | getplanit.app',
    description:
      'Planit support: FAQs about the app and the waitlist. Contact hello@getplanit.app · Buildit Labs.',
    h1: 'Planit Support',
    lede: 'Questions about the waitlist or what the app does? Clear answers and how to reach us.',
    eyebrow: 'Help',
    bodyHtml: `
${featureTruthEn}
<h2>Contact</h2>
<p>Email us at <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. We aim to reply within a reasonable time (internal target: 48 business hours).</p>
<h2>Product status</h2>
<p>Planit is in development. This site is the waitlist for launch on <strong>iOS and Android</strong>. There is no App Store / Google Play link yet.</p>
<h2>Privacy and terms</h2>
<ul>
<li><a href="../privacidad/">Privacy policy</a></li>
<li><a href="../terminos/">Terms and conditions</a></li>
<li><a href="../aviso-legal/">Legal notice</a></li>
<li><a href="../cookies/">Cookie policy</a></li>
</ul>
<h2>Useful guides</h2>
<ul>
<li><a href="../que-es-planit/">What is Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Organize a trip with friends</a></li>
<li><a href="../mia-asistente-ia/">How MIA helps</a></li>
</ul>
`,
    faq: [
      {
        q: 'How do I join the waitlist?',
        a: 'On getplanit.app, in the «Notify me» section: leave your email and accept terms and privacy.',
      },
      {
        q: 'When does the app launch?',
        a: 'When it\'s ready on App Store and Google Play. We\'ll email you if you\'re on the list.',
      },
      {
        q: 'How do I delete my waitlist data?',
        a: 'Email hello@getplanit.app asking to unsubscribe or remove your email.',
      },
      {
        q: 'Is the app free?',
        a: 'Yes at launch. Any future paid plan won\'t block joining a plan, voting, or viewing debts.',
      },
    ],
    related: commonRelatedEn,
  },

  'organizar-despedida': {
    title: 'Organize a bachelor/bachelorette party with friends | Planit',
    description:
      'Organize a bachelor or bachelorette party with friends: vote dates and place, plan activities, split expenses and invite with QR. Planit.',
    h1: 'Organize a farewell party without getting lost in the group chat',
    lede: 'Dates, place, day plan and Airbnb or dinner bills — out of the endless WhatsApp thread.',
    eyebrow: 'Use case',
    bodyHtml: `
${featureTruthEn}
<p>A farewell is a group plan with lots of decisions. In Planit you can:</p>
<ul>
<li><strong>Polls</strong> for date and place until you close them</li>
<li><strong>Activities</strong> for the day (brunch, activity, dinner…)</li>
<li><strong>Shared expenses</strong> and balances at the end</li>
<li><strong>Invite</strong> with link, code or QR</li>
<li><strong>Plan chat</strong> for what doesn\'t fit in a poll</li>
<li>Optional: ask <strong>MIA</strong> for a draft plan and edit it</li>
</ul>
<p>We don\'t sell packages or bookings: you organize; Planit centralizes the plan.</p>
`,
    faq: [
      {
        q: 'Does it work for bachelor and bachelorette parties?',
        a: 'Yes. Same flow: private plan with your group, polls, activities and expenses.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Try the MIA demo', desc: 'Draft plan in seconds' },
      { href: 'organizar-finde/', title: 'Organize a weekend', desc: 'Short getaway' },
      ...commonRelatedEn.slice(0, 2),
    ],
  },

  'organizar-quedada': {
    title: 'App to organize hangouts with friends | Planit',
    description:
      'Organize hangouts with friends: vote day and place, invite with link or QR and split expenses if needed. Less chaos than another WhatsApp group.',
    h1: 'Organize a hangout (for real)',
    lede: 'One plan, the right people, date and place locked in. No eternal group chat.',
    eyebrow: 'Use case',
    bodyHtml: `
${featureTruthEn}
<p>For a typical hangout in Planit:</p>
<ol>
<li>Create the plan (or ask MIA).</li>
<li>Propose date/place options and the group votes.</li>
<li>Close the decision.</li>
<li>If there\'s dinner or tickets, log expenses and settle up.</li>
</ol>
<p>Ideal for dinners, games, after-work drinks or «shall we meet this weekend?».</p>
`,
    faq: [
      {
        q: 'Do I need it for grabbing drinks?',
        a: 'If it\'s two of you and you already agree, no. If you\'re many and never lock a day, yes it helps.',
      },
    ],
    related: commonRelatedEn,
  },

  'organizar-finde': {
    title: 'Organize a weekend or long weekend with friends | Planit',
    description:
      'Organize a weekend or long weekend with friends: date polls, activities, lodging expenses and invites. Planit.',
    h1: 'Organize a weekend or long weekend with friends',
    lede: 'Lock the long weekend, the place and Saturday\'s plan — and don\'t leave the bills for Sunday on WhatsApp.',
    eyebrow: 'Use case',
    bodyHtml: `
${featureTruthEn}
<p>A group weekend usually mixes lodging, meals and plans. In Planit it all lives together:</p>
<ul>
<li>Long-weekend date poll</li>
<li>Activities by day</li>
<li>Apartment/Airbnb and dinner expenses</li>
<li>Invite the rest with QR or link</li>
</ul>
<p>Try the <a href="../mia-asistente-ia/">MIA demo</a> with «beach weekend» — in the app it creates a draft with options to vote on.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Longer trip', desc: 'Same logic, more days' },
      { href: 'organizar-despedida/', title: 'Farewell party', desc: 'Weekend with more logistics' },
      ...commonRelatedEn.slice(1, 3),
    ],
  },

  'mia-asistente-ia': {
    title: 'MIA — Planit AI assistant | Demo',
    description:
      'MIA is Planit\'s AI assistant: helps you create a plan with date/place polls, activities and expenses. Try an illustrative demo in the browser.',
    h1: 'MIA, the shortcut to build the plan',
    lede: 'In the app, MIA proposes a draft (plan, options to vote on, activities, expenses). You review and confirm. Here\'s an illustrative demo.',
    eyebrow: 'AI assistant',
    bodyHtml: `
${featureTruthEn}
<p><strong>What MIA actually does in the app:</strong></p>
<ul>
<li>Create a new plan with title and description</li>
<li>Propose <strong>date and place options</strong> for the group to vote (it doesn\'t close the decision alone)</li>
<li>Suggest sample <strong>activities</strong> and <strong>expenses</strong></li>
<li>Help edit an open plan (add activity or expense)</li>
<li>Voice dictation (microphone) when you use it on mobile</li>
</ul>
<p><strong>What it isn\'t:</strong> it doesn\'t book hotels, doesn\'t pay for you, doesn\'t organize with strangers. It\'s a shortcut; the group still decides.</p>
<p>Below: <strong>browser demo</strong> with sample replies (doesn\'t call real AI; in the app it uses the model and you confirm actions).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">${miaDemoEn.note}</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="${miaDemoEn.placeholder}" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">${miaDemoEn.send}</button>
  </div>
</div>
`,
    faq: [
      {
        q: 'Is the demo the same AI as in the app?',
        a: 'No. Here you see fixed examples to understand the flow. In the app MIA generates real proposals and you accept or edit before saving.',
      },
      {
        q: 'Does MIA pick the date alone?',
        a: 'No. It proposes poll options; the group votes and someone closes the decision in Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Organize a weekend', desc: 'Typical MIA use case' },
      { href: 'encuestas-fechas/', title: 'Polls', desc: 'What the group votes on next' },
      ...commonRelatedEn.slice(0, 2),
    ],
  },

  'que-es-planit': {
    title: 'What is Planit — App to organize plans with friends',
    description:
      'Planit is the app to organize private plans with friends: vote dates and places, activities, shared expenses, chat and AI (MIA). No marketplace or strangers.',
    h1: 'What is Planit',
    lede: 'Planit is the group plan operating system: take dates, places, activities and expenses out of WhatsApp chaos and put them in one place.',
    eyebrow: 'Definition',
    bodyHtml: `
${featureTruthEn}
<p><strong>Planit</strong> is a mobile app (iOS and Android, launching) by <strong>Buildit Labs</strong> to organize <strong>private plans with your people</strong>: trips, hangouts, parties, dinners or farewells.</p>
<p>It\'s not a network to meet people or a map of public plans. It\'s for <strong>your crew</strong>: you invite, vote, organize and settle accounts.</p>
<h2>What\'s included (in the app today)</h2>
<ul>
<li>Date and place polls with decision closing</li>
<li>Plan activities</li>
<li>Shared expenses and settlements («who owes whom»)</li>
<li>Invites by code, link or QR</li>
<li>Plan chat</li>
<li>Permissions / roles</li>
<li>Share a plan template</li>
<li>Export activities to the phone calendar</li>
<li>MIA assistant (AI) to build or edit the plan faster</li>
<li>On-device notifications</li>
</ul>
`,
    faq: [
      {
        q: 'Is Planit free?',
        a: 'Yes at launch. There\'s a waitlist and, later, a possible paid plan that won\'t block joining, voting or viewing debts.',
      },
      {
        q: 'Does it replace WhatsApp?',
        a: 'No. It\'s where the plan lives. WhatsApp stays the bridge to ping the group.',
      },
    ],
    related: commonRelatedEn,
  },

  'organizar-planes-con-amigos': {
    title: 'App to organize plans with friends | Planit',
    description:
      'Organize plans with friends without endless threads: vote dates and places, split expenses, invite with QR and keep the whole plan in one place. Planit waitlist.',
    h1: 'Organize plans with friends without chaos',
    lede: 'Dinners, parties, long weekends or hangouts: stop chasing the group in chat. With Planit the plan has an owner, polls and clear accounts.',
    eyebrow: 'Use case',
    bodyHtml: `
<p>Organizing a plan with friends usually dies in the WhatsApp group: dates mixed with memes, nobody confirms and the organizer burns out.</p>
<h2>How Planit fixes it</h2>
<ol>
<li><strong>Create the plan</strong> with a title and what you already know.</li>
<li><strong>Invite</strong> with link, code or QR.</li>
<li><strong>Vote</strong> on date and place until you close the decision.</li>
<li><strong>Add activities and expenses</strong> as the plan moves forward.</li>
</ol>
<h2>Great for</h2>
<ul>
<li>Group hangouts and dinners</li>
<li>Parties and birthdays</li>
<li>Long weekends and weekends</li>
<li>Any plan where you need to decide and split</li>
</ul>
<p>If you\'re looking for a <a href="../organizar-viaje-con-amigos/">group trip</a>, it fits too: same flow, more depth in activities and expenses.</p>
`,
    faq: [
      {
        q: 'Does everyone need to install the app?',
        a: 'To participate in the plan, yes. The invite link is the fastest way to get the group in.',
      },
      {
        q: 'Is it only for trips?',
        a: 'No. It works for any plan with friends: hangouts, parties, dinners or getaways.',
      },
    ],
    related: commonRelatedEn,
  },

  'organizar-viaje-con-amigos': {
    title: 'How to organize a trip with friends | Planit app',
    description:
      'Organize a trip with friends: vote destination and dates, build the itinerary, split expenses and settle accounts. Alternative to WhatsApp + Excel. Planit.',
    h1: 'Organize a trip with friends, for real',
    lede: 'Propose options, vote, lock dates, add activities and split the Airbnb without drama. All outside the endless thread.',
    eyebrow: 'Group trips',
    bodyHtml: `
<p>The problem isn\'t «finding hotels». It\'s <strong>aligning 6–10 people</strong>, not losing bookings in chat and knowing who paid what when you get back.</p>
<h2>Step by step with Planit</h2>
<ol>
<li>Create the trip and share the link with the group.</li>
<li>Open destination and date polls until you close them.</li>
<li>Add activities (flights, visits, dinners) with owners.</li>
<li>Log shared expenses and check balances.</li>
<li>Settle up when you\'re done.</li>
</ol>
<h2>Why WhatsApp isn\'t enough</h2>
<p>In chat, memes, Booking screenshots and «I can\'t do the 15th» get mixed together. Planit separates <strong>deciding</strong>, <strong>organizing</strong> and <strong>paying</strong>.</p>
<p>Long guide: <a href="../blog/como-organizar-viaje-con-amigos/">how to organize a trip with friends step by step</a>.</p>
`,
    faq: [
      {
        q: 'Does Planit book hotels or flights?',
        a: 'No. You book wherever you want; Planit centralizes the plan, decisions and group expenses.',
      },
      {
        q: 'Can I copy a plan from another trip?',
        a: 'Yes: plan templates/sharing are meant to reuse getaways that worked.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Step-by-step guide', desc: 'Full method for the group trip' },
      { href: 'dividir-gastos/', title: 'Split trip expenses', desc: 'Settle without awkwardness' },
      { href: 'alternativa-a-tricount/', title: 'More than Tricount', desc: 'Expenses + plan + polls' },
      { href: 'encuestas-fechas/', title: 'Align dates', desc: 'Polls that close decisions' },
    ],
  },

  'dividir-gastos': {
    title: 'Split expenses among friends and on trips | Planit',
    description:
      'App to split travel and plan expenses with friends: log who paid, see balances and settle accounts. Alternative to Tricount or Splitwise alone.',
    h1: 'Split expenses without awkwardness',
    lede: 'Lodging, dinners, tickets and gas: log payments, see who owes whom and close the plan with clear accounts.',
    eyebrow: 'Shared expenses',
    bodyHtml: `
<p>Expense-only apps solve money, but not the plan. Planit combines <strong>organization + settlement</strong> in the same place where you\'re already voting and meeting up.</p>
<h2>What you can do</h2>
<ul>
<li>Add expenses with payer and participants</li>
<li>See balances («I owe you / they owe me»)</li>
<li>Settle accounts at the end of the trip or hangout</li>
</ul>
<h2>Try it free on the web</h2>
<p>While the app launches, use the <a href="../herramientas/quien-debe-a-quien/">who owes whom calculator</a>.</p>
<table>
<thead><tr><th></th><th>Tricount / Splitwise only</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Split expenses</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Vote dates / place</td><td>No</td><td>Yes</td></tr>
<tr><td>Plan itinerary</td><td>No</td><td>Yes</td></tr>
<tr><td>Plan chat</td><td>No</td><td>Yes</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: 'Does Planit handle bank payments?',
        a: 'It doesn\'t manage bank payments. It calculates balances so you settle via bank transfer, Venmo, or however you prefer.',
      },
      {
        q: 'Is it an alternative to Tricount?',
        a: 'If you only need expenses, Tricount is enough. If you also organize the trip or hangout, Planit avoids another loose app.',
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternative to Tricount', desc: 'When Planit makes sense' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Web calculator', desc: 'Balances without installing anything' },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Expenses guide', desc: 'Fair method in a group' },
      { href: 'organizar-viaje-con-amigos/', title: 'Trip with friends', desc: 'The full context' },
    ],
  },

  'encuestas-fechas': {
    title: 'Date poll with friends | Doodle alternative — Planit',
    description:
      'Align dates with friends without another spreadsheet: availability polls, decision closing and plan invite. Doodle alternative built for real groups.',
    h1: 'Date polls that actually get closed',
    lede: 'Propose options, vote and lock the date. No chasing people in the group or endless polls.',
    eyebrow: 'Decide together',
    bodyHtml: `
<p>Doodle works for voting. The problem starts after: the plan still lives on WhatsApp. Planit puts the poll <strong>inside the plan</strong> (place, activities, expenses).</p>
<h2>Flow</h2>
<ol>
<li>The organizer proposes dates (or places).</li>
<li>The group votes.</li>
<li>The winning option is closed.</li>
<li>You keep going in the same plan with activities and expenses.</li>
</ol>
<p>Web tool: <a href="../herramientas/encuesta-fechas/">date poll generator</a> to share on WhatsApp while the app launches.</p>
`,
    faq: [
      {
        q: 'Is it better than Doodle?',
        a: 'For voting a slot only, Doodle is fine. If the vote starts a trip or party, Planit avoids jumping tools.',
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternative to Doodle', desc: 'Clear comparison' },
      { href: 'herramientas/encuesta-fechas/', title: 'Web generator', desc: 'Share options now' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Dates guide', desc: 'Tricks to get votes' },
      { href: 'organizar-planes-con-amigos/', title: 'Organize plans', desc: 'Overview' },
    ],
  },

  'planit-vs-whatsapp': {
    title: 'Planit vs WhatsApp for organizing plans with friends',
    description:
      'WhatsApp is chat. Planit is where the plan lives: polls, activities and expenses. Comparison for when you need more than the group chat.',
    h1: 'WhatsApp coordinates. Planit organizes.',
    lede: 'We don\'t replace chat: we free it from the dirty work of aligning dates, lists and debts.',
    eyebrow: 'Comparison',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Conversation</td><td>Excellent</td><td>Plan chat (focused)</td></tr>
<tr><td>Vote dates / place</td><td>Chaotic</td><td>Polls with closing</td></tr>
<tr><td>Who owes whom</td><td>Lost notes</td><td>Expenses and balances</td></tr>
<tr><td>Plan status</td><td>Have to ask</td><td>Visible to everyone</td></tr>
<tr><td>Invite the group</td><td>Add to chat</td><td>Link / QR to plan</td></tr>
</tbody>
</table>
<p>Use WhatsApp to ping («join the plan»). Use Planit so the plan doesn\'t get lost in 200 messages.</p>
<p>Also read: <a href="../blog/dejar-de-organizar-por-whatsapp/">stop organizing plans on WhatsApp alone</a>.</p>
`,
    faq: [
      {
        q: 'Do I have to pull people off WhatsApp?',
        a: 'No. Planit coexists: chat stays social; the plan has its own space.',
      },
    ],
    related: commonRelatedEn,
  },

  'alternativa-a-doodle': {
    title: 'Doodle alternative for meeting friends | Planit',
    description:
      'Looking for a Doodle alternative for friends: Planit combines date polls with the full plan (place, expenses, activities). Waitlist.',
    h1: 'Doodle alternative (for real plans)',
    lede: 'Voting a calendar slot is just the start. Planit continues when you need to organize the rest.',
    eyebrow: 'Comparison',
    bodyHtml: `
<p><strong>Doodle</strong> shines on availability. It falls short when the same group also needs to pick a place, split expenses or keep an itinerary.</p>
<h2>When to use Planit</h2>
<ul>
<li>Trip or getaway with friends</li>
<li>Farewell / party with several decisions</li>
<li>Recurring hangouts where the same person always organizes</li>
</ul>
<h2>When to stay on Doodle</h2>
<ul>
<li>You only need a slot (one-off meeting, class, board meeting)</li>
<li>There are no shared expenses or itinerary</li>
</ul>
`,
    faq: [
      {
        q: 'Can I do just the poll?',
        a: 'Yes, but Planit\'s value shows up when the plan continues after the vote.',
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Date polls', desc: 'How they work in Planit' },
      { href: 'herramientas/encuesta-fechas/', title: 'Web generator', desc: 'While the app launches' },
      ...commonRelatedEn.slice(0, 2),
    ],
  },

  'alternativa-a-tricount': {
    title: 'Tricount alternative for trips with friends | Planit',
    description:
      'Tricount alternative that also organizes the trip: polls, activities and expenses in one app. Planit for friend groups.',
    h1: 'Tricount alternative (plan included)',
    lede: 'Tricount splits bills. Planit splits bills and also closes dates, activities and invites for the same trip.',
    eyebrow: 'Comparison',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Expenses and balances</td><td>Core</td><td>Yes</td></tr>
<tr><td>Multi-currency</td><td>Strong</td><td>Evolving</td></tr>
<tr><td>Organize the trip</td><td>No</td><td>Yes</td></tr>
<tr><td>Polls</td><td>No</td><td>Yes</td></tr>
</tbody>
</table>
<p>If you already use Tricount and only want expenses, no need to switch. If the pain is «the whole trip», Planit avoids chaining three apps.</p>
`,
    faq: [
      {
        q: 'Does it import expenses from Tricount?',
        a: 'Not at launch. You start the plan in Planit or log expenses there during the trip.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Split expenses', desc: 'Feature detail' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculator', desc: 'Try splitting now' },
      { href: 'organizar-viaje-con-amigos/', title: 'Trip with friends', desc: 'Full use case' },
      { href: 'alternativa-a-doodle/', title: 'Alternative to Doodle', desc: 'The dates side' },
    ],
  },

  'blog/como-organizar-viaje-con-amigos': {
    title: 'How to organize a trip with friends step by step (2026) | Planit',
    description:
      'Guide to organize a group trip: destination, dates, budget, bookings, itinerary and expenses. Clear method + how Planit helps.',
    h1: 'How to organize a trip with friends step by step',
    lede: 'A simple method so the trip happens: decide, commit, organize and settle.',
    eyebrow: 'Guide · Trips',
    bodyHtml: `
<p>Updated 2026-08-06. Built for friend groups.</p>
<h2>1. Name an organizer (or two)</h2>
<p>Without a plan owner, nobody pushes. The organizer doesn\'t pay for everything — they just keep the thread.</p>
<h2>2. Lock dates before destination (or the other way, but one first)</h2>
<p>Two open variables at once kill the plan. Use a <a href="../../encuestas-fechas/">date poll</a> with a deadline.</p>
<h2>3. Budget per person</h2>
<p>Agree on a range (lodging + meals + fun). Avoids resentment mid-trip.</p>
<h2>4. One place for bookings and plan</h2>
<p>Screenshots on WhatsApp get lost. Centralize links, times and owners.</p>
<h2>5. Expenses from day 1</h2>
<p>Don\'t wait until the airport on the way back. Log on the spot and <a href="../../dividir-gastos/">settle</a> at the end.</p>
<h2>6. Flexible day by day</h2>
<p>Leave gaps. The perfect on-paper itinerary is the first thing the group breaks.</p>
`,
    faq: [
      {
        q: 'What\'s a good group size?',
        a: '4–8 is usually the sweet spot. More than 10 needs roles and polls for sure.',
      },
    ],
    related: commonRelatedEn,
  },

  'blog/como-repartir-gastos-viaje': {
    title: 'How to split trip expenses with friends | Planit',
    description:
      'How to split travel expenses in a group fairly: what to share, how to log and how to settle without awkwardness.',
    h1: 'How to split trip expenses with friends',
    lede: 'Clear rules + ongoing logging = zero drama when you get back.',
    eyebrow: 'Guide · Expenses',
    bodyHtml: `
<h2>Agree what\'s shared</h2>
<p>Airbnb yes, personal treats no (unless the group says otherwise).</p>
<h2>One person doesn\'t have to front everything</h2>
<p>Rotate big payments or settle on the spot.</p>
<h2>Log while it\'s fresh</h2>
<p>Photo of the receipt + amount the same day. Collective memory is bad accounting.</p>
<h2>Simple settlement</h2>
<p>At the end, minimize transfers: A owes B, C is even, etc. Try the <a href="../../herramientas/quien-debe-a-quien/">calculator</a>.</p>
`,
    faq: [],
    related: commonRelatedEn,
  },

  'blog/como-cuadrar-fechas-con-amigos': {
    title: 'How to align dates with friends (without dying trying)',
    description:
      'Tricks to make the date poll work: deadlines, few options and closing. Practical alternative to endless Doodle.',
    h1: 'How to align dates with friends',
    lede: 'Fewer options, clear deadline and someone who closes. That\'s how people actually vote.',
    eyebrow: 'Guide · Dates',
    bodyHtml: `
<ul>
<li>Maximum 3–5 options</li>
<li>Voting deadline (48–72 h)</li>
<li>The organizer closes even if it\'s not unanimous</li>
<li>After the vote, the plan stays in the same place</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Generate a poll</a> or use <a href="../../encuestas-fechas/">Planit</a> when it\'s available.</p>
`,
    faq: [],
    related: commonRelatedEn,
  },

  'blog/dejar-de-organizar-por-whatsapp': {
    title: 'Stop organizing plans on WhatsApp alone',
    description:
      'Signs that the WhatsApp group isn\'t enough for trips or hangouts anymore, and what to put in its place.',
    h1: 'Stop organizing plans on WhatsApp alone',
    lede: 'Chat is perfect for talking. It\'s terrible as the plan database.',
    eyebrow: 'Guide · Habits',
    bodyHtml: `
<h2>Warning signs</h2>
<ul>
<li>You re-ask the same thing every week</li>
<li>Decisions get buried at the top</li>
<li>Expenses live in random notes</li>
<li>The organizer is burned out</li>
</ul>
<p>Comparison: <a href="../../planit-vs-whatsapp/">Planit vs WhatsApp</a>.</p>
`,
    faq: [],
    related: commonRelatedEn,
  },
};

export const blogIndexEn = {
  title: 'Guides to organize plans and trips with friends | Planit',
  description:
    'Planit blog: how to organize group trips, split expenses, align dates and leave WhatsApp chaos behind.',
  h1: 'Planit Guides',
  lede: 'Practical content for the group organizer.',
  eyebrow: 'Blog',
  bodyHtml: `
<p>Practical guides to organize plans and trips with friends — no influencer fluff.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>How to organize a trip with friends</strong><span>Step by step from idea to settling up</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>How to split trip expenses</strong><span>Fair method without awkwardness</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>How to align dates with friends</strong><span>So the poll doesn\'t die</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Stop organizing on WhatsApp</strong><span>When chat isn\'t enough</span></a>
</div>
`,
  faq: [],
  related: [],
};

export const toolsEn = {
  'herramientas/quien-debe-a-quien': {
    title: 'Who owes whom calculator — split expenses | Planit',
    description:
      'Free calculator to see who owes whom on a trip or plan with friends. No sign-up. Made by Planit.',
    h1: 'Who owes whom',
    lede: 'Add what each person paid. We show balances and minimum transfers.',
    eyebrow: 'Free tool',
    bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Name</label>
      <input id="person-name" type="text" placeholder="Alex" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Paid (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Add</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Calculate</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>Want this inside the trip, with polls and itinerary? <a href="../../dividir-gastos/">See how Planit splits expenses</a>.</p>
`,
    faq: [
      {
        q: 'Do you store this data?',
        a: 'No. Everything runs in your browser. We don\'t send amounts to any server.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Split expenses in Planit', desc: 'The in-app version' },
      { href: 'alternativa-a-tricount/', title: 'Vs Tricount', desc: 'Comparison' },
    ],
  },

  'herramientas/encuesta-fechas': {
    title: 'Date poll generator for friends | Planit',
    description:
      'Create a date poll message for WhatsApp in seconds. Quick Doodle alternative while Planit launches.',
    h1: 'Date poll generator',
    lede: 'Enter the plan and options. Copy a message ready for the group.',
    eyebrow: 'Free tool',
    bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Plan name</label>
  <input id="poll-title" type="text" placeholder="Long weekend in Valencia">
  <label for="poll-options">Options (one per line)</label>
  <textarea id="poll-options" rows="5" placeholder="Mar 12–15&#10;Mar 19–22&#10;Apr 2–5"></textarea>
  <label for="poll-deadline">Voting deadline (optional)</label>
  <input id="poll-deadline" type="text" placeholder="Friday at 8:00 PM">
  <button type="button" class="btn-primary" id="build-poll">Generate message</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copy</button>
</div>
<p>When Planit is live, the poll will live <a href="../../encuestas-fechas/">inside the plan</a> with real closing — not just a message.</p>
`,
    faq: [],
    related: [
      { href: 'encuestas-fechas/', title: 'Polls in Planit', desc: 'Full product' },
      { href: 'alternativa-a-doodle/', title: 'Vs Doodle', desc: 'Comparison' },
    ],
  },

  'herramientas/mensaje-whatsapp': {
    title: 'WhatsApp message generator to invite to the plan | Planit',
    description:
      'Create a WhatsApp-ready message and invite your group to organize the plan in Planit (link, code or QR when you have the app).',
    h1: 'WhatsApp message to invite to the plan',
    lede: 'WhatsApp pings. Planit organizes. Copy a clear text for the group.',
    eyebrow: 'Free tool',
    bodyHtml: `
${featureTruthEn}
<p>In the app you invite with <strong>link, code or QR</strong>. Meanwhile, this generator gives you a clean message for chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Plan name</label>
  <input id="wa-plan" type="text" placeholder="Long weekend in Valencia">
  <label for="wa-detail">Optional detail</label>
  <input id="wa-detail" type="text" placeholder="We vote dates there and split expenses">
  <label for="wa-link">Link or code (if you have it)</label>
  <input id="wa-link" type="text" placeholder="https://… or code ABC123">
  <button type="button" class="btn-primary" id="wa-build">Generate message</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copy</button>
</div>
`,
    faq: [
      {
        q: 'Does this send the message automatically?',
        a: 'No. It only generates the text; you paste it in WhatsApp. In the app, native share does the same with the real plan link.',
      },
    ],
    related: [
      { href: 'planit-vs-whatsapp/', title: 'Planit vs WhatsApp', desc: 'Why chat isn\'t enough' },
      { href: 'organizar-quedada/', title: 'Organize a hangout', desc: 'Use case' },
    ],
  },
};
