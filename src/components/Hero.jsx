export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-blue-900 overflow-hidden pt-16">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')`
        }}
      />

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800" style={{ opacity: 0.85 }} />

      {/* Decorative circles */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Contenu gauche */}
          <div className="text-white animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-green-300 text-sm font-medium">Disponible maintenant — 24h/24 / 7j/7</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none mb-6">
              Votre plombier
              <span className="block text-orange-400">de confiance.</span>
            </h1>

            <p className="text-blue-100 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Fuite d'eau, débouchage, installation... Intervention rapide dans toute la région.
              Devis gratuit, artisan certifié.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="tel:+33612345678"
                className="bg-orange-500 hover:bg-orange-400 text-white px-8 py-4 rounded-2xl font-extrabold text-lg transition-all hover:scale-105 flex items-center justify-center gap-3 shadow-xl shadow-orange-500/30"
              >
                <span className="text-2xl">📞</span>
                Appeler maintenant
              </a>
              <a
                href="#contact"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all backdrop-blur-sm flex items-center justify-center gap-2"
              >
                Devis gratuit
                <span>→</span>
              </a>
            </div>

            {/* Badges de confiance */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
                <span>⭐⭐⭐⭐⭐</span>
                <span className="text-blue-200 font-medium">4.9/5</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
                <span>✅</span>
                <span className="text-blue-200 font-medium">Artisan RGE certifié</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
                <span>⚡</span>
                <span className="text-blue-200 font-medium">Intervention &lt; 30 min</span>
              </div>
            </div>
          </div>

          {/* Image droite */}
          <div className="hidden lg:block relative">
            <div className="absolute -inset-6 bg-orange-500/15 rounded-3xl blur-3xl" />
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700&q=85"
                alt="Plombier professionnel en intervention"
                className="relative rounded-3xl w-full h-[580px] object-cover shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700&q=85'
                }}
              />
              {/* Carte flottante bas */}
              <div className="absolute -bottom-5 -left-8 bg-white rounded-2xl p-4 shadow-2xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">⚡</div>
                  <div>
                    <div className="font-extrabold text-gray-900 text-sm">Intervention rapide</div>
                    <div className="text-green-600 text-xs font-semibold">Sous 30 minutes chrono</div>
                  </div>
                </div>
              </div>
              {/* Carte flottante haut */}
              <div className="absolute -top-5 -right-6 bg-orange-500 rounded-2xl p-4 shadow-2xl">
                <div className="text-white text-center">
                  <div className="font-extrabold text-xl">500+</div>
                  <div className="text-orange-100 text-xs">interventions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
