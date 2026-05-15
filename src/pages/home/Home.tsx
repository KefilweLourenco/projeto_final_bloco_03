function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-100 px-8 py-16">
      <section className="flex w-full max-w-7xl items-center justify-between gap-8">
        <div className="flex flex-col gap-4">
          <h2 className="text-5xl font-bold text-cyan-900">Farmácia Generation</h2>
          <p className="text-2xl text-slate-700">
            Cuidando da sua saúde com tecnologia e praticidade.
          </p>
        </div>

        <div className="flex h-72 w-72 items-center justify-center rounded-full bg-cyan-200">
          <span className="text-center text-2xl font-bold text-cyan-900">
            Saúde e
            <br />
            bem-estar
          </span>
        </div>
      </section>
    </main>
  )
}

export default Home
