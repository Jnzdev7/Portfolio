const terminal = document.getElementById("terminal");
const output = document.getElementById("output");
const form = document.getElementById("command-form");
const input = document.getElementById("command-input");
const clock = document.getElementById("clock");
const year = document.getElementById("year");
const quickBar = document.getElementById("quick-bar");

const commands = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
  "whoami",
  "clear"
];

const aliases = {
  sobre: "about",
  habilidades: "skills",
  projetos: "projects",
  formacao: "education",
  contato: "contact",
  ls: "help",
  "?": "help"
};

const email = "juninhofigueiroa@gmail.com";

let history = [];
let historyIndex = -1;

year.textContent = new Date().getFullYear();

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

updateClock();
setInterval(updateClock, 1000);

function normalizeCommand(command) {
  return command
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHTML(text) {
  const entities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  };

  return String(text).replace(/[&<>"']/g, character => entities[character]);
}

function commandButton(name) {
  return `<button type="button" class="cmd" data-cmd="${name}">${name}</button>`;
}

function tags(list) {
  return `<div class="tags">${list.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join("")}</div>`;
}

function keyValue(rows) {
  return `<dl class="kv">${rows.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join("")}</dl>`;
}

function createResponseSection(title, content, modifier = "") {
  const match = title.match(/^(\d+)\.\s*(.*)$/);
  const heading = match
    ? `<span class="response-index">${match[1]}</span><span>${match[2]}</span>`
    : `<span>${title}</span>`;

  return `
    <div class="response-section">
      <div class="response-title">${heading}</div>
      <div class="response-box ${modifier}">
        ${content}
      </div>
    </div>
  `;
}

function addOutput(command, content) {
  const line = document.createElement("div");
  line.className = "command-output";

  line.innerHTML = `
    <div class="previous-command">
      <span class="prompt-user">carlos</span><span class="prompt-at">@</span><span class="prompt-host">portfolio</span><span class="prompt-path">:~</span><span class="prompt-symbol">$</span>
      <span>${escapeHTML(command)}</span>
    </div>
    <div class="response">
      ${content}
    </div>
  `;

  output.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

function showHelp() {
  const rows = [
    ["help", "Exibe os comandos disponíveis."],
    ["about", "Conheça um pouco sobre mim."],
    ["skills", "Veja minhas habilidades."],
    ["projects", "Conheça meus projetos."],
    ["education", "Minha formação acadêmica."],
    ["contact", "Entre em contato comigo."],
    ["whoami", "Um resumo rápido em uma linha."],
    ["clear", "Limpa o terminal."]
  ];

  return `
    <div class="section-title">COMANDOS DISPONÍVEIS</div>

    ${createResponseSection("01. NAVEGAÇÃO", rows.map(([name, description]) => `
      <div class="help-row">${commandButton(name)}<span>${description}</span></div>
    `).join(""))}

    ${createResponseSection("02. DICAS", `
      <p>Clique em qualquer comando para executá-lo.</p>
      <p>Use <span class="green">TAB</span> para completar e <span class="green">↑</span> <span class="green">↓</span> para navegar pelo histórico.</p>
      <p>Use <span class="green">CTRL+L</span> para limpar a tela.</p>
    `)}
  `;
}

function showAbout() {
  return `
    <div class="section-title">SOBRE MIM</div>

    ${createResponseSection("01. APRESENTAÇÃO", `
      <p>Olá, prazer! Me chamo <strong>Carlos César</strong> e sou um desenvolvedor full stack apaixonado por tecnologia e inovação. Atualmente, curso Ciência da Computação na UNIT, buscando sempre unir teoria e prática para entregar soluções completas e eficientes.</p>

      <p>Tenho experiência com ferramentas e linguagens como Git, GitHub, Java, C, JavaScript, Python, SQL Server, MySQL, Node.js e TypeScript. Com esse conjunto, desenvolvo tanto no front-end quanto no back-end, criando sistemas web robustos, escaláveis e de alto desempenho.</p>

      <p>Sou uma pessoa curiosa, comprometida e em constante aprendizado. Gosto de enfrentar desafios, participar de projetos colaborativos e me manter atualizado sobre boas práticas de desenvolvimento, arquitetura de software e performance.</p>

      <p>Estou sempre aberto a conexões, parcerias e novas oportunidades na área tech.</p>
    `)}

    ${createResponseSection("02. INFORMAÇÕES", keyValue([
      ["Nome", "Carlos César"],
      ["Idade", "20 anos"],
      ["Localização", "Aracaju, Sergipe"],
      ["Área", "Desenvolvimento Full Stack"]
    ]))}
  `;
}

function showSkills() {
  const groups = [
    ["01. LINGUAGENS", ["Java", "C", "JavaScript", "Python", "TypeScript"]],
    ["02. FRONT-END", ["HTML", "CSS", "JavaScript"]],
    ["03. BACK-END", ["Java", "Node.js", "Python"]],
    ["04. BANCO DE DADOS", ["MySQL", "SQL Server"]],
    ["05. FERRAMENTAS", ["Git", "GitHub", "Figma"]]
  ];

  return `
    <div class="section-title">SKILLS</div>

    <div class="skills-container">
      ${groups.map(([title, list]) => createResponseSection(title, tags(list))).join("")}
    </div>
  `;
}

function showProjects() {
  const projects = [
    {
      title: "01. STOCKFLOW",
      description: "Sistema de gerenciamento de estoque e vendas desenvolvido com HTML, CSS e JavaScript.",
      features: "controle de estoque, registro de vendas, validação de produtos, leitura de código de barras e armazenamento local.",
      label: "Tecnologias",
      stack: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "02. ELEVA CITY",
      description: "Projeto conceitual de uma plataforma voltada para cidades inteligentes, com foco na participação cidadã e na comunicação entre população e gestão pública.",
      features: "registro de ocorrências, acompanhamento de solicitações, mapa e acessibilidade.",
      label: "Ferramenta",
      stack: ["Figma"]
    },
    {
      title: "03. BEIRA-MAR PESCADOS",
      description: "Projeto de sistema de gestão para auxiliar os processos de uma empresa, desde a produção até a logística.",
      features: "controle de estoque, vendas, produção, funcionários e permissões de acesso.",
      label: "Tecnologias",
      stack: ["HTML", "CSS", "JavaScript", "Figma"]
    }
  ];

  return `
    <div class="section-title">MEUS PROJETOS</div>

    ${projects.map(project => createResponseSection(project.title, `
      <p>${project.description}</p>
      <p><span class="muted">Funcionalidades:</span> ${project.features}</p>
      <div class="meta-line"><span class="meta-label">${project.label}:</span>${tags(project.stack)}</div>
    `)).join("")}
  `;
}

function showEducation() {
  return `
    <div class="section-title">FORMAÇÃO ACADÊMICA</div>

    ${createResponseSection("01. CIÊNCIA DA COMPUTAÇÃO", `
      <p>Centro Universitário Tiradentes — UNIT</p>
      <div class="meta-line"><span class="status-badge">Formação atual</span></div>
    `)}

    ${createResponseSection("02. ENGENHARIA ELETRÔNICA", `
      <p>Universidade Federal de Sergipe — UFS</p>
      <div class="meta-line"><span class="status-badge">Dois períodos cursados</span></div>
    `)}
  `;
}

function showContact() {
  return `
    <div class="section-title">ENTRE EM CONTATO</div>

    ${createResponseSection("01. DISPONIBILIDADE", `
      <p>Estou aberto a oportunidades, projetos e conexões profissionais.</p>
    `)}

    ${createResponseSection("02. CONTATOS", `
      <div class="link-row">
        <span class="link-key">E-mail</span>
        <a href="mailto:${email}">${email}</a>
        <button type="button" class="copy-btn" data-copy="${email}">copiar</button>
      </div>

      <div class="link-row">
        <span class="link-key">GitHub</span>
        <a href="https://github.com/Jnzdev7" target="_blank" rel="noopener noreferrer">github.com/Jnzdev7</a>
      </div>

      <div class="link-row">
        <span class="link-key">LinkedIn</span>
        <a href="https://www.linkedin.com/in/jnzdev/" target="_blank" rel="noopener noreferrer">linkedin.com/in/jnzdev</a>
      </div>
    `)}
  `;
}

function showWhoami() {
  return `
    ${createResponseSection("CARLOS CÉSAR", `
      <p>Desenvolvedor Full Stack · Aracaju, SE</p>
      <p class="muted">Estudante de Ciência da Computação na UNIT, aberto a oportunidades.</p>
      <div class="meta-line">${commandButton("about")}${commandButton("projects")}${commandButton("contact")}</div>
    `)}
  `;
}

function showNotFound(rawCommand) {
  const typed = normalizeCommand(rawCommand);
  const suggestion = commands.find(command => command.startsWith(typed.slice(0, 2)) && typed.length >= 2);

  return `
    <div class="section-title">COMANDO NÃO ENCONTRADO</div>

    ${createResponseSection("ERRO", `
      <p class="error">Comando não encontrado: ${escapeHTML(rawCommand)}</p>
      ${suggestion ? `<p>Você quis dizer ${commandButton(suggestion)}?</p>` : ""}
      <p class="muted">Digite ${commandButton("help")} para consultar os comandos disponíveis.</p>
    `, "is-error")}
  `;
}

const handlers = {
  help: showHelp,
  about: showAbout,
  skills: showSkills,
  projects: showProjects,
  education: showEducation,
  contact: showContact,
  whoami: showWhoami
};

function clearTerminal() {
  output.innerHTML = "";
  input.value = "";
  terminal.scrollTop = 0;
}

function executeCommand(rawCommand) {
  const normalized = normalizeCommand(rawCommand);

  if (!normalized) {
    return;
  }

  const command = aliases[normalized] || normalized;

  if (command === "clear") {
    clearTerminal();
    return;
  }

  const handler = handlers[command];
  addOutput(rawCommand, handler ? handler() : showNotFound(rawCommand));
}

function runCommand(command) {
  if (history[history.length - 1] !== command) {
    history.push(command);
  }

  historyIndex = history.length;
  executeCommand(command);
  input.value = "";
  input.focus({ preventScroll: true });
}

quickBar.innerHTML = commands.map(commandButton).join("");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const command = input.value.trim();

  if (!command) {
    return;
  }

  runCommand(command);
});

input.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.key.toLowerCase() === "l") {
    event.preventDefault();
    clearTerminal();
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();

    if (historyIndex > 0) {
      historyIndex--;
      input.value = history[historyIndex];
    }
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();

    if (historyIndex < history.length - 1) {
      historyIndex++;
      input.value = history[historyIndex];
    } else {
      historyIndex = history.length;
      input.value = "";
    }
  }

  if (event.key === "Tab") {
    event.preventDefault();

    const typed = normalizeCommand(input.value);
    const matches = commands.filter(command => command.startsWith(typed));

    if (matches.length === 1) {
      input.value = matches[0];
    } else if (matches.length > 1) {
      addOutput(input.value || "tab", `
        <div class="section-title">SUGESTÕES DE COMANDOS</div>

        ${createResponseSection("COMANDOS ENCONTRADOS", `
          <div class="tags">${matches.map(commandButton).join("")}</div>
        `)}
      `);
    }
  }
});

terminal.addEventListener("click", function (event) {
  const copyButton = event.target.closest("[data-copy]");

  if (copyButton) {
    const original = copyButton.textContent;

    const confirmCopy = () => {
      copyButton.textContent = "copiado";
      copyButton.classList.add("done");

      setTimeout(() => {
        copyButton.textContent = original;
        copyButton.classList.remove("done");
      }, 1600);
    };

    if (navigator.clipboard) {
      navigator.clipboard.writeText(copyButton.dataset.copy).then(confirmCopy).catch(() => {});
    }

    return;
  }

  const commandTrigger = event.target.closest("[data-cmd]");

  if (commandTrigger) {
    runCommand(commandTrigger.dataset.cmd);
    return;
  }

  if (!window.getSelection().toString() && !event.target.closest("a")) {
    input.focus({ preventScroll: true });
  }
});

quickBar.addEventListener("click", function (event) {
  const commandTrigger = event.target.closest("[data-cmd]");

  if (commandTrigger) {
    runCommand(commandTrigger.dataset.cmd);
  }
});

window.addEventListener("load", function () {
  input.focus({ preventScroll: true });
});