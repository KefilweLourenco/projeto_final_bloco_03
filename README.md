# Performance Goal Check - Bloco 03

## Branch

`01_Componente_Home_navbar_footer`

## Objetivo da branch

Esta branch contempla somente a primeira etapa do projeto em React da Generation Brasil:

- Construção inicial do projeto
- Configuração do Tailwind CSS
- Criação dos componentes `Navbar`, `Home` e `Footer`
- Estilização simples com Tailwind e Flexbox

## O que foi implementado

- Projeto React com Vite e TypeScript
- Configuração inicial do Tailwind CSS
- Arquivo `index.css` com as diretivas do Tailwind
- Limpeza dos arquivos padrão do Vite
- Componente `Navbar` com nome da farmácia e links visuais
- Página `Home` com título, subtítulo e área visual de apresentação
- Componente `Footer` com informações do projeto
- Renderização no `App.tsx` apenas de:
  - `Navbar`
  - `Home`
  - `Footer`

## Bibliotecas utilizadas nesta etapa

- Tailwind CSS
- React Router DOM
- Axios
- Phosphor Icons
- React Spinners

Observação:
Nesta branch, as bibliotecas obrigatórias foram instaladas, mas recursos como rotas completas, consumo de API e demais funcionalidades futuras ainda não foram implementados.

## Estrutura utilizada

```bash
src/
  components/
    footer/
      Footer.tsx
    navbar/
      Navbar.tsx
  pages/
    home/
      Home.tsx
  App.tsx
  App.css
  index.css
  main.tsx
```

## Como executar o projeto

```bash
git checkout 01_Componente_Home_navbar_footer
npm install
npm run dev
```

## Resultado esperado

Ao abrir a aplicação, devem aparecer:

- Navbar no topo
- Home ao centro
- Footer no final da página

Tudo com estilização simples, usando Tailwind CSS e Flexbox, seguindo o padrão ensinado pela Generation Brasil.
