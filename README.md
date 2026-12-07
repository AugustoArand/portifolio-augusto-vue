# Portfólio Augusto Arand - Vue.js

Portfólio pessoal criado com Vue.js e publicado no Railway.

![Portfolio Screenshot](https://github.com/user-attachments/assets/ae2022f1-d266-4fa5-9322-bcd732d29035)

## ✨ Características

- **Header com Navegação**: Menu com links para Sobre mim, Projetos, Stacks Conhecidas e Artigos
- **Seção Sobre Mim**: Card com imagem e texto à esquerda, campo de texto à direita
- **Seção de Projetos**: Carrossel interativo com navegação entre projetos
- **Seção de Stacks Conhecidas**: Cards com imagens, descrições e níveis de proficiência
- **Seção de Artigos**: Lista de artigos com links
- **Blog** (`/blog`): Links das wikis escritas no Nexus Notes, com busca e filtro por tags
- **Rodapé**: Informações de contato e links para redes sociais
- **Design Responsivo**: Adaptado para diferentes tamanhos de tela

## 🚀 Tecnologias Utilizadas

- **Vue.js 3** - Framework JavaScript progressivo
- **Vite** - Build tool moderna e rápida
- **CSS3** - Estilização com animações e transições
- **GitHub Actions** - CI/CD para deploy automático

## 📦 Instalação e Uso

### Pré-requisitos

- Node.js 20.x ou superior
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone https://github.com/AugustoArand/portifolio-augusto-vue.git

# Entre no diretório
cd portifolio-augusto-vue

# Instale as dependências
npm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:8080/`

### Build para Produção

```bash
# Crie a build de produção
npm run build

# Pré-visualize a build de produção
npm run preview
```

## 🌐 Deploy

O site está publicado no Railway:
```
https://portfolio-production-ac84.up.railway.app
```

O GitHub Pages continua ativo pelo workflow `.github/workflows/deploy.yml`, que faz a build com `VITE_BASE=/portifolio-augusto-vue/`. Sem essa variável, a base é `/` (Railway).

O site é 100% estático: não há backend nem banco de dados. Todo push na `main` gera uma nova build no Railway.

## 📁 Estrutura do Projeto

```
portifolio-augusto-vue/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow de deploy no GitHub Pages
├── public/                     # Arquivos públicos estáticos
├── src/
│   ├── assets/
│   │   └── main.css           # Estilos globais
│   ├── components/
│   │   ├── HeaderComponent.vue      # Cabeçalho com navegação
│   │   ├── AboutSection.vue         # Seção sobre mim
│   │   ├── ProjectsSection.vue      # Seção de projetos com carrossel
│   │   ├── StacksSection.vue        # Seção de stacks conhecidas
│   │   ├── ArticlesSection.vue      # Seção de artigos
│   │   └── FooterComponent.vue      # Rodapé
│   ├── data/
│   │   └── portfolioData.js   # Todo o conteúdo do site (projetos, artigos, wikis...)
│   ├── views/
│   │   ├── Home.vue           # Página inicial
│   │   ├── AllProjects.vue    # /projetos
│   │   └── Blog.vue           # /blog (wikis do Nexus Notes)
│   ├── App.vue                # Componente raiz
│   └── main.js                # Ponto de entrada
├── index.html                 # HTML principal
├── vite.config.js             # Configuração do Vite
└── package.json               # Dependências e scripts

```

## 🎨 Personalização

Todo o conteúdo do site fica em `src/data/portfolioData.js`. Edite o arquivo, faça commit e push na `main`:

1. **Sobre mim**: objeto `about`
2. **Projetos**: array `projects` (imagens locais via `imageKey`, mapeadas em `src/composables/usePortfolioData.js`)
3. **Stacks**: array `stacks`
4. **Artigos**: array `articles`
5. **Blog**: array `wikis` (título, link, tags...) — veja o exemplo comentado no arquivo
6. **Contato**: objeto `contact`
7. **Cores e Estilos**: `src/assets/main.css` e os estilos dos componentes

## 📝 Licença

Este projeto está sob a licença ISC.

## 👤 Autor

**Augusto Arand**

- GitHub: [@AugustoArand](https://github.com/AugustoArand)

---

Desenvolvido com ❤️ usando Vue.js
