export default function Emergency() {
  return (
    <section className="bg-blue-900 py-20 relative overflow-hidden">
      {/* Motif de fond */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
          <span className="text-red-300 text-sm font-semibold">Urgence plomberie disponible maintenant</span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
          Besoin d'un plombier
          <span className="text-orange-400 block">immédiatement ?</span>
        </h2>

        <p className="text-blue-200 text-xl mb-10 max-w-2xl mx-auto">
          Fuite d'eau, canalisation bouchée, dégât des eaux... Nous intervenons en urgence,
          même la nuit et le week-end.
        </p>

        <a
          href="tel:+33612345678"
          className="inline-flex items-center gap-4 bg-orange-500 hover:bg-orange-400 text-white px-10 py-5 rounded-2xl font-extrabold text-2xl md:text-3xl transition-all hover:scale-105 shadow-2xl shadow-orange-500/30 animate-pulse-slow"
        >
          <span>📞</span>
          <span>06 12 34 56 78</span>
        </a>

        <div className="mt-4 text-blue-300 text-sm">
          Réponse garantie en moins de 2 minutes
        </div>

        {/* 3 points forts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/10">
          {[
            { icon: '⚡', title: 'Intervention ultra rapide', desc: 'Moins de 30 minutes' },
            { icon: '💰', title: 'Devis gratuit', desc: 'Sans engagement, transparent' },
            { icon: '✅', title: 'Garantie satisfaction', desc: 'Ou remboursé' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl mb-3">{item.icon}</div>
              <div className="text-white font-bold text-base mb-1">{item.title}</div>
              <div className="text-blue-300 text-sm">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
