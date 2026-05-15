import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="w-full bg-cyan-700 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <h1 className="text-3xl font-bold">Farmacia Generation</h1>

        <nav className="flex gap-6 text-lg">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/categorias" className="hover:underline">
            Categorias
          </Link>
          <Link to="/cadastrarCategoria" className="hover:underline">
            Cadastrar Categoria
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
