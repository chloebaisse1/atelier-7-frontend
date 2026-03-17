import { useEffect, useState } from "react"

export default function HeroSection() {
  const [textIndex, setTextIndex] = useState(0)
  const phrases = [
    "Une expérience gastronomique unique",
    "L'art de la table, réinventé",
    "Produits d'exception, passion brute",
  ]

  // Animation de texte : change de phrase toutes les 4 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prevIndex) => (prevIndex + 1) % phrases.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [phrases.length])

  return (
    <section className="relative h-[90vh] flex flex-col items-center justify-center text-center bg-slate-900 overflow-hidden">
      {/* IMAGE DE FOND AVEC OVERLAY SOMBRE */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
          alt="Intérieur élégant du restaurant"
          className="w-full h-full object-cover opacity-30 scale-105 animate-subtle-zoom"
        />
        <div className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-transparent to-slate-950/50"></div>
      </div>

      {/* CONTENU TEXTUEL (L'Atelier 7) */}
      <div className="relative z-10 px-4 flex flex-col items-center">
        <div className="w-px h-16 bg-amber-400 mb-8 animate-fade-in-down"></div>

        <h1 className="text-6xl md:text-8xl font-serif tracking-[0.2em] text-white uppercase font-light animate-fade-in">
          L'Atelier <span className="font-semibold text-amber-400">7</span>
        </h1>

        <p className="mt-6 text-[11px] md:text-xs uppercase tracking-[0.6em] text-slate-300 font-medium animate-fade-in-delay">
          Gastronomie & Terroir
        </p>

        {/* ANIMATION DE TEXTE (PHRASES TOURNAINTES) */}
        <div className="mt-16 h-8 flex items-center justify-center overflow-hidden">
          <p
            key={textIndex}
            className="text-sm md:text-base text-amber-100 font-light italic tracking-wide animate-text-slide-up"
          >
            "{phrases[textIndex]}"
          </p>
        </div>

        {/* BOUTON D'ACTION (Scroll vers réservation) */}
        <a
          href="#reservation"
          className="mt-20 px-8 py-4 bg-transparent border-2 border-amber-400 text-amber-400 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-amber-400 hover:text-slate-900 transition-all duration-500 animate-fade-in-long"
        >
          Réserver votre table
        </a>
      </div>
    </section>
  )
}
