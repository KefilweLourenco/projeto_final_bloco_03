import { Drop, FirstAidKit, Heartbeat, Pill } from 'phosphor-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[radial-gradient(circle_at_top,#e0f7fa_0%,#f8fafc_45%,#f1f5f9_100%)] px-8 py-16">
      <section className="flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-6">
          <span className="w-fit rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-cyan-900">
            E-commerce de farmacia
          </span>

          <div className="flex flex-col gap-4">
            <h2 className="text-5xl font-bold leading-tight text-cyan-950 lg:text-6xl">
              Farmacia Generation
            </h2>
            <p className="max-w-xl text-xl leading-relaxed text-slate-700">
              Cuidando da sua saude com tecnologia, praticidade e produtos
              organizados por categoria para facilitar o seu dia a dia.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/produtos"
              className="rounded-xl bg-cyan-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-cyan-800"
            >
              Ver Produtos
            </Link>
            <Link
              to="/categorias"
              className="rounded-xl border border-cyan-700 px-6 py-3 font-semibold text-cyan-800 transition hover:bg-cyan-50"
            >
              Ver Categorias
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <Pill size={34} className="text-cyan-700" weight="fill" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Medicamentos organizados
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <Drop size={34} className="text-cyan-700" weight="fill" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Itens de higiene e cuidados
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <Heartbeat size={34} className="text-cyan-700" weight="fill" />
              <p className="mt-3 text-sm font-semibold text-slate-800">
                Saude e bem-estar em destaque
              </p>
            </div>
          </div>
        </div>

        <div className="relative flex min-h-[420px] flex-1 items-center justify-center">
          <div className="relative flex w-full max-w-md flex-col gap-5 rounded-[2rem] border border-cyan-100 bg-white/90 p-8 shadow-xl backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-cyan-700">
                  Farmacia Generation
                </p>
                <h3 className="mt-2 text-3xl font-bold text-cyan-950">
                  Saude e bem-estar
                </h3>
              </div>

              <div className="rounded-2xl bg-cyan-100 p-4">
                <FirstAidKit size={42} className="text-cyan-800" weight="fill" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-cyan-50 p-4">
                <p className="text-sm font-semibold text-cyan-900">Shampoo</p>
                <p className="mt-1 text-sm text-slate-600">
                  Cuidados diarios e higiene.
                </p>
              </div>

              <div className="rounded-2xl bg-cyan-50 p-4">
                <p className="text-sm font-semibold text-cyan-900">Vitaminas</p>
                <p className="mt-1 text-sm text-slate-600">
                  Suplementos para rotina.
                </p>
              </div>

              <div className="rounded-2xl bg-cyan-50 p-4">
                <p className="text-sm font-semibold text-cyan-900">Pomadas</p>
                <p className="mt-1 text-sm text-slate-600">
                  Tratamento e alivio rapido.
                </p>
              </div>

              <div className="rounded-2xl bg-cyan-50 p-4">
                <p className="text-sm font-semibold text-cyan-900">Infantil</p>
                <p className="mt-1 text-sm text-slate-600">
                  Itens para toda a familia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
