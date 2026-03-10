# Aplicação de Cadastro de Filmes

Este repositório contém uma aplicação web simples para cadastrar, listar e gerenciar filmes usando **React**, **TypeScript** e **Vite**. O objetivo principal é a implementação de um projeto prático de final de semestre, com recursos de tema, validação de formulários e armazenamento local.

---

## 🛠 Tecnologias utilizadas

- [React](https://reactjs.org/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) como bundler e servidor de desenvolvimento
- [ESLint](https://eslint.org/) para linting
- [styled-components](https://styled-components.com/) para estilos (tema global)
- `localStorage` para persistência de dados no navegador

---

## 📁 Estrutura do projeto

```text
src/
├─ components/          # Componentes reutilizáveis (cards, formulários, layout)
├─ context/             # Contexto de tema
├─ hooks/               # Hooks customizados (`useFilmes`, `useGeneros`)
├─ pages/               # Páginas principais (home, criar-filme)
├─ routers/             # Configuração de rotas
├─ styles/              # Estilos globais e tema
├─ types/               # Definições de tipos TypeScript
└─ utils/               # Utilitários (validação de formulário)
```

Os gêneros dos filmes estão definidos em `public/generos.json`, e os estilos globais e tema ficam em `src/styles`.

---

## 🚀 Como rodar o projeto

1. Clone o repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd trabalho-final-2026-1
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra [http://localhost:5173](http://localhost:5173) no navegador.

> O aplicativo armazena os filmes cadastrados no `localStorage`. Para limpar a lista basta apagar os dados do navegador ou usar as ferramentas de desenvolvedor.

---

## ✨ Funcionalidades principais

- Listagem dinâmica de filmes cadastrados
- Formulário de criação com validações (título, ano, nota, gênero, etc.)
- Tema global aplicado via `styled-components` (claro/escuro)
- Persistência local usando `localStorage`
- Uso de hooks customizados para separar lógica de estado

---

## 📝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Abrir uma *issue* descrevendo melhorias ou bugs.
2. Fazer um *fork* e enviar um *pull request* com suas alterações.
3. Seguir as convenções de código existentes e testar localmente.

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE) (ou outra, se aplicável).

---

Obrigado por conferir o projeto! 🍿

