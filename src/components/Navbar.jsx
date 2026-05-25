export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-900 rounded-xl flex items-center justify-center">
              <span className="text-white text-lg">🔧</span>
            </div>
            <div>
              <span className="font-extrabold text-blue-900 text-lg leading-none">ProPlombier</span>
              <div className="text-orange-500 text-xs font-medium">Disponible 24h/24</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-blue-900 transition-colors text-sm font-medium">Services</a>
            <a href="#realisations" className="text-gray-600 hover:text-blue-900 transition-colors text-sm font-medium">Réalisations</a>
            <a href="#avis" className="text-gray-600 hover:text-blue-900 transition-colors text-sm font-medium">Avis clients</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-900 transition-colors text-sm font-medium">Contact</a>
          </div>

          <a
            href="tel:+33612345678"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-105 flex items-center gap-2 shadow-sm shadow-orange-200"
          >
            <span>📞</span>
            <span className="hidden sm:inline">06 12 34 56 78</span>
            <span className="sm:hidden">Appeler</span>
          </a>
        </div>
      </div>
    </nav>
  )
}
