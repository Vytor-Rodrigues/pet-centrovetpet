/* =========================================================
   Centro VetPet — comportamento da página
   (modelo para clínicas veterinárias e pet shops)
   ========================================================= */

/* ---------- DADOS DA LOJA: edite aqui ----------
   Enquanto um campo estiver vazio, a página esconde o que depende dele
   (mapa, "aberta agora") e os botões de contato levam para a seção Contato. */
const LOJA = {
  // WhatsApp com DDI + DDD, só dígitos: o telefone do Google é celular
  whatsapp: '5551999318278',
  // Telefone para ligar, com DDI. Usado se não houver WhatsApp.
  telefone: '+5551999318278',
  // Endereço completo, usado no mapa e no link "Como chegar"
  mapa: 'R. Veríssimo Rosa, 817 - Jardim Botânico, Porto Alegre - RS, 90610-280',
  // Horário por dia da semana (0 = domingo). Cada dia é uma lista de períodos [abre, fecha]
  // em horas decimais (13.5 = 13h30); null = fechado.
  horario: [
    null,        // domingo
    [[7, 19]],   // segunda
    [[7, 19]],   // terça
    [[7, 19]],   // quarta
    [[7, 19]],   // quinta
    [[7, 19]],   // sexta
    [[9, 18]],   // sábado
  ],
};

/* ---------- SERVIÇOS ----------
   area: 'clinica', 'estetica' ou 'servicos' (são os filtros da página).
   destaque: aparece na faixa escura do topo (use 3). */
const AREAS = { clinica: 'Clínica', estetica: 'Banho e tosa', servicos: 'Creche e loja' };
const SERVICOS = [
  { id: 'veterinario', nome: 'Veterinário', area: 'clinica', destaque: true,
    desc: 'Consulta para cães e gatos, com exame completo e orientação para o tutor.',
    img: 'photo-1770836037793-95bdbf190f71', alt: 'Veterinário examinando um cachorro dachshund' },
  { id: 'banho-tosa', nome: 'Banho e tosa', area: 'estetica', destaque: true,
    desc: 'Banho com produtos próprios para pets, secagem, escovação e tosa higiênica.',
    img: 'photo-1719464454959-9cf304ef4774', alt: 'Cachorro branco sendo tosado com tesoura' },
  { id: 'creche', nome: 'Creche dog', area: 'servicos', destaque: true,
    desc: 'O seu cão passa o dia brincando, gastando energia e fazendo amigos.',
    img: 'photo-1689202067148-374d2b4d513e', alt: 'Dois cachorros brincando juntos na grama' },
  { id: 'vacinas', nome: 'Vacinas', area: 'clinica',
    desc: 'V8/V10, V4/V5, antirrábica e outras, com a carteirinha sempre em dia.',
    img: 'photo-1770836037275-38b44e4b101f', alt: 'Veterinária aplicando vacina em um cachorro pequeno' },
  { id: 'exames', nome: 'Exames e raio-X', area: 'clinica',
    desc: 'Coleta de exames, laboratório e raio-X, para o diagnóstico sair mais rápido.',
    img: 'photo-1770836037183-e0b4471fe2c0', alt: 'Veterinária fazendo exame de imagem em um cachorro' },
  { id: 'dermato', nome: 'Dermatologia', area: 'clinica',
    desc: 'Coceira, alergias e problemas de pele, com tratamento contra pulgas e carrapatos.',
    img: 'photo-1770836037289-e00e5f351d11', alt: 'Veterinário examinando um cachorro na mesa de atendimento' },
  { id: 'tosa-estilizada', nome: 'Tosa estilizada', area: 'estetica',
    desc: 'Tosa na tesoura no estilo da raça ou do jeito que você gosta.',
    img: 'photo-1625277743460-43716b93507a', alt: 'Poodle preto tosado, de coleira amarela' },
  { id: 'gatos', nome: 'Banho e tosa de gatos', area: 'estetica',
    desc: 'Banho, escovação e tosa para felinos, com manejo tranquilo e sem estresse.',
    img: 'photo-1780732659746-8c2276f3ddc6', alt: 'Pessoa escovando um gato tricolor deitado numa manta' },
  { id: 'unhas', nome: 'Unhas e higiene', area: 'estetica',
    desc: 'Corte de unha, limpeza de orelha e glândula anal, feitos com cuidado.',
    img: 'photo-1611173622933-91942d394b04', alt: 'Cachorro lulu da pomerânia enrolado numa toalha rosa' },
  { id: 'dentes', nome: 'Escovação de dentes', area: 'estetica',
    desc: 'Dentes limpos e hálito melhor, com orientação do veterinário.',
    img: 'photo-1770836037816-4445dbd449fd', alt: 'Veterinário examinando os dentes de um cachorro' },
  { id: 'taxi', nome: 'Taxi dog', area: 'servicos',
    desc: 'Buscamos e levamos o seu pet em casa para o banho, a creche ou a consulta.',
    img: 'photo-1559190394-df5a28aab5c5', alt: 'Cachorro cocker spaniel com as orelhas ao vento na janela do carro' },
  { id: 'loja', nome: 'Loja pet e remédios', area: 'servicos',
    desc: 'Rações, petiscos, brinquedos, acessórios e remédios para cães e gatos.',
    img: 'photo-1591946614720-90a587da4a36', alt: 'Cachorro segurando um bichinho de pelúcia na boca' },
];

