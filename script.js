const DADOS = {
  nome: "João Ricardo Machado de Jesus",
  papel: ["desenvolvedor(a) de sistemas", "estudante & builder", "curioso(a) por tecnologia"],
  status: "Disponível para projetos",
  bio: "Sou João Ricardo. Estou cursando um curso de desenvolvimento de sistemas, o que mais gosto de construir é na parte de Front-end.",
  
  sobre: {
  paragrafo1: "Comecei na área de desenvolvimento de sistemas no primeiro ano do ensino médio, a parte que mais gosto de trabalhar é no Front-end.",
  paragrafo2: "Agora com este portfólio quero mostrar um pouco do que construí durante o curso até agora.",
  timeline: [
  { data: "2024", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>." },
  { data: "2025", texto: "Primeiro projeto: <strong>Barbearia</strong>." },
  { data: "2025", texto: "Segundo projeto: <strong>Alura Plus</strong>." },
  { data: "2025", texto: "Primeiro projeto em equipe: <strong>Gordão Games</strong>." },
  { data: "2026", texto: "Aprofundamento em JavaScript e <strong>Back-end</strong>." },
  { data: "2026", texto: "Segundo projeto em equipe: <strong>Raids</strong>." },
  { data: "2026", texto: "Terceiro projeto em equipe: <strong>Nu Play</strong>." }
  ]
  },
  
  curriculoUrl: "curriculo.pdf",
  email: "joaoricardomachadodejesusmacha@gmail.com",
  
  redes: [
  { nome: "GitHub", url: "https://github.com/JoaoRicardoMachadodeJesus" },
  { nome: "instagram", url: "j_ricardo009" }
  ],
  
  projetos: [
  {
  versao: "v1.0",
  titulo: "Barbearia",
  data: "Mar 2024",
  descricao: "Primeiro site criado.",
  tags: ["HTML", "CSS", "JavaScript"],
  imagem: "Barbearia.png",
  linkDemo: "https://barbearia1-seven.vercel.app/",
  linkRepo: "https://github.com/JoaoRicardoMachadodeJesus/Barbearia1/tree/main"
  },
  {
  versao: "v1.1",
  titulo: "Alura Plus",
  data: "Jun 2024",
  descricao: "Site de assinatura para o Alura.",
  tags: ["HTML", "CSS"],
  imagem: "Alura.png",
  linkDemo: "https://alura-plus-taupe-gamma.vercel.app/",
  linkRepo: "https://github.com/JoaoRicardoMachadodeJesus/Alura-Plus"
  },
  {
  versao: "v2.0",
  titulo: "Gordão Games",
  data: "Nov 2024",
  descricao: "Criação de um site para uma hamburgueria.",
  tags: ["HTML", "CSS", "JavaScript"],
  imagem: "gordao-games.png",
  linkDemo: "https://gordao-games.vercel.app/",
  linkRepo: "https://github.com/JoaoRicardoMachadodeJesus/gordao-games"
  }
  ],
  
  skills: [
  { categoria: "Front-end", itens: ["HTML", "CSS", "JavaScript"] },
  { categoria: "Back-end", itens: ["Java", "Python", "PHP"] },
  { categoria: "Dados", itens: ["MySQL", "SQL Server"] },
  { categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code"] }
  ]
  };
  
  document.addEventListener("DOMContentLoaded", () => {
  renderConteudo();
  iniciarTema();
  iniciarMenuMobile();
  iniciarTypingEfeito();
  iniciarFiltrosDeProjetos();
  iniciarCopiarEmail();
  iniciarBotaoTopo();
  iniciarLogAnimado();
  });
  
  function renderConteudo() {
  setText("nav-nome", DADOS.nome);
  setText("destaque-nome", DADOS.nome);
  setText("destaque-bio", DADOS.bio);
  setText("texto-status", DADOS.status);
  setText("rodape-nome", DADOS.nome);
  setText("rodape-ano", new Date().getFullYear());
  document.title = `${DADOS.nome} — Portfólio`;
  
  setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
  setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);
  
  const cv = document.getElementById("contato-curriculo");
  if (cv) cv.href = DADOS.curriculoUrl;
  
  const tl = document.getElementById("sobre-linha-tempo");
  if (tl) {
  tl.innerHTML = DADOS.sobre.timeline.map(item => `
  <li>
  <span class="linha-data">${item.data}</span>
  <span class="linha-texto">${item.texto}</span>
  </li>
  `).join("");
  }
  
  const socialsHtml = DADOS.redes.map(rede => `
  <li><a href="${rede.url}" target="_blank" rel="noopener noreferrer">${rede.nome}</a></li>
  `).join("");
  
  const destaqueRedes = document.getElementById("destaque-redes");
  if (destaqueRedes) destaqueRedes.innerHTML = socialsHtml;
  
  const contatoRedes = document.getElementById("contato-redes");
  if (contatoRedes) contatoRedes.innerHTML = socialsHtml;
  
  const timeline = document.getElementById("projetos-linha-tempo");
  if (timeline) {
  timeline.innerHTML = DADOS.projetos.map(projeto => `
  <article class="projeto" data-tags="${projeto.tags.join(",").toLowerCase()}">
  <div class="projeto__versao">${projeto.versao}</div>
  <div class="projeto__info">
  <h3 class="projeto__titulo">${projeto.titulo}</h3>
  <p class="projeto__meta">${projeto.data}</p>
  <p class="projeto__descricao">${projeto.descricao}</p>
  <div class="projeto__tags">
  ${projeto.tags.map(tag => `<span class="etiqueta">${tag}</span>`).join("")}
  </div>
  <div class="projeto__links">
  ${projeto.linkDemo ? `<a href="${projeto.linkDemo}" target="_blank" rel="noopener noreferrer">Ver demo</a>` : ""}
  ${projeto.linkRepo ? `<a href="${projeto.linkRepo}" target="_blank" rel="noopener noreferrer">Código</a>` : ""}
  </div>
  </div>
  <div class="projeto__miniatura">
  ${projeto.imagem ? `<img src="${projeto.imagem}" alt="Captura de tela de ${projeto.titulo}">` : `<span>Screenshot do projeto</span>`}
  </div>
  </article>
  `).join("");
  }
  
  const tags = new Set();
  DADOS.projetos.forEach(projeto => projeto.tags.forEach(tag => tags.add(tag)));
  
  const filters = document.getElementById("projetos-filtros");
  if (filters) {
  filters.innerHTML = '<button class="filtro-botao esta-ativo" data-filter="todos">Todos</button>' +
  [...tags].map(tag => `<button class="filtro-botao" data-filter="${tag.toLowerCase()}">${tag}</button>`).join("");
  }
  
  const skillsWrap = document.getElementById("habilidades-grupos");
  if (skillsWrap) {
  skillsWrap.innerHTML = DADOS.skills.map(grupo => `
  <div class="habilidade-grupo">
  <h3>${grupo.categoria}</h3>
  <div class="habilidade-grupo__tags">
  ${grupo.itens.map(item => `<span class="habilidade-etiqueta">${item}</span>`).join("")}
  </div>
  </div>
  `).join("");
  }
  }
  
  function setText(id, value) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = value ?? "";
  }
  
  function iniciarTema() {
  const btn = document.getElementById("alternar-tema");
  const salvo = localStorage.getItem("portfolio-theme");
  
  if (salvo) document.documentElement.setAttribute("data-theme", salvo);
  
  if (btn) {
  btn.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const novo = atual === "light" ? "dark" : "light";
  
  if (novo === "dark") {
  document.documentElement.removeAttribute("data-theme");
  } else {
  document.documentElement.setAttribute("data-theme", "light");
  }
  
  localStorage.setItem("portfolio-theme", novo);
  });
  }
  }
  
  function iniciarMenuMobile() {
  const burger = document.getElementById("menu-hamburguer");
  const links = document.getElementById("menu-links");
  
  if (burger && links) {
  burger.addEventListener("click", () => {
  const aberto = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!aberto));
  links.classList.toggle("esta-aberto");
  });
  
  links.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", "false");
  links.classList.remove("esta-aberto");
  });
  });
  }
  }
  
  function iniciarTypingEfeito() {
  const el = document.getElementById("texto-cargo");
  const frases = DADOS.papel;
  
  if (!el || !frases.length) return;
  
  let fraseIdx = 0;
  let charIdx = 0;
  let apagando = false;
  
  function tick() {
  const frase = frases[fraseIdx];
  
  if (!apagando) {
  el.textContent = frase.slice(0, charIdx + 1);
  charIdx++;
  
  if (charIdx === frase.length) {
  apagando = true;
  setTimeout(tick, 1500);
  return;
  }
  } else {
  el.textContent = frase.slice(0, charIdx - 1);
  charIdx--;
  
  if (charIdx === 0) {
  apagando = false;
  fraseIdx = (fraseIdx + 1) % frases.length;
  }
  }
  
  setTimeout(tick, apagando ? 35 : 65);
  }
  
  tick();
  }
  
  function iniciarFiltrosDeProjetos() {
  const chips = document.querySelectorAll(".filtro-botao");
  const projetos = document.querySelectorAll(".projeto");
  
  chips.forEach(chip => {
  chip.addEventListener("click", () => {
  chips.forEach(item => item.classList.remove("esta-ativo"));
  chip.classList.add("esta-ativo");
  
  const filtro = chip.dataset.filter;
  
  projetos.forEach(projeto => {
  const tags = projeto.dataset.tags.split(",");
  const mostra = filtro === "todos" || tags.includes(filtro);
  projeto.classList.toggle("esta-oculto", !mostra);
  });
  });
  });
  }
  
  function iniciarCopiarEmail() {
  const btn = document.getElementById("copiar-email");
  const label = document.getElementById("copiar-email-texto");
  
  if (!btn) return;
  
  btn.addEventListener("click", async () => {
  try {
  await navigator.clipboard.writeText(DADOS.email);
  if (label) label.textContent = "E-mail copiado!";
  } catch (erro) {
  if (label) label.textContent = DADOS.email;
  }
  
  setTimeout(() => {
  if (label) label.textContent = "Copiar e-mail";
  }, 2200);
  });
  }
  
  function iniciarBotaoTopo() {
  const btn = document.getElementById("voltar-topo");
  if (!btn) return;
  
  btn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  });
  }
  
  function iniciarLogAnimado() {
  const linhas = DADOS.projetos.slice(-3).map(projeto =>
  `> deploy ${projeto.titulo.toLowerCase().replace(/\s+/g, "-")} ok`
  );
  
  const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];
  
  ids.forEach((id, index) => {
  const elemento = document.getElementById(id);
  
  if (elemento && linhas[index]) {
  setTimeout(() => {
  elemento.textContent = linhas[index];
  }, 900 + index * 450);
  }
  });
  }