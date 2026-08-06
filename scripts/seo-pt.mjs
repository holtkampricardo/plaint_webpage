/** Portuguese SEO content for Planit content pages. */

export const featureTruthPt = `
<div class="feature-truth">
  <p><strong>O que o Planit oferece hoje:</strong> planos, enquetes de datas/lugares, atividades, despesas e saldos, convites (código, link ou QR), chat do plano, permissões, partilha de modelo, calendário, MIA e notificações no dispositivo.</p>
</div>
`;

const commonRelatedPt = [
  { href: 'organizar-viaje-con-amigos/', title: 'Organizar uma viagem com amigos', desc: 'Da ideia ao itinerário sem caos' },
  { href: 'dividir-gastos/', title: 'Dividir despesas', desc: 'Quem pagou o quê e como acertar' },
  { href: 'encuestas-fechas/', title: 'Enquetes de datas', desc: 'Alinhar o calendário do grupo' },
  { href: 'mia-asistente-ia/', title: 'MIA · Assistente de IA', desc: 'Construir o plano mais rápido' },
];

export const miaDemoPt = {
  note: 'Demo ilustrativa · nada é enviado para servidores',
  placeholder: 'ex.: Cria um plano de fim de semana na praia',
  send: 'Enviar',
  greeting: 'Olá! Sou a MIA (demo). Escolhe uma sugestão ou escreve algo como perguntarias na app.',
  actionsLabel: 'Exemplos de ações (na app tu confirmas):',
  chips: { playa: 'Fim de semana na praia', cumple: 'Jantar de aniversário', viaje: 'Viagem com enquetes' },
  demos: {
    playa: {
      user: 'Cria um plano de fim de semana na praia',
      reply: 'Feito! Sugiro o plano «Fim de semana na praia». Deixo enquetes abertas para as datas (15–17 ago / 22–24 ago) e o lugar (Sitges / Valência). Atividades exemplo: chegada e check-in, paella, passeio ao pôr do sol. Podes editar tudo antes de convidar o grupo.',
      actions: ['Criar plano', 'Enquete de datas', 'Enquete de lugar', '3 atividades'],
    },
    cumple: {
      user: 'Organiza um jantar de aniversário',
      reply: 'Configuro «Jantar de aniversário» com opções de dia (sex/sáb) e de lugar (casa / restaurante no centro). Adiciono uma atividade «Prenda em grupo» e uma despesa exemplo «Bolo» para dividirem depois. O grupo vota; tu fechas a decisão.',
      actions: ['Criar plano', 'Enquete de datas', 'Enquete de lugar', 'Atividade', 'Despesa exemplo'],
    },
    viaje: {
      user: 'Planeia uma viagem com enquetes de lugar e datas',
      reply: 'Crio «Viagem com amigos» sem data ou destino fixo: várias opções para votar no lugar e no intervalo de datas, mais 2–3 atividades vazias para preencheres (visita, jantar, comboio). Ninguém impõe — o grupo decide.',
      actions: ['Criar plano', 'Enquete de datas', 'Enquete de lugar', 'Atividades'],
    },
  },
};