const temWhats = Boolean(LOJA.whatsapp);
const linkContato = (msg) => temWhats
  ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(msg)}`
  : LOJA.telefone ? `tel:${LOJA.telefone}` : '#contato';
const alvoLink = temWhats ? ' target="_blank" rel="noopener"' : '';
const acaoAgendar = temWhats ? 'Agendar no WhatsApp' : LOJA.telefone ? 'Ligar e agendar' : 'Agendar atendimento';

/* ---------- Cards ---------- */
const urlFoto = (s, w) => `https://images.unsplash.com/${s.img}?w=${w}&q=80&auto=format&fit=crop`;
const msgServico = (s) => `Olá! Gostaria de agendar ${s.nome.toLowerCase()} no Centro VetPet.`;

function cardDestaque(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span></header>
      <img src="${urlFoto(s, 600)}" alt="${s.alt}" loading="lazy">
      <footer><span class="ref">${AREAS[s.area]}</span>
        <a class="mini" href="${linkContato(msgServico(s))}"${alvoLink}>Agendar ↗</a></footer>
    </article>`;
}

function cardGrade(s) {
  return `
    <article class="card-prod" data-id="${s.id}">
      <header><span class="tag">${s.nome}</span><span class="ref">${AREAS[s.area]}</span></header>
      <img src="${urlFoto(s, 800)}" alt="${s.alt}" loading="lazy">
      <p class="desc">${s.desc}</p>
      <a class="zap" href="${linkContato(msgServico(s))}"${alvoLink}>
        ${acaoAgendar} <span aria-hidden="true">↗</span>
      </a>
    </article>`;
}

document.getElementById('destaques')
  .insertAdjacentHTML('afterbegin', SERVICOS.filter((s) => s.destaque).slice(0, 3).map(cardDestaque).join(''));

/* ---------- Grade de serviços ---------- */
const grade = document.getElementById('grade');
let filtroAtual = 'todos';

function renderGrade() {
  const lista = SERVICOS.filter((s) => filtroAtual === 'todos' || s.area === filtroAtual);
  grade.innerHTML = lista.map(cardGrade).join('');
}

function aplicarFiltro(f) {
  filtroAtual = f;
  document.querySelectorAll('[data-filtro]').forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.filtro === f));
  renderGrade();
}

document.querySelectorAll('[data-filtro]').forEach((b) =>
  b.addEventListener('click', () => aplicarFiltro(b.dataset.filtro)));
document.querySelectorAll('[data-filtro-link]').forEach((a) =>
  a.addEventListener('click', () => aplicarFiltro(a.dataset.filtroLink)));

/* ---------- Links de contato e mapa ---------- */
document.querySelectorAll('[data-contato]').forEach((a) => {
  a.href = linkContato(a.dataset.contato);
  if (temWhats) { a.target = '_blank'; a.rel = 'noopener'; }
});
if (temWhats) {
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Fale no WhatsApp'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Agendar no WhatsApp'; });
} else if (LOJA.telefone) {
  // sem WhatsApp: os botões ligam, então o ícone do topo vira um telefone
  document.querySelectorAll('.btn-whats svg').forEach((svg) => {
    svg.innerHTML = '<path d="M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.8a1 1 0 0 1-.3 1.2L9.5 8.8a11 11 0 0 0 5.7 5.7l1.2-1.5a1 1 0 0 1 1.2-.3l2.8 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1.5 1.5 0 0 1-1.5 1.2C10.6 18.6 5.4 13.4 5.4 5a1.5 1.5 0 0 1 1.2-1.5z"/>';
  });
  document.querySelectorAll('[data-contato-rotulo]').forEach((el) => { el.textContent = 'Ligar para a clínica'; });
  document.querySelectorAll('[data-contato-rotulo-cta]').forEach((el) => { el.textContent = 'Ligar e agendar'; });
}
const comoChegar = document.getElementById('como-chegar');
if (LOJA.mapa) {
  comoChegar.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOJA.mapa)}`;
  const mapa = document.querySelector('.mapa');
  mapa.querySelector('iframe').src = `https://www.google.com/maps?q=${encodeURIComponent(LOJA.mapa)}&output=embed`;
  mapa.hidden = false;
} else {
  comoChegar.hidden = true;
}

