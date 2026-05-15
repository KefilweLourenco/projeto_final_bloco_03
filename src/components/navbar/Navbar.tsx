function Navbar() {
  return (
    <header className="w-full bg-cyan-700 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        <h1 className="text-3xl font-bold">Farmácia Generation</h1>

        <nav className="flex gap-6 text-lg">
          <a href="#" className="hover:underline">
            Home
          </a>
          <a href="#" className="hover:underline">
            Categorias
          </a>
          <a href="#" className="hover:underline">
            Cadastrar Categoria
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
