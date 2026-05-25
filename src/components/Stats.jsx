const stats = [
  { number: '500+', label: 'Interventions réussies', icon: '🔧', color: 'text-blue-900' },
  { number: '4.9/5', label: 'Note moyenne Google', icon: '⭐', color: 'text-orange-500' },
  { number: '10 ans', label: "D'expérience métier", icon: '🏆', color: 'text-blue-900' },
  { number: '< 30min', label: "Délai d'intervention", icon: '⚡', color: 'text-green-600' },
]

export default function Stats() {
  return (
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className={`text-4xl md:text-5xl font-extrabold ${stat.color} mb-1`}>{stat.number}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
