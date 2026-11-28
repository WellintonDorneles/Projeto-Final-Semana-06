"use strict";

const APP = document.getElementById("app");
const ICON = {
  check: "assets/figma-01.svg",
  person: "assets/figma-02.svg",
  briefcase: "assets/figma-03.svg",
  searchGreen: "assets/figma-04.svg",
  search: "assets/figma-05.svg",
  logo: "assets/figma-06.svg",
  send: "assets/figma-07.svg",
  pin: "assets/figma-08.svg",
  pinSmall: "assets/figma-09.svg",
  arrow: "assets/figma-10.svg",
  approved: "assets/figma-11.svg"
};

const jobs = [
  {
    id: "designer",
    category: "Design",
    title: "Designer de produto",
    company: "Empresa de tecnologia",
    location: "São Paulo, SP",
    mode: "Híbrido",
    level: "Pleno",
    contract: "Tempo integral (CLT)",
    summary: "Ajude a criar experiências digitais simples e úteis, conectando pesquisa, estratégia e design de interfaces.",
    responsibilities: [
      "Desenhar fluxos e interfaces de produtos digitais.",
      "Construir e testar protótipos com usuários.",
      "Colaborar com times de produto e desenvolvimento."
    ],
    requirements: [
      "Experiência com design de produtos digitais.",
      "Conhecimento de Figma e prototipação.",
      "Clareza na comunicação das decisões de design."
    ]
  },
  {
    id: "marketing",
    category: "Marketing",
    title: "Analista de marketing",
    company: "Agência digital",
    location: "Remoto",
    mode: "Remoto",
    level: "Júnior",
    contract: "Tempo integral (CLT)",
    summary: "Apoie campanhas digitais e transforme dados em iniciativas de comunicação que aproximam marcas e pessoas.",
    responsibilities: [
      "Acompanhar campanhas e indicadores de desempenho.",
      "Criar conteúdos para diferentes canais digitais.",
      "Trabalhar em parceria com os times de criação e estratégia."
    ],
    requirements: [
      "Interesse por marketing digital e conteúdo.",
      "Organização para acompanhar prazos e métricas.",
      "Boa comunicação e vontade de aprender."
    ]
  },
  {
    id: "frontend",
    category: "Tecnologia",
    title: "Desenvolvedor front-end",
    company: "Empresa de software",
    location: "Belo Horizonte, MG",
    mode: "Híbrido",
    level: "Pleno",
    contract: "Tempo integral (CLT)",
    summary: "Desenvolva interfaces acessíveis e consistentes para produtos que facilitam o dia a dia de seus usuários.",
    responsibilities: [
      "Implementar interfaces web responsivas.",
      "Colaborar com design e backend na evolução do produto.",
      "Participar de revisões de código e decisões técnicas."
    ],
    requirements: [
      "Experiência com HTML, CSS e JavaScript.",
      "Atenção à acessibilidade e experiência do usuário.",
      "Boa comunicação e trabalho em equipe."
    ]
  }
];

const candidateSteps = [
  ["Dados pessoais", "candidato/dados"],
  ["Perfil profissional", "candidato/perfil"],
  ["Preferências", "candidato/preferencias"],
  ["Confirmação", "candidato/revisao"]
];

const companySteps = [
  ["Cadastro empresarial", "empresa/cadastro"],
  ["Contato", "empresa/contato"],
  ["Apresentação", "empresa/apresentacao"],
  ["Confirmação", "empresa/analise"]
];

const state = {
  forms: {},
  selectedJob: "designer",
  activeCategory: "Todas as áreas",
  listingQuery: "",
  listingLocation: ""
};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function valueFor(formKey, name, fallback = "") {
  return state.forms[formKey]?.[name] ?? fallback;
}

function brand(extraClass = "") {
  return `
    <a class="brand ${extraClass}" href="#inicio" aria-label="RecrutAqui - início">
      <img class="brand-mark" src="${ICON.logo}" alt="">
      <span class="brand-name">Recrut<span>Aqui</span></span>
    </a>`;
}