export const pagesPt = {
  soporte: {
    title: 'Suporte Planit — Ajuda e contacto | getplanit.app',
    description:
      'Suporte Planit: perguntas frequentes sobre a app e a lista de espera. Contacto hello@getplanit.app · Buildit Labs.',
    h1: 'Suporte Planit',
    lede: 'Dúvidas sobre a lista de espera ou o que a app faz? Respostas claras e como nos contactar.',
    eyebrow: 'Ajuda',
    bodyHtml: `
${featureTruthPt}
<h2>Contacto</h2>
<p>Escreve-nos para <a href="mailto:hello@getplanit.app">hello@getplanit.app</a>. Procuramos responder num prazo razoável (objetivo interno: 48 horas úteis).</p>
<h2>Estado do produto</h2>
<p>O Planit está em desenvolvimento. Este site é a lista de espera para o lançamento em <strong>iOS e Android</strong>. Ainda não há link para a App Store / Google Play.</p>
<h2>Privacidade e termos</h2>
<ul>
<li><a href="../privacidad/">Política de privacidade</a></li>
<li><a href="../terminos/">Termos e condições</a></li>
<li><a href="../aviso-legal/">Aviso legal</a></li>
<li><a href="../cookies/">Política de cookies</a></li>
</ul>
<h2>Guias úteis</h2>
<ul>
<li><a href="../que-es-planit/">O que é o Planit</a></li>
<li><a href="../blog/como-organizar-viaje-con-amigos/">Organizar uma viagem com amigos</a></li>
<li><a href="../mia-asistente-ia/">Como a MIA ajuda</a></li>
</ul>
`,
    faq: [
      {
        q: 'Como entro na lista de espera?',
        a: 'Em getplanit.app, na secção «Avisem-me»: deixa o teu email e aceita os termos e a privacidade.',
      },
      {
        q: 'Quando é que a app é lançada?',
        a: 'Quando estiver pronta na App Store e Google Play. Vamos enviar-te um email se estiveres na lista.',
      },
      {
        q: 'Como apago os meus dados da lista de espera?',
        a: 'Envia um email para hello@getplanit.app a pedir para cancelar a subscrição ou remover o teu email.',
      },
      {
        q: 'A app é gratuita?',
        a: 'Sim no lançamento. Qualquer futuro plano pago não vai bloquear a entrada num plano, o voto ou a consulta de dívidas.',
      },
    ],
    related: commonRelatedPt,
  },

  'organizar-despedida': {
    title: 'Organizar uma despedida de solteiro/solteira com amigos | Planit',
    description:
      'Organiza uma despedida de solteiro ou solteira com amigos: vota datas e lugar, planeia atividades, divide despesas e convida com QR. Planit.',
    h1: 'Organizar uma despedida sem se perder no grupo de chat',
    lede: 'Datas, lugar, plano do dia e contas do Airbnb ou do jantar — fora do fio interminável do WhatsApp.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruthPt}
<p>Uma despedida é um plano de grupo com muitas decisões. No Planit podes:</p>
<ul>
<li><strong>Enquetes</strong> para data e lugar até as fechares</li>
<li><strong>Atividades</strong> para o dia (brunch, atividade, jantar…)</li>
<li><strong>Despesas partilhadas</strong> e saldos no final</li>
<li><strong>Convidar</strong> com link, código ou QR</li>
<li><strong>Chat do plano</strong> para o que não cabe numa enquete</li>
<li>Opcional: pedir à <strong>MIA</strong> um rascunho de plano e editá-lo</li>
</ul>
<p>Não vendemos pacotes nem reservas: tu organizas; o Planit centraliza o plano.</p>
`,
    faq: [
      {
        q: 'Funciona para despedidas de solteiro e de solteira?',
        a: 'Sim. Mesmo fluxo: plano privado com o teu grupo, enquetes, atividades e despesas.',
      },
    ],
    related: [
      { href: 'mia-asistente-ia/', title: 'Experimentar a demo da MIA', desc: 'Rascunho de plano em segundos' },
      { href: 'organizar-finde/', title: 'Organizar um fim de semana', desc: 'Escapadinha curta' },
      ...commonRelatedPt.slice(0, 2),
    ],
  },

  'organizar-quedada': {
    title: 'App para organizar encontros com amigos | Planit',
    description:
      'Organiza encontros com amigos: vota o dia e o lugar, convida com link ou QR e divide despesas se precisares. Menos caos do que mais um grupo de WhatsApp.',
    h1: 'Organizar um encontro (a sério)',
    lede: 'Um plano, as pessoas certas, data e lugar fechados. Sem grupo de chat eterno.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruthPt}
<p>Para um encontro típico no Planit:</p>
<ol>
<li>Cria o plano (ou pede à MIA).</li>
<li>Propõe opções de data/lugar e o grupo vota.</li>
<li>Fecha a decisão.</li>
<li>Se houver jantar ou bilhetes, regista despesas e acertem as contas.</li>
</ol>
<p>Ideal para jantares, jogos, saídas depois do trabalho ou «vamos encontrar-nos este fim de semana?».</p>
`,
    faq: [
      {
        q: 'Preciso disto só para tomar uma bebida?',
        a: 'Se são os dois e já estão de acordo, não. Se são muitos e nunca fecham um dia, sim, ajuda.',
      },
    ],
    related: commonRelatedPt,
  },

  'organizar-finde': {
    title: 'Organizar um fim de semana ou fim de semana prolongado com amigos | Planit',
    description:
      'Organiza um fim de semana ou fim de semana prolongado com amigos: enquetes de datas, atividades, despesas de alojamento e convites. Planit.',
    h1: 'Organizar um fim de semana ou fim de semana prolongado com amigos',
    lede: 'Fecha o fim de semana prolongado, o lugar e o plano de sábado — e não deixes as contas de domingo no WhatsApp.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
${featureTruthPt}
<p>Um fim de semana em grupo costuma juntar alojamento, refeições e planos. No Planit tudo vive junto:</p>
<ul>
<li>Enquete de datas para o fim de semana prolongado</li>
<li>Atividades por dia</li>
<li>Despesas de apartamento/Airbnb e jantares</li>
<li>Convida o resto do grupo com QR ou link</li>
</ul>
<p>Experimenta a <a href="../mia-asistente-ia/">demo da MIA</a> com «fim de semana na praia» — na app, cria um rascunho com opções para votar.</p>
`,
    faq: [],
    related: [
      { href: 'organizar-viaje-con-amigos/', title: 'Viagem mais longa', desc: 'Mesma lógica, mais dias' },
      { href: 'organizar-despedida/', title: 'Festa de despedida', desc: 'Fim de semana com mais logística' },
      ...commonRelatedPt.slice(1, 3),
    ],
  },

  'mia-asistente-ia': {
    title: 'MIA — Assistente de IA do Planit | Demo',
    description:
      'A MIA é a assistente de IA do Planit: ajuda-te a criar um plano com enquetes de datas/lugares, atividades e despesas. Experimenta uma demo ilustrativa no navegador.',
    h1: 'MIA, o atalho para construir o plano',
    lede: 'Na app, a MIA propõe um rascunho (plano, opções para votar, atividades, despesas). Tu revês e confirmas. Aqui está uma demo ilustrativa.',
    eyebrow: 'Assistente de IA',
    bodyHtml: `
${featureTruthPt}
<p><strong>O que a MIA realmente faz na app:</strong></p>
<ul>
<li>Criar um novo plano com título e descrição</li>
<li>Propor <strong>opções de data e lugar</strong> para o grupo votar (não fecha a decisão sozinha)</li>
<li>Sugerir <strong>atividades</strong> e <strong>despesas</strong> exemplo</li>
<li>Ajudar a editar um plano aberto (adicionar atividade ou despesa)</li>
<li>Ditado por voz (microfone) quando a usas no telemóvel</li>
</ul>
<p><strong>O que não é:</strong> não reserva hotéis, não paga por ti, não organiza com estranhos. É um atalho; o grupo continua a decidir.</p>
<p>Abaixo: <strong>demo no navegador</strong> com respostas de exemplo (não chama IA real; na app usa o modelo e tu confirmas as ações).</p>

<div class="tool-panel mia-demo" id="mia-demo">
  <p class="mia-demo-note">${miaDemoPt.note}</p>
  <div class="mia-chat" id="mia-chat" aria-live="polite"></div>
  <div class="mia-chips" id="mia-chips"></div>
  <div class="tool-row" style="grid-template-columns:1fr auto;margin-top:.75rem">
    <input id="mia-input" type="text" placeholder="${miaDemoPt.placeholder}" autocomplete="off">
    <button type="button" class="btn-primary" id="mia-send">${miaDemoPt.send}</button>
  </div>
</div>
`,
    faq: [
      {
        q: 'A demo é a mesma IA que está na app?',
        a: 'Não. Aqui vês exemplos fixos para perceber o fluxo. Na app, a MIA gera propostas reais que aceitas ou editas antes de guardar.',
      },
      {
        q: 'A MIA escolhe a data sozinha?',
        a: 'Não. Propõe opções de enquete; o grupo vota e alguém fecha a decisão no Planit.',
      },
    ],
    related: [
      { href: 'organizar-finde/', title: 'Organizar um fim de semana', desc: 'Caso de uso típico da MIA' },
      { href: 'encuestas-fechas/', title: 'Enquetes', desc: 'No que o grupo vota a seguir' },
      ...commonRelatedPt.slice(0, 2),
    ],
  },

  'que-es-planit': {
    title: 'O que é o Planit — App para organizar planos com amigos',
    description:
      'O Planit é a app para organizar planos privados com amigos: votar datas e lugares, atividades, despesas partilhadas, chat e IA (MIA). Sem marketplace nem estranhos.',
    h1: 'O que é o Planit',
    lede: 'O Planit é o sistema operativo do plano de grupo: tira datas, lugares, atividades e despesas do caos do WhatsApp e junta tudo num só lugar.',
    eyebrow: 'Definição',
    bodyHtml: `
${featureTruthPt}
<p>O <strong>Planit</strong> é uma app móvel (iOS e Android, a lançar) da <strong>Buildit Labs</strong> para organizar <strong>planos privados com o teu pessoal</strong>: viagens, encontros, festas, jantares ou despedidas.</p>
<p>Não é uma rede para conhecer pessoas nem um mapa de planos públicos. É para o <strong>teu grupo</strong>: tu convidas, votas, organizas e acertas contas.</p>
<h2>O que está incluído (na app hoje)</h2>
<ul>
<li>Enquetes de datas e lugares com fecho de decisão</li>
<li>Atividades do plano</li>
<li>Despesas partilhadas e acertos («quem deve a quem»)</li>
<li>Convites por código, link ou QR</li>
<li>Chat do plano</li>
<li>Permissões / funções</li>
<li>Partilhar um modelo de plano</li>
<li>Exportar atividades para o calendário do telemóvel</li>
<li>Assistente MIA (IA) para construir ou editar o plano mais rápido</li>
<li>Notificações no dispositivo</li>
</ul>
`,
    faq: [
      {
        q: 'O Planit é gratuito?',
        a: 'Sim no lançamento. Há uma lista de espera e, mais tarde, um possível plano pago que não vai bloquear a entrada, o voto ou a consulta de dívidas.',
      },
      {
        q: 'Substitui o WhatsApp?',
        a: 'Não. É onde o plano vive. O WhatsApp continua a ser a ponte para avisar o grupo.',
      },
    ],
    related: commonRelatedPt,
  },

  'organizar-planes-con-amigos': {
    title: 'App para organizar planos com amigos | Planit',
    description:
      'Organiza planos com amigos sem fios de conversa intermináveis: vota datas e lugares, divide despesas, convida com QR e mantém todo o plano num só lugar. Lista de espera Planit.',
    h1: 'Organizar planos com amigos sem caos',
    lede: 'Jantares, festas, fins de semana prolongados ou encontros: para de perseguir o grupo no chat. Com o Planit, o plano tem um responsável, enquetes e contas claras.',
    eyebrow: 'Caso de uso',
    bodyHtml: `
<p>Organizar um plano com amigos costuma morrer no grupo de WhatsApp: as datas misturam-se com memes, ninguém confirma e quem organiza esgota-se.</p>
<h2>Como o Planit resolve isto</h2>
<ol>
<li><strong>Cria o plano</strong> com um título e o que já sabes.</li>
<li><strong>Convida</strong> com link, código ou QR.</li>
<li><strong>Vota</strong> a data e o lugar até fechar a decisão.</li>
<li><strong>Adiciona atividades e despesas</strong> à medida que o plano avança.</li>
</ol>
<h2>Ótimo para</h2>
<ul>
<li>Encontros e jantares em grupo</li>
<li>Festas e aniversários</li>
<li>Fins de semana prolongados e fins de semana</li>
<li>Qualquer plano em que seja preciso decidir e dividir</li>
</ul>
<p>Se procuras uma <a href="../organizar-viaje-con-amigos/">viagem em grupo</a>, também serve: mesmo fluxo, mais profundidade em atividades e despesas.</p>
`,
    faq: [
      {
        q: 'Toda a gente precisa de instalar a app?',
        a: 'Para participar no plano, sim. O link de convite é a forma mais rápida de trazer o grupo.',
      },
      {
        q: 'É só para viagens?',
        a: 'Não. Funciona para qualquer plano com amigos: encontros, festas, jantares ou escapadinhas.',
      },
    ],
    related: commonRelatedPt,
  },

  'organizar-viaje-con-amigos': {
    title: 'Como organizar uma viagem com amigos | App Planit',
    description:
      'Organiza uma viagem com amigos: vota destino e datas, constrói o itinerário, divide despesas e acerta contas. Alternativa ao WhatsApp + Excel. Planit.',
    h1: 'Organizar uma viagem com amigos, a sério',
    lede: 'Propõe opções, vota, fecha as datas, adiciona atividades e divide o Airbnb sem drama. Tudo fora do fio interminável.',
    eyebrow: 'Viagens em grupo',
    bodyHtml: `
<p>O problema não é «encontrar hotéis». É <strong>alinhar 6 a 10 pessoas</strong>, não perder reservas no chat e saber quem pagou o quê quando voltarem.</p>
<h2>Passo a passo com o Planit</h2>
<ol>
<li>Cria a viagem e partilha o link com o grupo.</li>
<li>Abre enquetes de destino e datas até as fechares.</li>
<li>Adiciona atividades (voos, visitas, jantares) com responsáveis.</li>
<li>Regista despesas partilhadas e verifica os saldos.</li>
<li>Acertem as contas quando terminarem.</li>
</ol>
<h2>Porque é que o WhatsApp não chega</h2>
<p>No chat misturam-se memes, capturas do Booking e «não posso no dia 15». O Planit separa <strong>decidir</strong>, <strong>organizar</strong> e <strong>pagar</strong>.</p>
<p>Guia completo: <a href="../blog/como-organizar-viaje-con-amigos/">como organizar uma viagem com amigos passo a passo</a>.</p>
`,
    faq: [
      {
        q: 'O Planit reserva hotéis ou voos?',
        a: 'Não. Reservas onde quiseres; o Planit centraliza o plano, as decisões e as despesas do grupo.',
      },
      {
        q: 'Posso copiar um plano de outra viagem?',
        a: 'Sim: os modelos/partilha de planos servem exatamente para reutilizar escapadinhas que resultaram.',
      },
    ],
    related: [
      { href: 'blog/como-organizar-viaje-con-amigos/', title: 'Guia passo a passo', desc: 'Método completo para a viagem em grupo' },
      { href: 'dividir-gastos/', title: 'Dividir despesas de viagem', desc: 'Acertar contas sem constrangimento' },
      { href: 'alternativa-a-tricount/', title: 'Mais do que o Tricount', desc: 'Despesas + plano + enquetes' },
      { href: 'encuestas-fechas/', title: 'Alinhar datas', desc: 'Enquetes que fecham decisões' },
    ],
  },

  'dividir-gastos': {
    title: 'Dividir despesas entre amigos e em viagens | Planit',
    description:
      'App para dividir despesas de viagens e planos com amigos: regista quem pagou, vê os saldos e acerta contas. Alternativa ao Tricount ou Splitwise sozinhos.',
    h1: 'Dividir despesas sem constrangimento',
    lede: 'Alojamento, jantares, bilhetes e combustível: regista pagamentos, vê quem deve a quem e fecha o plano com contas claras.',
    eyebrow: 'Despesas partilhadas',
    bodyHtml: `
<p>As apps só de despesas resolvem o dinheiro, mas não o plano. O Planit combina <strong>organização + acerto de contas</strong> no mesmo lugar onde já estás a votar e a combinar encontros.</p>
<h2>O que podes fazer</h2>
<ul>
<li>Adicionar despesas com pagador e participantes</li>
<li>Ver saldos («devo-te / devem-me»)</li>
<li>Acertar contas no final da viagem ou do encontro</li>
</ul>
<h2>Experimenta grátis na web</h2>
<p>Enquanto a app não é lançada, usa a <a href="../herramientas/quien-debe-a-quien/">calculadora de quem deve a quem</a>.</p>
<table>
<thead><tr><th></th><th>Só Tricount / Splitwise</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Dividir despesas</td><td>Sim</td><td>Sim</td></tr>
<tr><td>Votar datas / lugar</td><td>Não</td><td>Sim</td></tr>
<tr><td>Planear itinerário</td><td>Não</td><td>Sim</td></tr>
<tr><td>Chat do plano</td><td>Não</td><td>Sim</td></tr>
</tbody>
</table>
`,
    faq: [
      {
        q: 'O Planit trata de pagamentos bancários?',
        a: 'Não gere pagamentos bancários. Calcula os saldos para acertares por transferência, Venmo ou o que preferires.',
      },
      {
        q: 'É uma alternativa ao Tricount?',
        a: 'Se só precisas de despesas, o Tricount chega. Se também organizas a viagem ou o encontro, o Planit evita mais uma app à parte.',
      },
    ],
    related: [
      { href: 'alternativa-a-tricount/', title: 'Alternativa ao Tricount', desc: 'Quando o Planit faz sentido' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculadora web', desc: 'Saldos sem instalar nada' },
      { href: 'blog/como-repartir-gastos-viaje/', title: 'Guia de despesas', desc: 'Método justo em grupo' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viagem com amigos', desc: 'O contexto completo' },
    ],
  },

  'encuestas-fechas': {
    title: 'Enquete de datas com amigos | Alternativa ao Doodle — Planit',
    description:
      'Alinha datas com amigos sem mais uma folha de cálculo: enquetes de disponibilidade, fecho de decisão e convite para o plano. Alternativa ao Doodle feita para grupos reais.',
    h1: 'Enquetes de datas que se fecham mesmo',
    lede: 'Propõe opções, vota e fecha a data. Sem perseguir pessoas no grupo nem enquetes intermináveis.',
    eyebrow: 'Decidir juntos',
    bodyHtml: `
<p>O Doodle funciona para votar. O problema começa depois: o plano continua a viver no WhatsApp. O Planit coloca a enquete <strong>dentro do plano</strong> (lugar, atividades, despesas).</p>
<h2>Fluxo</h2>
<ol>
<li>Quem organiza propõe datas (ou lugares).</li>
<li>O grupo vota.</li>
<li>A opção vencedora é fechada.</li>
<li>Continuas no mesmo plano com atividades e despesas.</li>
</ol>
<p>Ferramenta web: <a href="../herramientas/encuesta-fechas/">gerador de enquete de datas</a> para partilhar no WhatsApp enquanto a app não é lançada.</p>
`,
    faq: [
      {
        q: 'É melhor do que o Doodle?',
        a: 'Para votar só um horário, o Doodle serve. Se a votação der início a uma viagem ou festa, o Planit evita mudar de ferramenta.',
      },
    ],
    related: [
      { href: 'alternativa-a-doodle/', title: 'Alternativa ao Doodle', desc: 'Comparação clara' },
      { href: 'herramientas/encuesta-fechas/', title: 'Gerador web', desc: 'Partilha opções agora' },
      { href: 'blog/como-cuadrar-fechas-con-amigos/', title: 'Guia de datas', desc: 'Truques para conseguir votos' },
      { href: 'organizar-planes-con-amigos/', title: 'Organizar planos', desc: 'Visão geral' },
    ],
  },

  'planit-vs-whatsapp': {
    title: 'Planit vs WhatsApp para organizar planos com amigos',
    description:
      'O WhatsApp é chat. O Planit é onde o plano vive: enquetes, atividades e despesas. Comparação para quando precisas de mais do que o grupo de chat.',
    h1: 'O WhatsApp coordena. O Planit organiza.',
    lede: 'Não substituímos o chat: libertamo-lo do trabalho sujo de alinhar datas, listas e dívidas.',
    eyebrow: 'Comparação',
    bodyHtml: `
<table>
<thead><tr><th></th><th>WhatsApp</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Conversa</td><td>Excelente</td><td>Chat do plano (focado)</td></tr>
<tr><td>Votar datas / lugar</td><td>Caótico</td><td>Enquetes com fecho</td></tr>
<tr><td>Quem deve a quem</td><td>Notas perdidas</td><td>Despesas e saldos</td></tr>
<tr><td>Estado do plano</td><td>É preciso perguntar</td><td>Visível para todos</td></tr>
<tr><td>Convidar o grupo</td><td>Adicionar ao chat</td><td>Link / QR para o plano</td></tr>
</tbody>
</table>
<p>Usa o WhatsApp para avisar («entra no plano»). Usa o Planit para o plano não se perder em 200 mensagens.</p>
<p>Lê também: <a href="../blog/dejar-de-organizar-por-whatsapp/">parar de organizar planos só pelo WhatsApp</a>.</p>
`,
    faq: [
      {
        q: 'Tenho de tirar as pessoas do WhatsApp?',
        a: 'Não. O Planit coexiste: o chat continua social; o plano tem o seu próprio espaço.',
      },
    ],
    related: commonRelatedPt,
  },

  'alternativa-a-doodle': {
    title: 'Alternativa ao Doodle para encontrar amigos | Planit',
    description:
      'À procura de uma alternativa ao Doodle para amigos: o Planit combina enquetes de datas com o plano completo (lugar, despesas, atividades). Lista de espera.',
    h1: 'Alternativa ao Doodle (para planos a sério)',
    lede: 'Votar um horário no calendário é só o começo. O Planit continua quando é preciso organizar o resto.',
    eyebrow: 'Comparação',
    bodyHtml: `
<p>O <strong>Doodle</strong> brilha na disponibilidade. Fica aquém quando o mesmo grupo também precisa de escolher um lugar, dividir despesas ou manter um itinerário.</p>
<h2>Quando usar o Planit</h2>
<ul>
<li>Viagem ou escapadinha com amigos</li>
<li>Despedida / festa com várias decisões</li>
<li>Encontros recorrentes em que é sempre a mesma pessoa a organizar</li>
</ul>
<h2>Quando ficar no Doodle</h2>
<ul>
<li>Só precisas de um horário (reunião única, aula, reunião de direção)</li>
<li>Não há despesas partilhadas nem itinerário</li>
</ul>
`,
    faq: [
      {
        q: 'Posso fazer só a enquete?',
        a: 'Sim, mas o valor do Planit aparece quando o plano continua depois da votação.',
      },
    ],
    related: [
      { href: 'encuestas-fechas/', title: 'Enquetes de datas', desc: 'Como funcionam no Planit' },
      { href: 'herramientas/encuesta-fechas/', title: 'Gerador web', desc: 'Enquanto a app não é lançada' },
      ...commonRelatedPt.slice(0, 2),
    ],
  },

  'alternativa-a-tricount': {
    title: 'Alternativa ao Tricount para viagens com amigos | Planit',
    description:
      'Alternativa ao Tricount que também organiza a viagem: enquetes, atividades e despesas numa só app. Planit para grupos de amigos.',
    h1: 'Alternativa ao Tricount (plano incluído)',
    lede: 'O Tricount divide contas. O Planit divide contas e também fecha datas, atividades e convites para a mesma viagem.',
    eyebrow: 'Comparação',
    bodyHtml: `
<table>
<thead><tr><th></th><th>Tricount</th><th>Planit</th></tr></thead>
<tbody>
<tr><td>Despesas e saldos</td><td>Núcleo</td><td>Sim</td></tr>
<tr><td>Multi-moeda</td><td>Forte</td><td>Em evolução</td></tr>
<tr><td>Organizar a viagem</td><td>Não</td><td>Sim</td></tr>
<tr><td>Enquetes</td><td>Não</td><td>Sim</td></tr>
</tbody>
</table>
<p>Se já usas o Tricount e só queres despesas, não precisas de mudar. Se o problema é «a viagem toda», o Planit evita encadear três apps.</p>
`,
    faq: [
      {
        q: 'Importa despesas do Tricount?',
        a: 'Não no lançamento. Começas o plano no Planit ou registas as despesas lá durante a viagem.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Dividir despesas', desc: 'Detalhe da funcionalidade' },
      { href: 'herramientas/quien-debe-a-quien/', title: 'Calculadora', desc: 'Experimenta dividir agora' },
      { href: 'organizar-viaje-con-amigos/', title: 'Viagem com amigos', desc: 'Caso de uso completo' },
      { href: 'alternativa-a-doodle/', title: 'Alternativa ao Doodle', desc: 'O lado das datas' },
    ],
  },

  'blog/como-organizar-viaje-con-amigos': {
    title: 'Como organizar uma viagem com amigos passo a passo (2026) | Planit',
    description:
      'Guia para organizar uma viagem em grupo: destino, datas, orçamento, reservas, itinerário e despesas. Método claro + como o Planit ajuda.',
    h1: 'Como organizar uma viagem com amigos passo a passo',
    lede: 'Um método simples para que a viagem aconteça: decidir, comprometer-se, organizar e acertar contas.',
    eyebrow: 'Guia · Viagens',
    bodyHtml: `
<p>Atualizado a 06-08-2026. Feito para grupos de amigos.</p>
<h2>1. Nomeia um organizador (ou dois)</h2>
<p>Sem um responsável pelo plano, ninguém avança. Quem organiza não paga por tudo — apenas mantém o fio da conversa.</p>
<h2>2. Fecha as datas antes do destino (ou o contrário, mas uma coisa de cada vez)</h2>
<p>Duas variáveis em aberto ao mesmo tempo matam o plano. Usa uma <a href="../../encuestas-fechas/">enquete de datas</a> com prazo.</p>
<h2>3. Orçamento por pessoa</h2>
<p>Acordem um intervalo (alojamento + refeições + diversão). Evita ressentimentos a meio da viagem.</p>
<h2>4. Um só lugar para reservas e plano</h2>
<p>As capturas de ecrã no WhatsApp perdem-se. Centraliza links, horários e responsáveis.</p>
<h2>5. Despesas desde o dia 1</h2>
<p>Não esperes até ao aeroporto no regresso. Regista na hora e <a href="../../dividir-gastos/">acerta contas</a> no final.</p>
<h2>6. Flexível dia a dia</h2>
<p>Deixa espaços livres. O itinerário perfeito no papel é a primeira coisa que o grupo quebra.</p>
`,
    faq: [
      {
        q: 'Qual é um bom tamanho de grupo?',
        a: '4–8 costuma ser o ponto ideal. Mais de 10 precisa mesmo de funções e enquetes.',
      },
    ],
    related: commonRelatedPt,
  },

  'blog/como-repartir-gastos-viaje': {
    title: 'Como dividir despesas de viagem com amigos | Planit',
    description:
      'Como dividir de forma justa as despesas de viagem em grupo: o que partilhar, como registar e como acertar contas sem constrangimento.',
    h1: 'Como dividir despesas de viagem com amigos',
    lede: 'Regras claras + registo contínuo = zero drama quando voltarem.',
    eyebrow: 'Guia · Despesas',
    bodyHtml: `
<h2>Acordem o que é partilhado</h2>
<p>Airbnb sim, gostos pessoais não (a não ser que o grupo diga o contrário).</p>
<h2>Uma pessoa não tem de adiantar tudo</h2>
<p>Alternem os pagamentos grandes ou acertem na hora.</p>
<h2>Regista enquanto está fresco</h2>
<p>Foto do recibo + valor no mesmo dia. A memória coletiva é uma má contabilista.</p>
<h2>Acerto simples</h2>
<p>No final, minimizem as transferências: A deve a B, C está quite, etc. Experimenta a <a href="../../herramientas/quien-debe-a-quien/">calculadora</a>.</p>
`,
    faq: [],
    related: commonRelatedPt,
  },

  'blog/como-cuadrar-fechas-con-amigos': {
    title: 'Como alinhar datas com amigos (sem morrer a tentar)',
    description:
      'Truques para fazer a enquete de datas funcionar: prazos, poucas opções e fecho. Alternativa prática ao Doodle interminável.',
    h1: 'Como alinhar datas com amigos',
    lede: 'Menos opções, prazo claro e alguém que fecha. É assim que as pessoas realmente votam.',
    eyebrow: 'Guia · Datas',
    bodyHtml: `
<ul>
<li>Máximo de 3 a 5 opções</li>
<li>Prazo de votação (48–72 h)</li>
<li>Quem organiza fecha mesmo sem unanimidade</li>
<li>Depois da votação, o plano fica no mesmo lugar</li>
</ul>
<p><a href="../../herramientas/encuesta-fechas/">Gera uma enquete</a> ou usa o <a href="../../encuestas-fechas/">Planit</a> quando estiver disponível.</p>
`,
    faq: [],
    related: commonRelatedPt,
  },

  'blog/dejar-de-organizar-por-whatsapp': {
    title: 'Parar de organizar planos só pelo WhatsApp',
    description:
      'Sinais de que o grupo de WhatsApp já não chega para viagens ou encontros, e o que pôr no lugar.',
    h1: 'Parar de organizar planos só pelo WhatsApp',
    lede: 'O chat é perfeito para conversar. É péssimo como base de dados do plano.',
    eyebrow: 'Guia · Hábitos',
    bodyHtml: `
<h2>Sinais de alerta</h2>
<ul>
<li>Voltas a perguntar a mesma coisa todas as semanas</li>
<li>As decisões perdem-se lá em cima</li>
<li>As despesas vivem em notas soltas</li>
<li>Quem organiza está esgotado</li>
</ul>
<p>Comparação: <a href="../../planit-vs-whatsapp/">Planit vs WhatsApp</a>.</p>
`,
    faq: [],
    related: commonRelatedPt,
  },
};

export const blogIndexPt = {
  title: 'Guias para organizar planos e viagens com amigos | Planit',
  description:
    'Blog do Planit: como organizar viagens em grupo, dividir despesas, alinhar datas e deixar o caos do WhatsApp para trás.',
  h1: 'Guias Planit',
  lede: 'Conteúdo prático para quem organiza o grupo.',
  eyebrow: 'Blog',
  bodyHtml: `
<p>Guias práticos para organizar planos e viagens com amigos — sem conversa de influencer.</p>
<div class="related-grid">
  <a class="related-card" href="./como-organizar-viaje-con-amigos/"><strong>Como organizar uma viagem com amigos</strong><span>Passo a passo, da ideia ao acerto de contas</span></a>
  <a class="related-card" href="./como-repartir-gastos-viaje/"><strong>Como dividir despesas de viagem</strong><span>Método justo sem constrangimento</span></a>
  <a class="related-card" href="./como-cuadrar-fechas-con-amigos/"><strong>Como alinhar datas com amigos</strong><span>Para a enquete não morrer</span></a>
  <a class="related-card" href="./dejar-de-organizar-por-whatsapp/"><strong>Parar de organizar pelo WhatsApp</strong><span>Quando o chat já não chega</span></a>
</div>
`,
  faq: [],
  related: [],
};

export const toolsPt = {
  'herramientas/quien-debe-a-quien': {
    title: 'Calculadora de quem deve a quem — dividir despesas | Planit',
    description:
      'Calculadora gratuita para ver quem deve a quem numa viagem ou plano com amigos. Sem registo. Feita pelo Planit.',
    h1: 'Quem deve a quem',
    lede: 'Adiciona o que cada pessoa pagou. Mostramos os saldos e as transferências mínimas.',
    eyebrow: 'Ferramenta gratuita',
    bodyHtml: `
<div class="tool-panel">
  <div id="people-list" class="tool-people"></div>
  <div class="tool-row">
    <div>
      <label for="person-name">Nome</label>
      <input id="person-name" type="text" placeholder="Alex" autocomplete="off">
    </div>
    <div>
      <label for="person-paid">Pago (€)</label>
      <input id="person-paid" type="number" min="0" step="0.01" placeholder="120">
    </div>
    <button type="button" class="btn-primary" id="add-person">Adicionar</button>
  </div>
  <button type="button" class="btn-ghost" id="calc-balances" style="color:#111;border-color:rgba(17,24,39,.2)">Calcular</button>
  <pre class="tool-result" id="tool-result"></pre>
</div>
<p>Queres isto dentro da viagem, com enquetes e itinerário? <a href="../../dividir-gastos/">Vê como o Planit divide despesas</a>.</p>
`,
    faq: [
      {
        q: 'Guardam estes dados?',
        a: 'Não. Tudo corre no teu navegador. Não enviamos valores para nenhum servidor.',
      },
    ],
    related: [
      { href: 'dividir-gastos/', title: 'Dividir despesas no Planit', desc: 'A versão dentro da app' },
      { href: 'alternativa-a-tricount/', title: 'Vs Tricount', desc: 'Comparação' },
    ],
  },

  'herramientas/encuesta-fechas': {
    title: 'Gerador de enquete de datas para amigos | Planit',
    description:
      'Cria uma mensagem de enquete de datas para o WhatsApp em segundos. Alternativa rápida ao Doodle enquanto o Planit não é lançado.',
    h1: 'Gerador de enquete de datas',
    lede: 'Introduz o plano e as opções. Copia uma mensagem pronta para o grupo.',
    eyebrow: 'Ferramenta gratuita',
    bodyHtml: `
<div class="tool-panel">
  <label for="poll-title">Nome do plano</label>
  <input id="poll-title" type="text" placeholder="Fim de semana prolongado em Valência">
  <label for="poll-options">Opções (uma por linha)</label>
  <textarea id="poll-options" rows="5" placeholder="12–15 mar&#10;19–22 mar&#10;2–5 abr"></textarea>
  <label for="poll-deadline">Prazo de votação (opcional)</label>
  <input id="poll-deadline" type="text" placeholder="Sexta às 20h00">
  <button type="button" class="btn-primary" id="build-poll">Gerar mensagem</button>
  <pre class="tool-result" id="poll-result"></pre>
  <button type="button" class="btn-ghost" id="copy-poll" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copiar</button>
</div>
<p>Quando o Planit estiver disponível, a enquete vai viver <a href="../../encuestas-fechas/">dentro do plano</a> com fecho real — não só uma mensagem.</p>
`,
    faq: [],
    related: [
      { href: 'encuestas-fechas/', title: 'Enquetes no Planit', desc: 'Produto completo' },
      { href: 'alternativa-a-doodle/', title: 'Vs Doodle', desc: 'Comparação' },
    ],
  },

  'herramientas/mensaje-whatsapp': {
    title: 'Gerador de mensagem de WhatsApp para convidar para o plano | Planit',
    description:
      'Cria uma mensagem pronta para o WhatsApp e convida o teu grupo a organizar o plano no Planit (link, código ou QR quando tiveres a app).',
    h1: 'Mensagem de WhatsApp para convidar para o plano',
    lede: 'O WhatsApp avisa. O Planit organiza. Copia um texto claro para o grupo.',
    eyebrow: 'Ferramenta gratuita',
    bodyHtml: `
${featureTruthPt}
<p>Na app convidas com <strong>link, código ou QR</strong>. Entretanto, este gerador dá-te uma mensagem limpa para o chat.</p>
<div class="tool-panel">
  <label for="wa-plan">Nome do plano</label>
  <input id="wa-plan" type="text" placeholder="Fim de semana prolongado em Valência">
  <label for="wa-detail">Detalhe opcional</label>
  <input id="wa-detail" type="text" placeholder="Vamos votar as datas e dividir as despesas lá">
  <label for="wa-link">Link ou código (se tiveres)</label>
  <input id="wa-link" type="text" placeholder="https://… ou código ABC123">
  <button type="button" class="btn-primary" id="wa-build">Gerar mensagem</button>
  <pre class="tool-result" id="wa-result"></pre>
  <button type="button" class="btn-ghost" id="wa-copy" style="color:#111;border-color:rgba(17,24,39,.2);margin-top:.5rem">Copiar</button>
</div>
`,
    faq: [
      {
        q: 'Isto envia a mensagem automaticamente?',
        a: 'Não. Só gera o texto; tu colas no WhatsApp. Na app, a partilha nativa faz o mesmo com o link real do plano.',
      },
    ],
    related: [
      { href: 'planit-vs-whatsapp/', title: 'Planit vs WhatsApp', desc: 'Porque é que o chat não chega' },
      { href: 'organizar-quedada/', title: 'Organizar um encontro', desc: 'Caso de uso' },
    ],
  },
};
