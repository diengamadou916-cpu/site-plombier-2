const works = [
  {
    title: 'Rénovation salle de bain complète',
    description: 'Transformation totale en 4 jours — carrelage, douche à l\'italienne, robinetterie design',
    before: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80',
    after: 'https://images.unsplash.com/photo-1629079447777-1e605162dc8d?w=500&q=80',
    tag: 'Rénovation',
    tagColor: 'bg-purple-500',
  },
  {
    title: 'Réparation fuite urgente',
    description: 'Fuite sous évier détectée et réparée en moins de 2h, sans dégâts supplémentaires',
    before: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80',
    after: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    tag: 'Urgence',
    tagColor: 'bg-red-500',
  },
  {
    title: 'Installation cuisine moderne',
    description: 'Pose robinetterie + évier encastré inox, raccordements complets en 3h',
    before: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80',
    after: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
    tag: 'Installation',
    tagColor: 'bg-blue-500',
  },
]

export default function BeforeAfter() {
  return (
    <section id="realisations" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Nos réalisations</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-2 mb-4">
            Avant / Après
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Chaque intervention est réalisée avec soin. Voyez le résultat par vous-même.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <div key={index} className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              {/* Images avant/après */}
              <div className="grid grid-cols-2 h-52 relative">
                <div className="relative overflow-hidden">
                  <img
                    src={work.before}
                    alt="Avant"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.parentElement.style.background = '#f3f4f6'
                      e.target.style.display = 'none'
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-gray-900/80 text-white text-xs font-bold px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    AVANT
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src={work.after}
                    alt="Après"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.parentElement.style.background = '#eff6ff'
                      e.target.style.display = 'none'
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
                    APRÈS ✓
                  </div>
                </div>
                {/* Séparateur central */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-white z-10" />
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 flex items-center z-20">
                  <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center text-sm font-bold text-gray-600">
                    ↔
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 bg-white">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-bold text-blue-900 text-base leading-tight">{work.title}</h3>
                  <span className={`${work.tagColor} text-white text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0`}>
                    {work.tag}
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{work.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105"
          >
            <span>🔧</span>
            Demander un devis pour mon projet
          </a>
        </div>
      </div>
    </section>
  )
}