function header() {
  return `
    <header class="site-header">
      ${brand()}
      <nav class="main-nav" aria-label="Navegação principal">
        <a href="#vagas">Encontrar vagas</a>
        <a href="#como-funciona">Como funciona</a>
        <a href="#para-empresas">Para empresas</a>
      </nav>
      <div class="header-actions">
        <button class="login-link" type="button" data-open-login>Entrar</button>
        <a class="button button-primary header-cta" href="#candidato/dados">Criar meu perfil</a>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-main">
          <div class="footer-brand">
            ${brand()}
            <p>A oportunidade certa pode mudar tudo.<br>Vamos encontrar a sua?</p>
          </div>
          <nav class="footer-col" aria-label="Para candidatos">
            <strong>Para candidatos</strong>
            <a href="#vagas">Encontrar vagas</a>
            <a href="#candidato/dados">Criar meu perfil</a>
            <button class="login-link" type="button" data-open-login>Entrar</button>
          </nav>
          <nav class="footer-col" aria-label="Para empresas">
            <strong>Para empresas</strong>
            <a href="#para-empresas">Encontrar talentos</a>
            <a href="#empresa/cadastro">Divulgar uma vaga</a>
          </nav>
          <nav class="footer-col" aria-label="Sobre a RecrutAqui">
            <strong>Sobre</strong>
            <a href="#como-funciona">Como funciona</a>
            <a href="#perguntas">Perguntas frequentes</a>
          </nav>
        </div>
        <div class="footer-bottom">
          <span>© 2026 RecrutAqui. Projeto conceitual de uma agência fictícia.</span>
          <div class="footer-legal"><a href="#privacidade">Privacidade</a><a href="#termos">Termos de uso</a></div>
        </div>
      </div>
    </footer>`;
}

function loginDialog() {
  return `
    <dialog class="login-dialog" id="login-dialog" aria-labelledby="login-title">
      <button class="dialog-close" type="button" aria-label="Fechar" data-close-login>×</button>
      <p class="eyebrow">ACESSO À PLATAFORMA</p>
      <h2 id="login-title">Entrar na RecrutAqui</h2>
      <p>Este protótipo é demonstrativo e não possui autenticação.</p>
      <form id="login-form">
        <div class="field">
          <label for="login-email">E-mail</label>
          <input id="login-email" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="field" style="margin-top: 16px">
          <label for="login-password">Senha</label>
          <input id="login-password" name="password" type="password" autocomplete="current-password" required>
        </div>
        <p class="dialog-status" id="login-status" role="status"></p>
        <button class="button button-primary" type="submit">Continuar</button>
        <a class="button button-outline" style="margin-left: 8px" href="#candidato/dados">Criar meu perfil</a>
      </form>
    </dialog>`;
}

