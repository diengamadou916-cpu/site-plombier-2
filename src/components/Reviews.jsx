const reviews = [
  {
    name: 'Marie D.',
    rating: 5,
    date: 'Il y a 2 semaines',
    text: "Intervention ultra rapide pour une fuite d'eau en urgence. Le plombier est arrivé en 20 minutes, très professionnel et propre. Je recommande à 200% !",
    avatar: 'M',
    color: 'bg-blue-500',
    verified: true,
  },
  {
    name: 'Thomas B.',
    rating: 5,
    date: 'Il y a 1 mois',
    text: "Rénovation complète de ma salle de bain impeccable. Délai respecté, prix honnête, résultat magnifique. Une vraie équipe de pros. Merci !",
    avatar: 'T',
    color: 'bg-green-500',
    verified: true,
  },
  {
    name: 'Sophie R.',
    rating: 5,
    date: 'Il y a 3 semaines',
    text: "WC bouché, résolu en 30 minutes chrono. Très efficace, propre et sympa. Le devis était gratuit et sans mauvaise surprise. Parfait !",
    avatar: 'S',
    color: 'bg-purple-500',
    verified: true,
  },
  {
    name: 'Pierre M.',
    rating: 5,
    date: 'Il y a 2 mois',
    text: "Installation de chauffe-eau thermodynamique parfaite. Explications claires, travail soigné. Je fais appel à eux depuis des années, toujours au top.",
    avatar: 'P',
    color: 'bg-orange-500',
    verified: true,
  },
  {
    name: 'Claire V.',
    rating: 5,
    date: 'Il y a 1 semaine',
    text: "Disponibles même le dimanche matin ! Fuite réparée rapidement. Prix raisonnable et travail impeccable. Ces pros savent ce qu'ils font.",
    avatar: 'C',
    color: 'bg-pink-500',
    verified: true,
  },
  {
    name: 'Julien F.',
    rating: 5,
    date: 'Il y a 3 mois',
    text: "Débouchage canalisations fait rapidement et proprement. Le plombier a même expliqué comment éviter le problème. Service vraiment top !",
    avatar: 'J',
    color: 'bg-teal-500',
    verified: true,
  },
]

export default function Reviews() {
  return (
    <section id="avis" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-3xl">⭐</span>
            ))}
          </div>
          <div className="text-blue-900 font-extrabold text-2xl mb-1">4.9 / 5</div>
          <div className="text-gray-400 text-sm mb-6">Basé sur +200 avis Google vérifiés</div>
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Témoignages</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-2 mb-4">
            Ce que disent nos clients
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Google
                </div>
              </div>

              {/* Texte */}
              <p className="text-gray-600 text-sm leading-relaxed mb-5">"{review.text}"</p>

              {/* Footer */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div className={`w-10 h-10 ${review.color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {review.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                    {review.name}
                    {review.verified && (
                      <span className="text-blue-500 text-xs">✓</span>
                    )}
                  </div>
                  <div className="text-gray-400 text-xs">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
