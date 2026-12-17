/* ============================================================
   PORTFÓLIO — script.js
   ============================================================ */

/* ============================================================
   ✏️ EDITE AQUI — Seus dados pessoais
   ============================================================ */
const CONFIG = {
  nome: "Marcos Vinícius",
  titulo: "Desenvolvedor Web",

  github: "https://github.com/marcosestumano",
  linkedin: "https://www.linkedin.com/in/marcosviniicius/",
  email: "marcosviniciiusz77@gmail.com",
};

/* ============================================================
   ✏️ EDITE AQUI — Seus projetos

   Campos:
     titulo    : nome do projeto
     descricao : o que ele faz, em 1 ou 2 frases
     tags      : tecnologias usadas
     status    : "live" | "dev" | "archived"
     github    : link do repositório ("" se não tiver)
     demo      : link do projeto no ar ("" se não tiver)
     imagem    : captura de tela em img/ ("" para mostrar sem imagem)
     celular   : true se a imagem for uma tela de celular (em pé)
     imagemHero: (opcional) outra captura para o topo da página
     destaque  : true para aparecer grande no topo da lista
                 (o primeiro destaque com imagemHero aparece no topo)
   ============================================================ */
const PROJECTS = [
  {
    titulo: "CTO Finder",
    descricao: "PWA para técnicos de campo acharem no mapa as caixas de terminação óptica (CTOs) da rede de fibra, com login Google e notificações.",
    tags: ["Vite", "Supabase", "Leaflet", "PWA"],
    status: "live",
    github: "https://github.com/MarcxS77/cto-finder",
    demo: "https://cto-finder.vercel.app/",
    imagem: "img/cto-finder-celular.webp",
    celular: true,
    imagemHero: "img/cto-finder.webp",
    destaque: true,
  },
  {
    titulo: "Sophit",
    descricao: "Plataforma para personal trainers e nutricionistas acompanharem alunos: anamnese, avaliação física, treino, dieta e cardio no mesmo lugar.",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "Recharts"],
    status: "dev",
    github: "https://github.com/MarcxS77/sophit",
    demo: "https://sophit.vercel.app/login",
    imagem: "img/sophit.webp",
    destaque: true,
  },
  {
    titulo: "Lily's Finance",
    descricao: "Controle de finanças pessoais com entradas e saídas do mês, separação entre gastos essenciais e fúteis e conquistas para manter o hábito.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    github: "https://github.com/MarcxS77/Lily-s-finance-management",
    demo: "https://lily-s-finance-management-peach.vercel.app/",
    imagem: "img/lilys-finance.webp",
    destaque: true,
  },
  {
    titulo: "Pokédex",
    descricao: "Busca Pokémon por nome ou número na PokéAPI e mostra cada um dentro de uma Pokédex ilustrada.",
    tags: ["HTML", "CSS", "JavaScript", "PokéAPI"],
    status: "live",
    github: "https://github.com/MarcxS77/pokedex",
    demo: "https://pokedex-self-zeta.vercel.app/",
    imagem: "img/pokedex.webp",
  },
  {
    titulo: "Verificador de Tempo",
    descricao: "Pesquisa uma cidade e mostra temperatura, máxima, mínima, umidade e vento com dados da OpenWeather.",
    tags: ["HTML", "CSS", "JavaScript", "OpenWeather"],
    status: "live",
    github: "https://github.com/MarcxS77/Verirficar-Tempo",
    demo: "https://verirficar-tempo.vercel.app/",
    imagem: "img/verificador-tempo.webp",
  },
  {
    titulo: "Calculadora de IMC",
    descricao: "Calcula o IMC a partir do peso e da altura e mostra a faixa correspondente, de abaixo do peso a obesidade.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    github: "https://github.com/MarcxS77/Calculadora-IMC",
    demo: "https://calculadora-imc-eight-kappa.vercel.app/",
    imagem: "img/calculadora-imc.webp",
  },
  {
    titulo: "Portal PPB Engenharia",
    descricao: "Página interna da PPB Engenharia com atalhos para certidões, CNPJ, inscrição estadual e emissão de recibos.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    github: "",
    demo: "https://landing-ppb.vercel.app/",
    imagem: "img/ppb-engenharia.webp",
  },
  {
    titulo: "Guia da Staff Lugin",
    descricao: "Guia da equipe de moderação do servidor Lugin, com regras de punição, comandos da equipe e dúvidas frequentes.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "live",
    github: "https://github.com/MarcxS77/Start-Guide-Staff-",
    demo: "https://start-guide-staff.vercel.app/",
    imagem: "img/guia-staff.webp",
  },
  {
    titulo: "Spotify Clone",
    descricao: "Recriação da tela inicial do Spotify, feita para praticar layout com Flexbox e Grid.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "archived",
    github: "https://github.com/MarcxS77/Spotify-Teste",
    demo: "https://spotify-teste.vercel.app/",
    imagem: "",
  },
  {
    titulo: "Landing Page Simples",
    descricao: "Modelo de landing page responsiva feito sem frameworks.",
    tags: ["HTML", "CSS"],
    status: "archived",
    github: "https://github.com/MarcxS77/LANDING-PAGE-SIMPLE",
    demo: "",
    imagem: "",
  },
  // ← ADICIONE MAIS PROJETOS AQUI
];

