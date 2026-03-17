export default function Testimonials() {
  const reviews = [
    {
      name: "Marc-Antoine D.",
      date: "Mars 2026",
      text: "Une claque gastronomique. La légine à la vanille bleue est un chef-d'œuvre. L'accueil est à la hauteur de l'assiette.",
    },
    {
      name: "Sophie L.",
      date: "Février 2026",
      text: "Un cadre intime et raffiné au Port. On sent la passion du chef dans chaque détail. La carte des vins est exceptionnelle.",
    },
    {
      name: "Jean-Philippe R.",
      date: "Mars 2026",
      text: "Une expérience sensorielle du début à la fin. Le meilleur restaurant de l'île, sans aucun doute. Mention spéciale pour les desserts.",
    },
  ]

  return (
    <section className="py-32 bg-white border-y border-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-[10px] uppercase tracking-[0.6em] text-slate-400 mb-4 font-medium">
            Expériences
          </span>
          <h2 className="text-3xl font-serif italic text-slate-800 tracking-wide">
            Paroles de nos convives
          </h2>
          <div className="w-12 h-px bg-slate-200 mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center group cursor-default"
            >
              <div className="flex gap-1.5 mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700">
                {[...Array(5)].map((_, starIndex) => (
                  <span key={starIndex} className="text-[8px] text-amber-600">
                    ★
                  </span>
                ))}
              </div>

              <blockquote className="text-base md:text-lg font-serif italic text-slate-600 leading-relaxed mb-10 group-hover:text-slate-900 transition-colors duration-500">
                "{review.text}"
              </blockquote>

              <div className="mt-auto">
                <span className="block text-[10px] uppercase tracking-[0.4em] font-black text-slate-900 mb-2">
                  {review.name}
                </span>
                <span className="block text-[9px] uppercase tracking-[0.2em] text-slate-400 font-medium">
                  {review.date}
                </span>
              </div>

              <div className="w-0 group-hover:w-8 h-px bg-slate-900 mt-6 transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
