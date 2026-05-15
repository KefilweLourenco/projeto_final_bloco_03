function Footer() {
  return (
    <footer className="flex justify-center bg-cyan-900 py-6 text-white">
      <div className="flex flex-col items-center">
        <p className="text-xl font-bold">Projeto Final Bloco 03</p>
        <p>Desenvolvido por Kefilwe Lourenço</p>
        <p>Generation Brasil</p>
        <p>{new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

export default Footer