function landingPage() {
  return `
    ${header()}
    <main>
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-main">
          <div class="hero-copy">
            <p class="eyebrow"><img src="${ICON.check}" alt=""> TALENTO E OPORTUNIDADE, AQUI.</p>
            <h1 id="hero-title">O próximo passo da sua carreira começa aqui.</h1>
            <p>Conectamos você a vagas que combinam com o seu perfil. Menos caminhos complicados. Mais possibilidades para o seu futuro.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#vagas">Encontrar vagas</a>
              <a class="button button-outline" href="#empresa/cadastro">Sou empresa</a>
            </div>
            <p class="trust-note"><img src="${ICON.check}" alt=""> Cadastro gratuito para candidatos</p>
          </div>
          <div class="preview-card">
            <h2 class="preview-title"><img src="${ICON.briefcase}" alt=""> Seu talento encontra o lugar certo.</h2>
            <div class="preview-opportunity">
              <span class="tag">OPORTUNIDADE EM DESTAQUE</span>
              <h2>Designer de produto</h2>
              <p>Tecnologia • São Paulo, SP</p>
              <div class="tag-row"><span class="tag">Híbrido</span><span class="tag">Tempo integral</span></div>
              <a class="preview-link" href="#vaga/designer">Conhecer a vaga →</a>
            </div>
            <p class="preview-caption">Encontre. Conecte. Recomece.</p>
          </div>
        </div>
        <form class="search-panel" id="home-search">
          <div class="search-field">
            <img src="${ICON.search}" alt="">
            <div>
              <label for="home-keyword">O QUE VOCÊ PROCURA?</label>
              <input id="home-keyword" name="keyword" placeholder="Cargo ou palavra-chave">
            </div>
          </div>
          <div class="search-field">
            <img src="${ICON.pinSmall}" alt="">
            <div>
              <label for="home-location">ONDE?</label>
              <input id="home-location" name="location" placeholder="Cidade ou trabalho remoto">
            </div>
          </div>
          <button class="button button-primary" type="submit">Buscar vagas</button>
        </form>
      </section>

      <section class="section" id="como-funciona">
        <div class="section-inner">
          <div class="section-heading">
            <p class="eyebrow">SEU FUTURO, SEM COMPLICAÇÃO</p>
            <h2>Uma conexão. Novas possibilidades.</h2>
            <p>Da criação do perfil à candidatura, cada etapa é simples e direta.</p>
          </div>
          <div class="steps-grid">
            <article class="step-card">
              <div class="step-meta"><img src="${ICON.person}" alt=""><span>01</span></div>
              <h3>Crie seu perfil</h3>
              <p>Conte sua experiência, suas habilidades e o que você busca para o próximo passo.</p>
            </article>
            <article class="step-card">
              <div class="step-meta"><img src="${ICON.searchGreen}" alt=""><span>02</span></div>
              <h3>Encontre sua vaga</h3>
              <p>Explore oportunidades por área, localização e modelo de trabalho.</p>
            </article>
            <article class="step-card">
              <div class="step-meta"><img src="${ICON.send}" alt=""><span>03</span></div>
              <h3>Dê o próximo passo</h3>
              <p>Candidate-se às vagas que fazem sentido para você e acompanhe sua jornada.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section section-soft" id="vagas-destaque">
        <div class="section-inner">
          <div class="section-heading">
            <p class="eyebrow">ENCONTRE SEU LUGAR</p>
            <h2>Oportunidades para ir além.</h2>
            <p>Uma amostra do que você pode encontrar. Vagas ilustrativas.</p>
          </div>
          <div class="filter-row" role="group" aria-label="Filtrar por área">
            ${["Todas as áreas", "Tecnologia", "Marketing", "Design"].map((category, index) =>
              `<button class="filter-chip" type="button" data-category-filter="${escapeHTML(category)}" aria-pressed="${index === 0}">${escapeHTML(category)}</button>`
            ).join("")}
          </div>
          <div class="job-grid" id="home-job-grid">${jobCards()}</div>
          <div class="center-action"><a class="button button-outline" href="#vagas">Explorar todas as vagas</a></div>
        </div>
      </section>

      <section class="section" id="para-empresas">
        <div class="section-inner company-section">
          <div class="company-copy">
            <p class="eyebrow">PARA QUEM CONTRATA</p>
            <h2>O talento certo faz a diferença.</h2>
            <p>Aproximamos sua empresa de profissionais que querem construir o próximo capítulo com você.</p>
            <ul class="benefit-list">
              <li><img src="${ICON.check}" alt=""> Divulgue suas oportunidades</li>
              <li><img src="${ICON.check}" alt=""> Encontre perfis alinhados à sua equipe</li>
              <li><img src="${ICON.check}" alt=""> Simplifique a conexão com candidatos</li>
            </ul>
            <a class="button button-primary" href="#empresa/cadastro">Quero encontrar talentos</a>
          </div>
          <div class="company-message">
            <img class="company-message-mark" src="${ICON.logo}" alt="">
            <h3>Pessoas certas.<br>Novos caminhos.</h3>
            <p>De um lado, potencial.<br>Do outro, oportunidades.<br>No meio, a RecrutAqui.</p>
            <span class="tag">Recrutamento digital. Conexão humana.</span>
          </div>
        </div>
      </section>

      <section class="section" id="perguntas">
        <div class="section-inner faq-layout">
          <div class="section-heading">
            <p class="eyebrow">PODE PERGUNTAR</p>
            <h2>Seu próximo passo, sem dúvidas.</h2>
            <p>Informação clara para começar com confiança.</p>
          </div>
          <div>
            <details class="faq-item">
              <summary>Preciso pagar para me candidatar?</summary>
              <p>Não. O cadastro de candidato e a busca por oportunidades são gratuitos.</p>
            </details>
            <details class="faq-item">
              <summary>Posso procurar vagas remotas?</summary>
              <p>Sim. Use os filtros para explorar oportunidades remotas, híbridas ou presenciais.</p>
            </details>
            <details class="faq-item">
              <summary>Como encontro uma vaga para o meu perfil?</summary>
              <p>Explore as oportunidades por área e confira a descrição, os requisitos e o modelo de trabalho.</p>
            </details>
            <details class="faq-item">
              <summary>Como a minha empresa pode participar?</summary>
              <p>Cadastre as informações da sua empresa para iniciar o processo demonstrativo de análise.</p>
            </details>
          </div>
        </div>
      </section>

      <section class="cta-strip">
        <div class="cta-inner">
          <div><h2>Seu futuro merece esse encontro.</h2><p>Crie seu perfil e esteja preparado para novas possibilidades.</p></div>
          <div class="cta-actions">
            <a class="button button-primary" href="#candidato/dados">Criar meu perfil</a>
            <a class="button button-outline" href="#empresa/cadastro">Sou empresa</a>
          </div>
        </div>
      </section>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function jobCards(category = "Todas as áreas") {
  const visibleJobs = jobs.filter((job) => category === "Todas as áreas" || job.category === category);
  return visibleJobs.map((job) => `
    <a class="job-card" href="#vaga/${job.id}" data-job-card data-category="${escapeHTML(job.category)}">
      <span class="job-card-category"><img src="${ICON.briefcase}" alt="">${escapeHTML(job.category)}</span>
      <h3>${escapeHTML(job.title)}</h3>
      <p>${escapeHTML(job.company)}</p>
      <span class="job-card-category"><img src="${ICON.pinSmall}" alt="">${escapeHTML(job.location)}</span>
      <div class="job-tags"><span class="tag">${escapeHTML(job.mode)}</span><span class="tag">${escapeHTML(job.level)}</span></div>
      <span class="job-card-link">Ver oportunidade <img src="${ICON.arrow}" alt=""></span>
    </a>`).join("");
}

function listingPage() {
  const visibleJobs = filteredJobs();
  return `
    ${header()}
    <main class="page-main">
      <div class="content-width">
        <a class="back-link" href="#inicio">Voltar ao início</a>
        <h1 class="page-title">O próximo passo pode estar aqui.</h1>
        <p class="page-intro">Explore as oportunidades e conheça os requisitos antes de se candidatar.</p>
        <p class="demo-caption">3 oportunidades ilustrativas • Conteúdo demonstrativo</p>
        <form class="listing-search" id="listing-search">
          <input class="control" name="keyword" aria-label="Cargo ou palavra-chave" placeholder="Cargo ou palavra-chave" value="${escapeHTML(state.listingQuery)}">
          <input class="control" name="location" aria-label="Cidade ou modalidade" placeholder="Cidade ou trabalho remoto" value="${escapeHTML(state.listingLocation)}">
          <button class="button button-primary" type="submit">Buscar vagas</button>
        </form>
        <div class="listing-cards" id="listing-cards">${listingCards(visibleJobs)}</div>
        <p class="demo-caption" id="empty-results" ${visibleJobs.length ? "hidden" : ""}>Nenhuma oportunidade encontrada. Tente outro termo.</p>
      </div>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function filteredJobs() {
  const query = state.listingQuery.trim().toLocaleLowerCase("pt-BR");
  const location = state.listingLocation.trim().toLocaleLowerCase("pt-BR");
  return jobs.filter((job) => {
    const searchable = `${job.title} ${job.category} ${job.company}`.toLocaleLowerCase("pt-BR");
    const inLocation = `${job.location} ${job.mode}`.toLocaleLowerCase("pt-BR");
    return (!query || searchable.includes(query)) && (!location || inLocation.includes(location));
  });
}

function listingCards(items) {
  return items.map((job) => `
    <article class="listing-card">
      <div>
        <p class="category-label">${escapeHTML(job.category.toUpperCase())}</p>
        <h2>${escapeHTML(job.title)}</h2>
        <p>${escapeHTML(job.company)} • ${escapeHTML(job.location)}</p>
        <div class="job-tags"><span class="tag">${escapeHTML(job.mode)}</span><span class="tag">${escapeHTML(job.level)}</span><span class="tag">CLT</span></div>
      </div>
      <a class="button button-primary" href="#vaga/${job.id}">Ver detalhes</a>
    </article>`).join("");
}

function jobDetailPage(job) {
  return `
    ${header()}
    <main class="page-main">
      <div class="content-width">
        <a class="back-link" href="#vagas">Voltar para vagas</a>
        <article class="detail-card">
          <p class="eyebrow">VAGA ILUSTRATIVA&nbsp; / &nbsp;${escapeHTML(job.category.toUpperCase())}</p>
          <h1>${escapeHTML(job.title)}</h1>
          <p class="detail-company">${escapeHTML(job.company)} • ${escapeHTML(job.location)}</p>
          <div class="job-tags"><span class="tag">${escapeHTML(job.mode)}</span><span class="tag">${escapeHTML(job.level)}</span><span class="tag">${escapeHTML(job.contract)}</span></div>
          <section class="detail-section">
            <h2>Sobre a oportunidade</h2><p>${escapeHTML(job.summary)}</p>
          </section>
          <section class="detail-section">
            <h2>No dia a dia</h2>${job.responsibilities.map((item) => `<p>• ${escapeHTML(item)}</p>`).join("")}
          </section>
          <section class="detail-section">
            <h2>O que buscamos</h2>${job.requirements.map((item) => `<p>• ${escapeHTML(item)}</p>`).join("")}
          </section>
          <div class="apply-panel">
            <h2>Primeiro, vamos conhecer você.</h2>
            <p>Ao clicar em Candidatar-se, você inicia o cadastro do candidato na RecrutAqui.</p>
            <div class="button-row">
              <a class="button button-primary" href="#candidato/dados" data-apply-to="${job.id}">Candidatar-se</a>
              <a class="button button-outline" href="#vagas">Voltar para vagas</a>
            </div>
          </div>
          <p class="form-footnote">Esta oportunidade é um exemplo de navegação. Nenhuma candidatura real é enviada.</p>
        </article>
      </div>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function progress(kind, current) {
  const steps = kind === "candidate" ? candidateSteps : companySteps;
  const label = kind === "candidate" ? "CANDIDATO" : "EMPRESA";
  return `
    <div class="progress">
      <p class="progress-label">${label} &nbsp;/&nbsp; ETAPA ${current} DE 4</p>
      <div class="progress-steps">
        ${steps.map(([title], index) => {
          const number = index + 1;
          const status = number < current ? "is-complete" : number === current ? "is-current" : "";
          return `<div class="progress-step ${status}"><div class="progress-line"></div><span>${number}. ${escapeHTML(title)}</span></div>`;
        }).join("")}
      </div>
    </div>`;
}

function field(formKey, name, label, options = {}) {
  const type = options.type || "text";
  const defaultValue = options.value || "";
  const value = valueFor(formKey, name, defaultValue);
  const required = options.required === false ? "" : "required";
  const classes = options.full ? "field field-full" : "field";
  const id = `${formKey}-${name}`;
  if (options.select) {
    const choices = options.select.map((choice) =>
      `<option value="${escapeHTML(choice)}" ${choice === value ? "selected" : ""}>${escapeHTML(choice)}</option>`
    ).join("");
    return `<div class="${classes}"><label for="${id}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><select id="${id}" name="${escapeHTML(name)}" ${required}>${choices}</select></div>`;
  }
  const inputMode = options.inputMode || (options.digitsOnly || options.mask ? "numeric" : "");
  const dataAttributes = [
    options.digitsOnly ? "data-digits-only" : "",
    options.lettersOnly ? "data-letters-only" : "",
    options.mask ? `data-input-mask="${escapeHTML(options.mask)}"` : "",
    options.maxDigits ? `data-max-digits="${options.maxDigits}"` : ""
  ].filter(Boolean).join(" ");
  const attributes = [
    options.autocomplete ? `autocomplete="${escapeHTML(options.autocomplete)}"` : "",
    inputMode ? `inputmode="${inputMode}"` : "",
    options.maxLength ? `maxlength="${options.maxLength}"` : "",
    options.pattern ? `pattern="${escapeHTML(options.pattern)}"` : "",
    dataAttributes,
    required
  ].filter(Boolean).join(" ");
  return `<div class="${classes}"><label for="${id}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><input id="${id}" name="${escapeHTML(name)}" type="${type}" value="${escapeHTML(value)}" ${attributes}></div>`;
}

