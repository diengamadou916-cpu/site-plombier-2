const infos = [
  { icon: '📞', label: 'Téléphone', value: '06 12 34 56 78', href: 'tel:+33612345678' },
  { icon: '📧', label: 'Email', value: 'contact@proplombier.fr', href: 'mailto:contact@proplombier.fr' },
  { icon: '📍', label: 'Zone d\'intervention', value: 'Paris et Île-de-France', href: null },
  { icon: '🕐', label: 'Horaires', value: '24h/24 — 7j/7 pour urgences', href: null },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Gauche — infos */}
          <div>
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Contact</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-2 mb-6 leading-tight">
              Parlons de
              <span className="block text-orange-500">votre projet</span>
            </h2>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Devis gratuit sous 24h. N'hésitez pas à nous appeler directement pour les urgences.
              Nous intervenons dans tout Paris et sa banlieue.
            </p>

            <div className="space-y-4">
              {infos.map((item, index) => (
                <div key={index} className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-medium mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-bold text-blue-900 hover:text-orange-500 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-bold text-blue-900">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Image de confiance */}
            <div className="mt-8 rounded-2xl overflow-hidden h-48">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80"
                alt="Plombier professionnel"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.parentElement.style.display = 'none'
                }}
              />
            </div>
          </div>

          {/* Droite — formulaire */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="font-extrabold text-blue-900 text-2xl mb-2">Demander un devis gratuit</h3>
            <p className="text-gray-400 text-sm mb-6">Réponse garantie sous 2h — aucun engagement</p>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Prénom</label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nom</label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone *</label>
                <input
                  type="tel"
                  placeholder="06 12 34 56 78"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Type d'intervention</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition-all text-gray-600 bg-white">
                  <option value="">Sélectionner...</option>
                  <option>Fuite d'eau urgente</option>
                  <option>Débouchage WC / évier</option>
                  <option>Installation sanitaires</option>
                  <option>Rénovation salle de bain</option>
                  <option>Chauffe-eau</option>
                  <option>Autre problème</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Décrivez votre problème</label>
                <textarea
                  rows={4}
                  placeholder="Expliquez votre situation en quelques mots..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl font-extrabold text-base transition-all hover:scale-[1.02] shadow-sm"
              >
                Envoyer ma demande →
              </button>

              <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                <span>🔒 Données sécurisées</span>
                <span>•</span>
                <span>✓ Réponse sous 2h</span>
                <span>•</span>
                <span>💯 Devis gratuit</span>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-10 border-t border-gray-200">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center text-base">🔧</div>
            <span className="font-extrabold text-blue-900">ProPlombier</span>
          </div>
          <div className="text-sm text-gray-400">© 2024 ProPlombier — Artisan certifié RGE — Tous droits réservés</div>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-gray-600 transition-colors">CGV</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </section>
  )
}
