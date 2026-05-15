# Performance Goal Check - Bloco 03

## Branch

`03_CRUD_Categoria`

## Implementado nesta branch

- Criacao da interface `Categoria`
- Criacao da service com Axios
- Consumo do backend local em `http://localhost:3000`
- Listagem de categorias com `GET`
- Cadastro de categoria com `POST`
- Edicao de categoria com `PUT`
- Exclusao de categoria com `DELETE`
- Rotas para listar, cadastrar, editar e deletar categoria

## Estrutura adicionada nesta etapa

```bash
src/models/Categoria.ts
src/services/Service.ts
src/components/categorias/listaCategorias/ListaCategorias.tsx
src/components/categorias/cardCategorias/CardCategorias.tsx
src/components/categorias/formCategoria/FormCategoria.tsx
src/components/categorias/deleteCategoria/DeleteCategoria.tsx
```

## Como testar localmente

### Backend

```bash
npm install
npm run start:dev
```

### Frontend

```bash
git checkout 03_CRUD_Categoria
npm install
npm run dev
```

## Rotas da aplicacao

- `/categorias`
- `/cadastrarCategoria`
- `/editarCategoria/:id`
- `/deletarCategoria/:id`

## Validacao esperada

- Listar categorias vindas do backend
- Cadastrar nova categoria
- Editar categoria existente
- Deletar categoria existente