function textarea(formKey, name, label, value, options = {}) {
  const current = valueFor(formKey, name, value);
  const required = options.required === false ? "" : "required";
  return `<div class="field field-full"><label for="${formKey}-${name}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><textarea id="${formKey}-${name}" name="${escapeHTML(name)}" ${required}>${escapeHTML(current)}</textarea></div>`;
}

function workflowPage(kind, step, title, description, body, nextRoute, options = {}) {
  const isCandidate = kind === "candidate";
  const key = `${kind}${step}`;
  const backRoute = options.back || (step === 1 ? "inicio" : isCandidate ? candidateSteps[step - 2][1] : companySteps[step - 2][1]);
  return `
    ${header()}
    <main class="workflow-main">
      <div class="workflow-width">
        ${progress(kind, step)}
        <form class="workflow-card" data-workflow-form data-form-key="${key}" data-next="${nextRoute}">
          <h1>${escapeHTML(title)}</h1>
          <p class="workflow-description">${escapeHTML(description)}</p>
          <p class="workflow-note">Dados demonstrativos • Campos obrigatórios indicados por *</p>
          ${body}
          <div class="form-actions">
            <a class="button button-outline" href="#${backRoute}">${step === 1 ? "Voltar ao início" : "Voltar"}</a>
            <button class="button button-primary" type="submit">${options.submitText || "Avançar"}</button>
          </div>
        </form>
        <p class="form-footnote" style="margin-top: 18px">${isCandidate ? "RecrutAqui • Seu próximo passo com clareza e confiança." : "RecrutAqui • Tecnologia para aproximar pessoas e oportunidades."}</p>
      </div>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function candidatePage(step) {
  if (step === 1) {
    const body = `
      <div class="field-grid">
        ${field("candidate1", "name", "Nome completo", { lettersOnly: true, autocomplete: "name", full: true })}
        ${field("candidate1", "cpf", "CPF", { mask: "cpf", maxDigits: 11, maxLength: 14, pattern: "[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2}" })}
        ${field("candidate1", "birth", "Data de nascimento", { type: "date" })}
        ${field("candidate1", "phone", "Telefone", { type: "tel", autocomplete: "tel", digitsOnly: true, maxDigits: 11, pattern: "[0-9]{10,11}" })}
        ${field("candidate1", "email", "E-mail", { type: "email", autocomplete: "email" })}
      </div>
      <aside class="trust-panel"><h2>Seu talento em primeiro lugar</h2><p>As informações pessoais ajudam a identificar seu cadastro. Revise seus dados antes de continuar.</p></aside>`;
    return workflowPage("candidate", 1, "Dados pessoais", "Vamos começar pelo básico para conectar você às oportunidades certas.", body, "candidato/perfil");
  }
  if (step === 2) {
    const body = `
      <div class="field-grid">
        ${field("candidate2", "education", "Escolaridade", { value: "Superior completo", select: ["Ensino médio completo", "Superior cursando", "Superior completo", "Pós-graduação"] })}
        ${field("candidate2", "course", "Curso / formação", { value: "Design digital" })}
      </div>
      <section class="form-inset">
        <h2>Experiência profissional</h2>
        <div class="field-grid">
          ${field("candidate2", "role", "Cargo", { value: "Designer de produto", full: true })}
          ${field("candidate2", "company", "Empresa", { value: "Estúdio Exemplo" })}
          ${field("candidate2", "period", "Período", { value: "2022 — atual" })}
        </div>
      </section>
      <div class="field-grid">
        ${textarea("candidate2", "skills", "Habilidades", "Design de interfaces, pesquisa com usuários, Figma")}
        ${textarea("candidate2", "interests", "Áreas de interesse", "Design de produto, experiência do usuário e produtos digitais")}
      </div>`;
    return workflowPage("candidate", 2, "Perfil profissional", "Mostre sua trajetória e os talentos que você quer colocar em prática.", body, "candidato/preferencias");
  }
  if (step === 3) {
    const body = `
      <div class="field-grid">
        ${field("candidate3", "area", "Área profissional desejada", { value: "Design de produto", full: true })}
        ${field("candidate3", "location", "Localização", { value: "São Paulo, SP", full: true })}
        <fieldset class="field field-full" style="border: 0; padding: 0; margin: 0">
          <legend class="field-label">Modalidade de trabalho *</legend>
          <div class="choice-grid modality-grid">
            ${["Presencial", "Híbrido", "Remoto"].map((mode) => {
              const checked = valueFor("candidate3", "mode", "Híbrido") === mode;
              return `<label class="choice-card modality-option"><input type="radio" name="mode" value="${mode}" ${checked ? "checked" : ""} required>${mode}</label>`;
            }).join("")}
          </div>
        </fieldset>
        ${field("candidate3", "contract", "Tipo de vaga", { value: "Tempo integral (CLT)", select: ["Tempo integral (CLT)", "Pessoa jurídica (PJ)", "Estágio", "Temporário"], full: true })}
      </div>
      <p class="form-footnote">Escolha uma modalidade de trabalho para revisar no resumo.</p>`;
    return workflowPage("candidate", 3, "Preferências", "Conte o que faz sentido para o seu próximo passo profissional.", body, "candidato/revisao");
  }
  return candidateReviewPage();
}

function reviewRows(formKey, fields) {
  return fields.map(([label, name, fallback]) =>
    `<p><strong>${escapeHTML(label)}:</strong> ${escapeHTML(valueFor(formKey, name, fallback))}</p>`
  ).join("");
}

function candidateReviewPage() {
  const candidateName = valueFor("candidate1", "name", "Ana Souza");
  const body = `
    <section class="review-panel">
      <h2>Dados pessoais</h2>
      ${reviewRows("candidate1", [["Nome", "name", "Ana Souza"], ["E-mail", "email", "ana@example.com"], ["Telefone", "phone", "(11) 90000-0000"]])}
    </section>
    <section class="review-panel">
      <h2>Perfil profissional</h2>
      ${reviewRows("candidate2", [["Formação", "course", "Design digital"], ["Experiência", "role", "Designer de produto"], ["Habilidades", "skills", "Design de interfaces, pesquisa com usuários, Figma"]])}
    </section>
    <section class="review-panel">
      <h2>Preferências</h2>
      ${reviewRows("candidate3", [["Área", "area", "Design de produto"], ["Localização", "location", "São Paulo, SP"], ["Modalidade", "mode", "Híbrido"], ["Tipo de vaga", "contract", "Tempo integral (CLT)"]])}
    </section>
    <fieldset class="notification-group">
      <legend>Preferências de notificação</legend>
      <label class="choice-card notification-option"><input type="checkbox" name="opportunityUpdates" value="yes"> Quero receber novidades sobre novas oportunidades.</label>
      <label class="choice-card notification-option"><input type="checkbox" name="applicationNotifications" value="whatsapp"> Quero receber atualizações da candidatura via WhatsApp.</label>
      <label class="choice-card notification-option"><input type="checkbox" name="applicationNotifications" value="email"> Quero receber atualizações da candidatura via e-mail.</label>
    </fieldset>
    <p class="form-footnote">Cadastro demonstrativo • Nenhum dado é enviado neste protótipo.</p>`;
  return workflowPage("candidate", 4, "Revise seu perfil", "Confira suas informações antes de concluir o cadastro.", body, "candidato/concluido", { back: "candidato/preferencias", submitText: "Concluir cadastro" });
}

function candidateCompletePage() {
  const name = escapeHTML(valueFor("candidate1", "name", "Ana"));
  return `
    ${header()}
    <main class="workflow-main">
      <div class="workflow-width">
        <section class="confirmation-card">
          <img class="success-mark" src="${ICON.approved}" alt="">
          <h1>Seu perfil está pronto!</h1>
          <p>${name.split(" ")[0]}, seu próximo passo começa aqui. Explore as oportunidades e candidate-se às vagas que combinam com você.</p>
          <div class="review-panel" style="width: 100%">
            <h2>Agora é com você</h2>
            <p>1. Encontre vagas na sua área.<br>2. Confira os requisitos da oportunidade.<br>3. Escolha onde quer construir seu futuro.</p>
          </div>
          <div class="button-row">
            <a class="button button-primary" href="#vagas">Encontrar vagas</a>
            <a class="button button-outline" href="#candidato/revisao">Revisar meu perfil</a>
          </div>
          <p class="form-footnote">Cadastro demonstrativo • Nenhum dado é enviado neste protótipo.</p>
          <a class="button button-outline" href="#inicio">Voltar ao início</a>
        </section>
      </div>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function companyPage(step) {
  if (step === 1) {
    const body = `
      <div class="field-grid">
        ${field("company1", "companyName", "Nome da empresa", { lettersOnly: true, full: true })}
        ${field("company1", "cnpj", "CNPJ", { mask: "cnpj", maxDigits: 14, maxLength: 18, pattern: "[0-9]{2}\\.[0-9]{3}\\.[0-9]{3}/[0-9]{4}-[0-9]{2}", full: true })}
        ${field("company1", "segment", "Segmento", { full: true })}
      </div>
      <aside class="trust-panel"><h2>Um ambiente de confiança</h2><p>O cadastro empresarial passa por uma análise da RecrutAqui antes da disponibilização de vagas.</p></aside>`;
    return workflowPage("company", 1, "Cadastro empresarial", "Vamos conhecer a empresa que está pronta para encontrar novos talentos.", body, "empresa/contato");
  }
  if (step === 2) {
    const body = `
      <div class="field-grid">
        ${field("company2", "contactName", "Nome do responsável", { lettersOnly: true, full: true })}
        ${field("company2", "phone", "Telefone", { type: "tel", digitsOnly: true, maxDigits: 11, pattern: "[0-9]{10,11}" })}
        ${field("company2", "email", "E-mail corporativo", { type: "email" })}
      </div>
      <aside class="trust-panel"><h2>Mantenha o contato atualizado</h2><p>O retorno da análise será enviado para o e-mail corporativo informado.</p></aside>`;
    return workflowPage("company", 2, "Contato", "Com quem podemos conversar sobre as suas oportunidades?", body, "empresa/apresentacao");
  }
  if (step === 3) {
    const body = `
      <div class="field-grid">
        ${textarea("company3", "description", "Descrição da empresa", "")}
        ${textarea("company3", "openings", "Quais vagas deseja disponibilizar?", "")}
      </div>
      <aside class="review-panel">
        <h2>Antes de enviar</h2>
        ${reviewRows("company1", [["Empresa", "companyName", "Conecta Exemplo"], ["Segmento", "segment", "Tecnologia e serviços digitais"]])}
        ${reviewRows("company2", [["Responsável", "contactName", "Marina Lima"], ["Contato", "email", "marina@example.com"]])}
        <p style="margin-top: 8px">Ao enviar, seu cadastro será encaminhado para análise. As vagas ainda não serão publicadas.</p>
      </aside>`;
    return workflowPage("company", 3, "Apresentação", "Mostre o que torna sua empresa um bom lugar para trabalhar.", body, "empresa/analise", { submitText: "Enviar para análise" });
  }
  return companyCompletePage();
}

function companyCompletePage() {
  return `
    ${header()}
    <main class="workflow-main">
      <div class="workflow-width">
        <section class="confirmation-card">
          <img class="success-mark" src="${ICON.approved}" alt="">
          <p class="eyebrow">EMPRESA &nbsp;/&nbsp; CONFIRMAÇÃO</p>
          <h1>Cadastro enviado para análise.</h1>
          <p>Recebemos as informações demonstrativas da ${escapeHTML(valueFor("company1", "companyName", "Conecta Exemplo"))}. A equipe da RecrutAqui analisaria o cadastro antes da publicação de qualquer vaga.</p>
          <div class="review-panel" style="width: 100%">
            <h2>Próximas etapas</h2>
            <p>01 &nbsp; Cadastro recebido<br>02 &nbsp; Análise das informações<br>03 &nbsp; Retorno para o contato responsável</p>
          </div>
          <p class="form-footnote">Protótipo demonstrativo • Nenhuma solicitação é enviada.</p>
          <a class="button button-primary" href="#inicio">Voltar ao início</a>
        </section>
      </div>
    </main>
    ${footer()}
    ${loginDialog()}`;
}

function getRoute() {
  return decodeURIComponent(window.location.hash.slice(1) || "inicio");
}

function pageFor(route) {
  if (route === "inicio" || route === "como-funciona" || route === "vagas-destaque" || route === "para-empresas" || route === "perguntas" || route === "privacidade" || route === "termos") {
    return landingPage();
  }
  if (route === "vagas") return listingPage();
  if (route.startsWith("vaga/")) {
    const job = jobs.find((item) => item.id === route.split("/")[1]) || jobs[0];
    return jobDetailPage(job);
  }
  const candidateRoute = candidateSteps.findIndex(([, path]) => path === route);
  if (candidateRoute >= 0) return candidatePage(candidateRoute + 1);
  if (route === "candidato/concluido") return candidateCompletePage();
  const companyRoute = companySteps.findIndex(([, path]) => path === route);
  if (companyRoute >= 0) return companyPage(companyRoute + 1);
  if (route === "empresa/analise") return companyCompletePage();
  return landingPage();
}

function saveForm(form) {
  const data = {};
  for (const [name, value] of new FormData(form).entries()) {
    if (Object.prototype.hasOwnProperty.call(data, name)) {
      if (!Array.isArray(data[name])) data[name] = [data[name]];
      data[name].push(value);
    } else {
      data[name] = value;
    }
  }
  state.forms[form.dataset.formKey] = data;
}

function restoreFormValues() {
  APP.querySelectorAll("[data-workflow-form]").forEach((form) => {
    const values = state.forms[form.dataset.formKey];
    if (!values) return;
    form.querySelectorAll("[name]").forEach((control) => {
      const value = values[control.name];
      if (value === undefined) return;
      if (control.type === "radio") control.checked = control.value === value;
      else if (control.type === "checkbox") {
        control.checked = Array.isArray(value) ? value.includes(control.value) : value === control.value;
      }
      else control.value = value;
    });
  });
}

function render() {
  const route = getRoute();
  APP.innerHTML = pageFor(route);
  restoreFormValues();

  if (route === "inicio" || ["como-funciona", "vagas-destaque", "para-empresas", "perguntas"].includes(route)) {
    requestAnimationFrame(() => {
      const section = route === "inicio" ? null : document.getElementById(route);
      if (section) section.scrollIntoView();
    });
  } else {
    window.scrollTo(0, 0);
  }
}

document.addEventListener("click", (event) => {
  const filter = event.target.closest("[data-category-filter]");
  if (filter) {
    state.activeCategory = filter.dataset.categoryFilter;
    APP.querySelectorAll("[data-category-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === filter));
    });
    const grid = document.getElementById("home-job-grid");
    if (grid) grid.innerHTML = jobCards(state.activeCategory);
  }

  const applyLink = event.target.closest("[data-apply-to]");
  if (applyLink) state.selectedJob = applyLink.dataset.applyTo;

  if (event.target.closest("[data-open-login]")) {
    document.getElementById("login-dialog")?.showModal();
  }
  if (event.target.closest("[data-close-login]")) {
    document.getElementById("login-dialog")?.close();
  }
});

