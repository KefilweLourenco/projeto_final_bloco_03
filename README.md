# Performance Goal Check - Bloco 03

## Branch

`02_Rotas`

## Implementado nesta branch

- Configuracao do `BrowserRouter` no `main.tsx`
- Configuracao das rotas no `App.tsx`
- Rota `/` para `Home`
- Rota `/categorias` para pagina provisoria `Categorias`
- Rota `/cadastrarCategoria` para pagina provisoria `CadastrarCategoria`
- Atualizacao da `Navbar` para usar `Link` do React Router DOM

## Estrutura adicionada nesta etapa

```bash
src/pages/categorias/Categorias.tsx
src/pages/cadastrarCategoria/CadastrarCategoria.tsx
```

## Como testar

```bash
git checkout 02_Rotas
npm install
npm run dev
```

## Validacao esperada

- `Home` abre em `/`
- `Categorias` abre em `/categorias`
- `Cadastrar Categoria` abre em `/cadastrarCategoria`
- `Navbar` e `Footer` continuam aparecendo na aplicacao
