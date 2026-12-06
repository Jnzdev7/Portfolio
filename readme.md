# Carlos.dev | Terminal Portfolio

Portfólio interativo de **Carlos César**, desenvolvedor Full Stack, com visual de terminal. O visitante explora minha trajetória digitando comandos, ou clicando neles.

## Funcionalidades

- Terminal interativo com histórico de comandos e autocompletar.
- Comandos clicáveis: na tela de boas-vindas, no `help` e na barra de atalhos (útil no celular).
- Sugestão automática quando o comando digitado não existe.
- Botão para copiar o e-mail na seção de contato.
- Respostas organizadas em caixas com título, tags e listas de informações.
- Layout responsivo, com foco visível para navegação por teclado e respeito a `prefers-reduced-motion`.
- Relógio em tempo real e ano atualizado automaticamente no rodapé.

## Comandos

| Comando     | Descrição                          | Alias        |
|-------------|------------------------------------|--------------|
| `help`      | Lista os comandos disponíveis      | `ls`, `?`    |
| `about`     | Apresentação e informações pessoais | `sobre`      |
| `skills`    | Habilidades por categoria          | `habilidades`|
| `projects`  | Projetos desenvolvidos             | `projetos`   |
| `education` | Formação acadêmica                 | `formacao`   |
| `contact`   | E-mail, GitHub e LinkedIn          | `contato`    |
| `whoami`    | Resumo rápido em poucas linhas     |              |
| `clear`     | Limpa o terminal                   |              |

## Atalhos de teclado

| Tecla      | Ação                               |
|------------|------------------------------------|
| `Enter`    | Executa o comando                  |
| `Tab`      | Completa ou sugere comandos        |
| `↑` / `↓`  | Navega pelo histórico              |
| `Ctrl + L` | Limpa o terminal                   |

## Estrutura

```
.
├── index.html   # estrutura da página
├── style.css    # estilos e responsividade
├── script.js    # comandos e interações
└── README.md
```

## Como executar

Não há dependências nem etapa de build. Basta abrir o `index.html` no navegador.

Se preferir um servidor local, use a extensão **Live Server** do VS Code ou, com Node.js instalado:

```bash
npx serve
```

## Como personalizar

- **Novo comando:** adicione o nome em `commands`, crie uma função `showNome()` que retorne o HTML e registre-a em `handlers` no `script.js`.
- **Alias em português:** adicione a entrada em `aliases`.
- **Conteúdo:** edite os textos diretamente nas funções `showAbout`, `showSkills`, `showProjects`, `showEducation` e `showContact`.
- **Cores:** altere as variáveis CSS no bloco `:root` do `style.css`.

## Publicação

Funciona em qualquer hospedagem estática, como o GitHub Pages: envie os arquivos para o repositório e ative o Pages em **Settings → Pages**.

## Tecnologias

HTML5, CSS3 e JavaScript puro, com a fonte [JetBrains Mono](https://www.jetbrains.com/lp/mono/).

## Contato

- E-mail: [juninhofigueiroa@gmail.com](mailto:juninhofigueiroa@gmail.com)
- GitHub: [github.com/Jnzdev7](https://github.com/Jnzdev7)
- LinkedIn: [linkedin.com/in/jnzdev](https://www.linkedin.com/in/jnzdev/)