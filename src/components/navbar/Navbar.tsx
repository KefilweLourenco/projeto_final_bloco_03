import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="w-full bg-cyan-800 text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-8 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold">Farmacia Generation</h1>
          <p className="text-sm text-cyan-100">
            Cuidado, bem-estar e praticidade em um so lugar.
          </p>
        </div>

        <nav className="flex flex-wrap gap-4 text-base font-medium">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/categorias" className="hover:underline">
            Categorias
          </Link>
          <Link to="/cadastrarCategoria" className="hover:underline">
            Cadastrar Categoria
          </Link>
          <Link to="/produtos" className="hover:underline">
            Produtos
          </Link>
          <Link to="/cadastrarProduto" className="hover:underline">
            Cadastrar Produto
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
