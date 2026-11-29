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
          <input id="login-email" name="email" type="email" autocomplete="email" placeholder="nome@exemplo.com" required>
        </div>
        <div class="field" style="margin-top: 16px">
          <label for="login-password">Senha</label>
          <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Digite sua senha" required>
        </div>
        <p class="dialog-status" id="login-status" role="status"></p>
        <button class="button button-primary" type="submit">Continuar</button>
        <a class="button button-outline" style="margin-left: 8px" href="#candidato/dados">Criar meu perfil</a>
      </form>
    </dialog>`;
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
  const value = valueFor(formKey, name);
  const required = options.required === false ? "" : "required";
  const classes = options.full ? "field field-full" : "field";
  const id = `${formKey}-${name}`;
  if (options.select) {
    const choices = options.select.map((choice) =>
      `<option value="${escapeHTML(choice)}" ${choice === value ? "selected" : ""}>${escapeHTML(choice)}</option>`
    ).join("");
    const placeholder = `<option value="" disabled ${value ? "" : "selected"}>${escapeHTML(options.placeholder || "Selecione uma opção")}</option>`;
    return `<div class="${classes}"><label for="${id}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><select id="${id}" name="${escapeHTML(name)}" ${required}>${placeholder}${choices}</select></div>`;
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
    options.placeholder ? `placeholder="${escapeHTML(options.placeholder)}"` : "",
    inputMode ? `inputmode="${inputMode}"` : "",
    options.maxLength ? `maxlength="${options.maxLength}"` : "",
    options.pattern ? `pattern="${escapeHTML(options.pattern)}"` : "",
    dataAttributes,
    required
  ].filter(Boolean).join(" ");
  return `<div class="${classes}"><label for="${id}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><input id="${id}" name="${escapeHTML(name)}" type="${type}" value="${escapeHTML(value)}" ${attributes}></div>`;
}

