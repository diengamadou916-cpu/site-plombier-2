const steps = [
  {
    number: '1',
    icon: '📞',
    title: 'Vous appelez',
    desc: 'Appelez-nous ou remplissez le formulaire. Réponse garantie en moins de 2 minutes, même la nuit.',
  },
  {
    number: '2',
    icon: '🚗',
    title: 'On se déplace',
    desc: "Notre plombier arrive chez vous en moins de 30 minutes avec tout le matériel nécessaire.",
  },
  {
    number: '3',
    icon: '🔧',
    title: 'On répare',
    desc: "Diagnostic précis, intervention efficace. Le problème est résolu le jour même dans 95% des cas.",
  },
  {
    number: '4',
    icon: '✅',
    title: 'Garantie incluse',
    desc: "Toutes nos interventions sont garanties. Vous ne payez que si vous êtes 100% satisfait.",
  },
]

export default function Process() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Comment ça marche</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mt-2 mb-4">
            Simple et rapide
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            De l'appel à la réparation, on simplifie tout. Aucune complication, que du résultat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Ligne de connexion (desktop uniquement) */}
          <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-blue-100 z-0" />

          {steps.map((step, index) => (
            <div key={index} className="relative text-center group z-10">
              {/* Icône principale */}
              <div className="w-24 h-24 bg-blue-50 group-hover:bg-blue-900 rounded-2xl flex flex-col items-center justify-center mx-auto mb-6 transition-all duration-300 relative shadow-sm group-hover:shadow-lg group-hover:shadow-blue-900/20">
                <span className="text-3xl">{step.icon}</span>
                {/* Numéro badge */}
                <span className="absolute -top-3 -right-3 bg-orange-500 text-white text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center shadow-md">
                  {step.number}
                </span>
              </div>
              <h3 className="font-extrabold text-blue-900 text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA centré */}
        <div className="text-center mt-16">
          <a
            href="tel:+33612345678"
            className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-extrabold text-lg transition-all hover:scale-105 shadow-lg shadow-orange-200"
          >
            <span>📞</span>
            Commencer maintenant — 06 12 34 56 78
          </a>
        </div>
      </div>
    </section>
  )
}