/* ============================================================
   ✏️ EDITE AQUI — Suas habilidades
   ============================================================ */
const SKILLS = [
  { categoria: "Frontend",       itens: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"] },
  { categoria: "Backend",        itens: ["Node.js", "Express", "REST APIs"] },
  { categoria: "Banco de dados", itens: ["Supabase", "PostgreSQL", "MySQL", "MongoDB"] },
  { categoria: "No dia a dia",   itens: ["Git", "GitHub", "VS Code", "Figma"] },
  // ← ADICIONE MAIS CATEGORIAS AQUI
];

/* ============================================================
   ✏️ EDITE AQUI — Ferramentas e serviços
     nome : nome da ferramenta
     desc : uso resumido em 2-3 palavras
     logo : arquivo em img/logos/ ou URL ("" mostra as iniciais)
   ============================================================ */
const TOOLS = [
  { nome: "Supabase",      desc: "Banco de dados e login", logo: "img/logos/supabase-icon.svg" },
  { nome: "Google OAuth",  desc: "Login com Google",       logo: "img/logos/google-icon.svg" },
  { nome: "Vercel",        desc: "Deploy e hospedagem",    logo: "img/logos/vercel-icon.svg" },
  { nome: "GitHub",        desc: "Versionamento",          logo: "img/logos/github-icon.svg" },
  { nome: "Claude",        desc: "IA no desenvolvimento",  logo: "img/logos/claude-icon.svg" },
  { nome: "Figma",         desc: "Design e protótipos",    logo: "img/logos/figma.svg" },
  { nome: "VS Code",       desc: "Editor de código",       logo: "img/logos/visual-studio-code.svg" },
  { nome: "Google Cloud Console", desc: "APIs e credenciais", logo: "img/logos/google-cloud.svg" },
  { nome: "PokéAPI",       desc: "API REST pública",       logo: "" },
  { nome: "OpenWeather",   desc: "Dados do clima",         logo: "" },
  // ← ADICIONE MAIS FERRAMENTAS AQUI
];

/* ============================================================
   Renderização — não precisa editar abaixo
   ============================================================ */

const ICONS = {
  github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58 0-.28-.01-1.03-.02-2.02-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.004 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.21.69.82.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55V14.8c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.75H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
};

const STATUS = {
  live:     "No ar",
  dev:      "Em desenvolvimento",
  archived: "Arquivado",
};

const ext = `target="_blank" rel="noopener"`;

function shot(p, { src = p.imagem, celular = p.celular, eager = false } = {}) {
  if (!src) return "";
  const [w, h] = celular ? [500, 900] : [1280, 800];
  const cls = celular ? "shot shot--phone" : "shot";
  const img = `<img src="${src}" alt="Tela do ${p.titulo}" width="${w}" height="${h}" ${eager ? "" : 'loading="lazy"'} decoding="async">`;
  return p.demo
    ? `<a class="${cls}" href="${p.demo}" ${ext} tabindex="-1" aria-hidden="true">${img}</a>`
    : `<div class="${cls}">${img}</div>`;
}

function meta(p) {
  return `
    <p class="meta">
      <span class="meta__status">${STATUS[p.status] || STATUS.dev}</span>
      <span>${p.tags.join(" · ")}</span>
    </p>`;
}

function actions(p) {
  const links = [];
  if (p.demo)   links.push(`<a class="link" href="${p.demo}" ${ext}>Abrir o projeto</a>`);
  if (p.github) links.push(`<a class="link" href="${p.github}" ${ext}>Ver o código</a>`);
  return links.length ? `<div class="actions">${links.join("")}</div>` : "";
}

function renderHero() {
  const live = PROJECTS.filter(p => p.status === "live").length;
  const count = document.getElementById("hero-count");
  if (count) count.textContent = `${PROJECTS.length} projetos aqui, ${live} deles no ar.`;

  const first = PROJECTS.find(p => p.destaque && p.imagemHero);
  const box = document.getElementById("hero-visual");
  if (!box) return;
  if (!first) { box.remove(); return; }

  const label = `<strong>${first.titulo}</strong><span>${STATUS[first.status] || ""} · ${first.tags.slice(0, 2).join(", ")}</span>`;
  const card = `<div class="hero__card">${label}</div>`;
  box.innerHTML = shot(first, { src: first.imagemHero, celular: false, eager: true }) + card;
}

function renderProjects() {
  const featured = PROJECTS.filter(p => p.destaque);
  const others   = PROJECTS.filter(p => !p.destaque);

  document.getElementById("featured-container").innerHTML = featured.map(p => `
    <article class="feature">
      <div class="feature__media">${shot(p)}</div>
      <div class="feature__body">
        <h3 class="feature__title">${p.titulo}</h3>
        <p class="feature__desc">${p.descricao}</p>
        ${meta(p)}
        ${actions(p)}
      </div>
    </article>`).join("");

  document.getElementById("projects-container").innerHTML = others.map(p => `
    <article class="other ${p.imagem ? "" : "other--plain"}">
      ${shot(p)}
      <h3 class="other__title">${p.titulo}</h3>
      <p class="other__desc">${p.descricao}</p>
      ${meta(p)}
      ${actions(p)}
    </article>`).join("");
}

function renderSkills() {
  document.getElementById("skills-container").innerHTML = SKILLS.map(cat => `
    <div class="stack__row">
      <dt>${cat.categoria}</dt>
      <dd>${cat.itens.join(", ")}</dd>
    </div>`).join("");
}

function initials(nome) {
  return nome.replace(/[^A-Za-zÀ-ÿ ]/g, "").split(" ").filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function renderTools() {
  document.getElementById("tools-container").innerHTML = TOOLS.map(t => {
    const mono = `<span class="tool__mono" ${t.logo ? 'hidden' : ''} aria-hidden="true">${initials(t.nome)}</span>`;
    const logo = t.logo
      ? `<img src="${t.logo}" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">`
      : "";
    return `
      <li class="tool">
        <span class="tool__logo">${logo}${mono}</span>
        <span>
          <span class="tool__name">${t.nome}</span><br>
          <span class="tool__desc">${t.desc}</span>
        </span>
      </li>`;
  }).join("");
}

function renderContact() {
  const mail = `mailto:${CONFIG.email}`;
  const email = document.getElementById("contact-email");
  email.href = mail;
  email.textContent = CONFIG.email;
  email.classList.add("link");

  ["nav-email", "hero-email", "close-email"].forEach(id => {
    const a = document.getElementById(id);
    if (a) a.href = mail;
  });

  const links = [];
  if (CONFIG.github)   links.push(`<li><a class="link" href="${CONFIG.github}" ${ext}>${ICONS.github} GitHub</a></li>`);
  if (CONFIG.linkedin) links.push(`<li><a class="link" href="${CONFIG.linkedin}" ${ext}>${ICONS.linkedin} LinkedIn</a></li>`);
  document.getElementById("contact-links").innerHTML = links.join("");

  const foot = document.getElementById("foot-line");
  if (foot) foot.textContent = `${CONFIG.nome}, ${new Date().getFullYear()}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderProjects();
  renderSkills();
  renderTools();
  renderContact();
});
