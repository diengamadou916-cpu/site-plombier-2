const services = [
  {
    icon: '🚨',
    title: 'Dépannage urgence',
    desc: "Fuite d'eau, canalisation cassée ? Intervention immédiate 24h/24, 7j/7 pour stopper les dégâts avant qu'ils s'aggravent.",
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80',
    badge: 'Urgence 24h/24',
    badgeColor: 'bg-red-500',
  },
  {
    icon: '🔩',
    title: 'Débouchage',
    desc: "WC, lavabo, évier, douche bouchés. Nous intervenons avec du matériel professionnel pour un résultat garanti.",
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    badge: 'Populaire',
    badgeColor: 'bg-blue-500',
  },
  {
    icon: '🛠️',
    title: 'Installation',
    desc: "Pose de robinetterie, baignoire, douche, sanitaires neufs. Travail soigné avec garantie sur la main d'œuvre.",
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=500&q=80',
    badge: null,
    badgeColor: null,
  },
  {
    icon: '🚿',
    title: 'Salle de bain',
    desc: "Rénovation complète ou partielle de salle de bain. On transforme votre espace en un endroit premium et moderne.",
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80',
    badge: null,
    badgeColor: null,
  },
  {
    icon: '🌡️',
    title: 'Chauffe-eau',
    desc: "Installation, remplacement et entretien de chauffe-eau électrique, thermodynamique ou solaire. Économisez sur votre facture.",
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&q=80',
    badge: 'RGE certifié',
    badgeColor: 'bg-green-500',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Ce qu'on fait</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-2 mb-4">
            Nos services premium
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Du dépannage urgent à la rénovation complète, nous intervenons avec rapidité et professionnalisme.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 group cursor-pointer border border-gray-100"
            >
              <div className="relative h-52 overflow-hidden bg-blue-50">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentElement.innerHTML += `<div class="absolute inset-0 flex items-center justify-center"><span class="text-6xl">${service.icon}</span></div>`
                  }}
                />
                {service.badge && (
                  <span className={`absolute top-4 left-4 ${service.badgeColor} text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm`}>
                    {service.badge}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-blue-900 text-lg">{service.title}</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.desc}</p>
                <a
                  href="tel:+33612345678"
                  className="inline-flex items-center gap-2 text-orange-500 font-bold text-sm hover:text-orange-600 transition-colors group/link"
                >
                  Appeler pour un devis
                  <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