function textarea(formKey, name, label, options = {}) {
  const current = valueFor(formKey, name);
  const required = options.required === false ? "" : "required";
  const placeholder = options.placeholder ? `placeholder="${escapeHTML(options.placeholder)}"` : "";
  return `<div class="field field-full"><label for="${formKey}-${name}">${escapeHTML(label)}${options.required === false ? "" : " *"}</label><textarea id="${formKey}-${name}" name="${escapeHTML(name)}" ${placeholder} ${required}>${escapeHTML(current)}</textarea></div>`;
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
        ${field("candidate1", "name", "Nome completo", { lettersOnly: true, autocomplete: "name", placeholder: "Ex.: Maria da Silva", full: true })}
        ${field("candidate1", "cpf", "CPF", { mask: "cpf", maxDigits: 11, maxLength: 14, pattern: "[0-9]{3}\\.[0-9]{3}\\.[0-9]{3}-[0-9]{2}", placeholder: "000.000.000-00" })}
        ${field("candidate1", "birth", "Data de nascimento", { type: "date" })}
        ${field("candidate1", "phone", "Telefone", { type: "tel", autocomplete: "tel", mask: "phone", maxDigits: 11, maxLength: 15, pattern: "\\([0-9]{2}\\) [0-9]{4,5}-[0-9]{4}", placeholder: "(11) 91234-5678" })}
        ${field("candidate1", "email", "E-mail", { type: "email", autocomplete: "email", placeholder: "nome@exemplo.com" })}
      </div>
      <aside class="trust-panel"><h2>Seu talento em primeiro lugar</h2><p>As informações pessoais ajudam a identificar seu cadastro. Revise seus dados antes de continuar.</p></aside>`;
    return workflowPage("candidate", 1, "Dados pessoais", "Vamos começar pelo básico para conectar você às oportunidades certas.", body, "candidato/perfil");
  }
  if (step === 2) {
    const body = `
      <div class="field-grid">
        ${field("candidate2", "education", "Escolaridade", { placeholder: "Selecione sua escolaridade", select: ["Ensino médio completo", "Superior cursando", "Superior completo", "Pós-graduação"] })}
        ${field("candidate2", "course", "Curso / formação", { placeholder: "Ex.: Administração" })}
      </div>
      <section class="form-inset">
        <h2>Experiência profissional</h2>
        <div class="field-grid">
          ${field("candidate2", "role", "Cargo", { placeholder: "Ex.: Analista de marketing", full: true })}
          ${field("candidate2", "company", "Empresa", { placeholder: "Ex.: Empresa atual" })}
          ${field("candidate2", "period", "Período", { placeholder: "Ex.: 2022 a 2025" })}
        </div>
      </section>
      <div class="field-grid">
        ${textarea("candidate2", "skills", "Habilidades", { placeholder: "Ex.: Excel, análise de dados, comunicação" })}
        ${textarea("candidate2", "interests", "Áreas de interesse", { placeholder: "Ex.: Marketing digital, análise de dados" })}
      </div>`;
    return workflowPage("candidate", 2, "Perfil profissional", "Mostre sua trajetória e os talentos que você quer colocar em prática.", body, "candidato/preferencias");
  }
  if (step === 3) {
    const body = `
      <div class="field-grid">
        ${field("candidate3", "area", "Área profissional desejada", { placeholder: "Ex.: Tecnologia", full: true })}
        ${field("candidate3", "location", "Localização", { placeholder: "Ex.: São Paulo, SP ou Remoto", full: true })}
        <fieldset class="field field-full" style="border: 0; padding: 0; margin: 0">
          <legend class="field-label">Modalidade de trabalho *</legend>
          <div class="choice-grid modality-grid">
            ${["Presencial", "Híbrido", "Remoto"].map((mode) => {
              const checked = valueFor("candidate3", "mode") === mode;
              return `<label class="choice-card modality-option"><input type="radio" name="mode" value="${mode}" ${checked ? "checked" : ""} required>${mode}</label>`;
            }).join("")}
          </div>
        </fieldset>
        ${field("candidate3", "contract", "Tipo de vaga", { placeholder: "Selecione o tipo de vaga", select: ["Tempo integral (CLT)", "Pessoa jurídica (PJ)", "Estágio", "Temporário"], full: true })}
      </div>
      <p class="form-footnote">Escolha uma modalidade de trabalho para revisar no resumo.</p>`;
    return workflowPage("candidate", 3, "Preferências", "Conte o que faz sentido para o seu próximo passo profissional.", body, "candidato/revisao");
  }
  return candidateReviewPage();
}

function reviewRows(formKey, fields) {
  return fields.map(([label, name]) => {
    const value = valueFor(formKey, name);
    return `<p><strong>${escapeHTML(label)}:</strong> ${value ? escapeHTML(value) : "Não informado"}</p>`;
  }).join("");
}

function candidateReviewPage() {
  const body = `
    <section class="review-panel">
      <h2>Dados pessoais</h2>
      ${reviewRows("candidate1", [["Nome", "name"], ["E-mail", "email"], ["Telefone", "phone"]])}
    </section>
    <section class="review-panel">
      <h2>Perfil profissional</h2>
      ${reviewRows("candidate2", [["Formação", "course"], ["Experiência", "role"], ["Habilidades", "skills"]])}
    </section>
    <section class="review-panel">
      <h2>Preferências</h2>
      ${reviewRows("candidate3", [["Área", "area"], ["Localização", "location"], ["Modalidade", "mode"], ["Tipo de vaga", "contract"]])}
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
  const name = valueFor("candidate1", "name");
  const greeting = name ? `${escapeHTML(name.split(" ")[0])},` : "Olá,";
  return `
    ${header()}
    <main class="workflow-main">
      <div class="workflow-width">
        <section class="confirmation-card">
          <img class="success-mark" src="${ICON.approved}" alt="">
          <h1>Seu perfil está pronto!</h1>
          <p>${greeting} seu próximo passo começa aqui. Explore as oportunidades e candidate-se às vagas que combinam com você.</p>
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
        ${field("company1", "companyName", "Nome da empresa", { lettersOnly: true, placeholder: "Ex.: Empresa Exemplo", full: true })}
        ${field("company1", "cnpj", "CNPJ", { mask: "cnpj", maxDigits: 14, maxLength: 18, pattern: "[0-9]{2}\\.[0-9]{3}\\.[0-9]{3}/[0-9]{4}-[0-9]{2}", placeholder: "00.000.000/0000-00", full: true })}
        ${field("company1", "segment", "Segmento", { placeholder: "Ex.: Tecnologia", full: true })}
      </div>
      <aside class="trust-panel"><h2>Um ambiente de confiança</h2><p>O cadastro empresarial passa por uma análise da RecrutAqui antes da disponibilização de vagas.</p></aside>`;
    return workflowPage("company", 1, "Cadastro empresarial", "Vamos conhecer a empresa que está pronta para encontrar novos talentos.", body, "empresa/contato");
  }
  if (step === 2) {
    const body = `
      <div class="field-grid">
        ${field("company2", "contactName", "Nome do responsável", { lettersOnly: true, placeholder: "Ex.: João da Silva", full: true })}
        ${field("company2", "phone", "Telefone", { type: "tel", mask: "phone", maxDigits: 11, maxLength: 15, pattern: "\\([0-9]{2}\\) [0-9]{4,5}-[0-9]{4}", placeholder: "(11) 91234-5678" })}
        ${field("company2", "email", "E-mail corporativo", { type: "email", placeholder: "contato@empresa.com" })}
      </div>
      <aside class="trust-panel"><h2>Mantenha o contato atualizado</h2><p>O retorno da análise será enviado para o e-mail corporativo informado.</p></aside>`;
    return workflowPage("company", 2, "Contato", "Com quem podemos conversar sobre as suas oportunidades?", body, "empresa/apresentacao");
  }
  if (step === 3) {
    const body = `
      <div class="field-grid">
        ${textarea("company3", "description", "Descrição da empresa", { placeholder: "Ex.: Conte um pouco sobre a empresa e sua cultura." })}
        ${textarea("company3", "openings", "Quais vagas deseja disponibilizar?", { placeholder: "Ex.: Desenvolvedor front-end, analista de marketing." })}
      </div>
      <aside class="review-panel">
        <h2>Antes de enviar</h2>
        ${reviewRows("company1", [["Empresa", "companyName"], ["Segmento", "segment"]])}
        ${reviewRows("company2", [["Responsável", "contactName"], ["Contato", "email"]])}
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
          <p>Recebemos as informações demonstrativas da ${escapeHTML(valueFor("company1", "companyName", "empresa informada"))}. A equipe da RecrutAqui analisaria o cadastro antes da publicação de qualquer vaga.</p>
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
    return null;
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
  return null;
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
  const page = pageFor(route);
  if (page === null) {
    const homePage = document.getElementById("home-page-template");
    APP.replaceChildren(homePage.content.cloneNode(true));
  } else {
    APP.innerHTML = page;
  }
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
    APP.querySelectorAll("[data-category-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button === filter));
    });
    APP.querySelectorAll("[data-job-card]").forEach((card) => {
      card.hidden = filter.dataset.categoryFilter !== "Todas as áreas" &&
        card.dataset.category !== filter.dataset.categoryFilter;
    });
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
    const maxDigits = Number(input.dataset.maxDigits);
    const digits = input.value.replace(/\D/g, "").slice(0, maxDigits);
    const mask = input.dataset.inputMask === "cpf"
      ? "###.###.###-##"
      : input.dataset.inputMask === "cnpj"
        ? "##.###.###/####-##"
        : digits.length > 10
          ? "(##) #####-####"
          : "(##) ####-####";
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