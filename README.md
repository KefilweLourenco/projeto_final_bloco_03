# Performance Goal Check - Bloco 03

## Branch

`04_feature_relacionamento_produto`

## Implementado nesta branch

- Integracao do frontend com o recurso `Produto`
- Consumo do backend local em `http://localhost:3000`
- Listagem de produtos com categoria relacionada
- Cadastro de produto com selecao de categoria
- Edicao de produto
- Exclusao de produto
- Novas rotas para produtos no frontend
- Ajuste visual da Home com tema de farmacia

## Estrutura adicionada nesta etapa

```bash
src/models/Produto.ts
src/components/produtos/listaProdutos/ListaProdutos.tsx
src/components/produtos/cardProdutos/CardProdutos.tsx
src/components/produtos/formProduto/FormProduto.tsx
src/components/produtos/deleteProduto/DeleteProduto.tsx
```

## Rotas adicionadas

- `/produtos`
- `/cadastrarProduto`
- `/editarProduto/:id`
- `/deletarProduto/:id`

## Como testar localmente

### Backend

```bash
git checkout 03_CRUD_Produto_Relacionamento
npm install
npm run start:dev
```

### Frontend

```bash
git checkout 04_feature_relacionamento_produto
npm install
npm run dev
```

## Validacao esperada

- Produtos listados com categoria relacionada
- Cadastro de novo produto
- Edicao de produto existente
- Exclusao de produto existente
- Navegacao funcionando entre Home, Categorias e Produtos