/* ---------- Aberto agora? (no horário de Porto Alegre) ---------- */
const fmtHora = (h) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return mm ? `${hh}h${String(mm).padStart(2, '0')}` : `${hh}h`;
};

// Devolve { aberta, texto } para um dia da semana (0 = domingo) e uma hora decimal.
function calcularStatus(dia, agora) {
  const hoje = LOJA.horario[dia] || [];
  const periodo = hoje.find(([abre, fecha]) => agora >= abre && agora < fecha);
  if (periodo) return { aberta: true, texto: `Aberto agora · até as ${fmtHora(periodo[1])}` };

  // ainda abre hoje? (antes de abrir ou na pausa do almoço)
  const proximoHoje = hoje.find(([abre]) => abre > agora);
  if (proximoHoje) {
    const jaAbriu = hoje.some(([abre]) => abre <= agora);
    return {
      aberta: false,
      texto: jaAbriu
        ? `Pausa para almoço · reabre às ${fmtHora(proximoHoje[0])}`
        : `Fechado · abre hoje às ${fmtHora(proximoHoje[0])}`,
    };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dia + i) % 7;
    const periodos = LOJA.horario[d];
    if (!periodos || !periodos.length) continue;
    const quando = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d];
    return { aberta: false, texto: `Fechado · abre ${quando} às ${fmtHora(periodos[0][0])}` };
  }
  return { aberta: false, texto: 'Fechado' };
}

// atualiza todos os selos de status (o do topo e o do contato)
function statusLoja() {
  const selos = document.querySelectorAll('[data-aberto]');
  if (!LOJA.horario.length) { document.querySelectorAll('[data-status]').forEach((el) => { el.hidden = true; }); return; }
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (t) => partes.find((p) => p.type === t).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  const agora = Number(pega('hour')) + Number(pega('minute')) / 60;
  const { aberta, texto } = calcularStatus(dia, agora);
  selos.forEach((el) => { el.classList.toggle('aberta', aberta); el.textContent = texto; });
}
statusLoja();
setInterval(statusLoja, 60000);

/* ---------- Cabeçalho: fundo ao rolar + item ativo ---------- */
const topo = document.getElementById('topo');
const onScroll = () => topo.classList.toggle('rolado', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const linksMenu = [...document.querySelectorAll('.menu a')];
const secoes = linksMenu.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${en.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- Menu no celular ---------- */
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  const aberto = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', !aberto);
  toggle.setAttribute('aria-label', aberto ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('aberto', !aberto);
});
menu.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.classList.remove('aberto');
  }
});

/* ---------- Parallax leve na foto do topo ---------- */
const fotoHero = document.querySelector('.hero-foto');
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
let agendado = false;
function parallax() {
  agendado = false;
  if (semMovimento.matches) return;
  const y = Math.min(window.scrollY, 900);
  fotoHero.style.setProperty('--parallax', `${(y * 0.12).toFixed(1)}px`);
}
window.addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(parallax); }
}, { passive: true });

/* ---------- Revelar ao rolar ---------- */
const obsReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('visto'); obsReveal.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => obsReveal.observe(el));

/* ---------- Início ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
renderGrade();