document.addEventListener("input", (event) => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;

  if (input.dataset.inputMask) {
    const mask = input.dataset.inputMask === "cpf" ? "###.###.###-##" : "##.###.###/####-##";
    const maxDigits = Number(input.dataset.maxDigits);
    const digits = input.value.replace(/\D/g, "").slice(0, maxDigits);
    const digitsBeforeCaret = input.value.slice(0, input.selectionStart || 0).replace(/\D/g, "").length;
    let digitIndex = 0;
    let formatted = "";
    for (const character of mask) {
      if (character === "#") {
        if (digitIndex >= digits.length) break;
        formatted += digits[digitIndex++];
      } else if (digitIndex < digits.length) {
        formatted += character;
      }
    }
    input.value = formatted;
    let caret = 0;
    let seenDigits = 0;
    while (caret < formatted.length && seenDigits < digitsBeforeCaret) {
      if (/\d/.test(formatted[caret])) seenDigits++;
      caret++;
    }
    input.setSelectionRange(caret, caret);
    return;
  }

  if (input.hasAttribute("data-digits-only")) {
    const maxDigits = Number(input.dataset.maxDigits);
    input.value = input.value.replace(/\D/g, "").slice(0, maxDigits);
    return;
  }

  if (input.hasAttribute("data-letters-only")) {
    input.value = input.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s'-]/g, "").replace(/\s{2,}/g, " ");
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "home-search") {
    event.preventDefault();
    const data = new FormData(event.target);
    state.listingQuery = String(data.get("keyword") || "");
    state.listingLocation = String(data.get("location") || "");
    window.location.hash = "#vagas";
  }

  if (event.target.id === "listing-search") {
    event.preventDefault();
    const data = new FormData(event.target);
    state.listingQuery = String(data.get("keyword") || "");
    state.listingLocation = String(data.get("location") || "");
    const results = filteredJobs();
    document.getElementById("listing-cards").innerHTML = listingCards(results);
    document.getElementById("empty-results").hidden = results.length > 0;
  }

  if (event.target.matches("[data-workflow-form]")) {
    event.preventDefault();
    saveForm(event.target);
    window.location.hash = `#${event.target.dataset.next}`;
  }

  if (event.target.id === "login-form") {
    event.preventDefault();
    document.getElementById("login-status").textContent = "Este protótipo não realiza autenticação. Você pode criar um perfil demonstrativo.";
  }
});

window.addEventListener("hashchange", render);
render();