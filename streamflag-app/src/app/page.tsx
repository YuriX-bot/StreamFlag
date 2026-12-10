
const features = [
  {
    icon: "📡",
    title: "Multistreaming",
    description: "Distribua sua transmissão para várias plataformas usando uma única conexão."
  },
  {
    icon: "💬",
    title: "Chat unificado",
    description: "Acompanhe as mensagens das suas comunidades em um único painel."
  },
  {
    icon: "📊",
    title: "Estatísticas",
    description: "Acompanhe o desempenho das suas transmissões em um só lugar."
  }
];

const platforms = ["YouTube", "Twitch", "TikTok", "Facebook"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080914] text-white">
      {/* NAVEGAÇÃO */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080914]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-xl font-black tracking-wider">
            <span className="text-violet-500">◈</span> STREAMFLAG
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
            <a href="#recursos" className="hover:text-white">Recursos</a>
            <a href="#plataformas" className="hover:text-white">Plataformas</a>
            <a href="#planos" className="hover:text-white">Planos</a>
          </div>

          <a href="#planos" className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500">
            Começar agora
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-24 md:py-36">
        <div className="pointer-events-none absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-700/20 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-bold tracking-widest text-violet-300">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              MULTISTREAMING PARA GAMERS
            </div>

            <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
              Uma live.
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                Todas as plataformas.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-gray-400">
              Leve suas transmissões para novos públicos.
              Conecte seus canais e gerencie tudo em um único lugar.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#planos" className="rounded-xl bg-violet-600 px-7 py-4 font-bold shadow-lg shadow-violet-900/30 transition hover:bg-violet-500">
                Começar gratuitamente ↗
              </a>

              <a href="#recursos" className="rounded-xl border border-white/15 px-7 py-4 font-semibold transition hover:bg-white/5">
                Conhecer a plataforma
              </a>
            </div>

            <p className="mt-6 text-xs text-gray-500">
              Desenvolvido para quem vive o universo gamer.
            </p>
          </div>

          {/* PAINEL ILUSTRATIVO */}
          <div className="rounded-2xl border border-violet-500/30 bg-[#111426] p-5 shadow-2xl shadow-violet-950/40">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-bold tracking-widest text-gray-400">
                STREAMFLAG CONTROL
              </span>
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-bold text-green-400">
                ● ONLINE
              </span>
            </div>

            <div className="mt-5 flex h-52 flex-col items-center justify-center rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-950 to-[#080914]">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-violet-600 text-2xl shadow-lg shadow-violet-500/30">
                ▶
              </div>
              <span className="text-xs font-bold tracking-widest text-violet-300">
                SUA TRANSMISSÃO
              </span>
              <span className="mt-2 text-xs text-gray-500">
                Prévia demonstrativa
              </span>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-bold text-gray-400">
                DESTINOS DE TRANSMISSÃO
              </p>

              <div className="grid grid-cols-2 gap-3">
                {platforms.map((platform) => (
                  <div key={platform} className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-sm font-semibold">
                    <span className="mr-2 text-violet-400">◈</span>
                    {platform}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-white/10 p-4">
              <p className="text-xs text-gray-500">STATUS DO SISTEMA</p>
              <p className="mt-2 text-sm font-bold text-violet-300">
                Aguardando conexão do streamer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PLATAFORMAS */}
      <section id="plataformas" className="border-y border-white/10 bg-white/[0.02] px-6 py-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-gray-500">
            PENSADO PARA AS PLATAFORMAS QUE VOCÊ USA
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-5 md:gap-12">
            {platforms.map((platform) => (
              <span key={platform} className="text-lg font-bold text-gray-300">
                {platform}
              </span>
            ))}
          </div>
          <p className="mt-5 text-xs text-gray-600">
            Integrações sujeitas à disponibilidade e às permissões de cada plataforma.
          </p>
        </div>
      </section>

      {/* RECURSOS */}
      <section id="recursos" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="text-xs font-black tracking-[0.25em] text-violet-400">
              RECURSOS
            </span>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">
              Tudo conectado.
              <span className="text-violet-400"> Um só lugar.</span>
            </h2>
            <p className="mt-5 text-gray-400">
              Ferramentas para levar suas transmissões mais longe.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-white/10 bg-[#111323] p-8 transition hover:-translate-y-1 hover:border-violet-500/50">
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="mt-7 text-xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="border-t border-white/10 bg-[#0C0E1B] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <span className="text-xs font-black tracking-[0.25em] text-violet-400">
              PLANOS
            </span>
            <h2 className="mt-4 text-4xl font-black">Escolha seu próximo nível.</h2>
            <p className="mt-4 text-gray-400">
              Opções para diferentes momentos da sua jornada.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {name:"Starter", price:"Grátis", description:"Para começar", items:["1 destino simultâneo","Painel básico","Qualidade original"]},
              {name:"Pro", price:"R$ 19,90", description:"Para crescer", items:["Até 3 destinos","Chat unificado","Estatísticas"], popular:true},
              {name:"Premium", price:"R$ 39,90", description:"Para ir mais longe", items:["Até 5 destinos","Estatísticas avançadas","Suporte prioritário"]}
            ].map((plan) => (
              <article key={plan.name} className={`relative rounded-2xl border p-8 ${plan.popular ? "border-violet-500 bg-violet-950/20" : "border-white/10 bg-[#111323]"}`}>
                {plan.popular && (
                  <span className="mb-5 inline-block rounded-full bg-violet-600 px-3 py-1 text-xs font-bold">
                    MAIS POPULAR
                  </span>
                )}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{plan.description}</p>
                <div className="my-7 text-3xl font-black">
                  {plan.price}
                  {plan.price !== "Grátis" && <span className="text-sm font-normal text-gray-400">/mês</span>}
                </div>
                <ul className="space-y-4 text-sm text-gray-300">
                  {plan.items.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <a href="#inicio" className={`mt-9 block rounded-xl py-4 text-center font-bold ${plan.popular ? "bg-violet-600 hover:bg-violet-500" : "border border-white/20 hover:bg-white/5"}`}>
                  Conhecer plano
                </a>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-gray-500">
            Valores e funcionalidades ilustrativos, sujeitos à definição comercial.
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-white/10 px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 md:flex-row">
          <div>
            <div className="text-xl font-black">
              <span className="text-violet-500">◈</span> STREAMFLAG
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Uma live. Todas as plataformas.
            </p>
          </div>
          <p className="text-xs text-gray-600">
            © 2026 StreamFlag. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
