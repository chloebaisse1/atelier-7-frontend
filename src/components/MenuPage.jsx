import { useState } from "react"

export default function MenuPage({ onBack }) {
  const [activeCategory, setActiveCategory] = useState("entrees")

  const menuData = {
    entrees: [
      {
        name: "Cœur de Palmiste en Finesse",
        desc: "Émincé minute, citron vert galet et huile d'olive vierge",
        price: "22",
      },
      {
        name: "Foie Gras au Sel de Saint-Leu",
        desc: "Mariné au vieux rhum, chutney de mangue pimentée",
        price: "26",
      },
      {
        name: "Tartare de Thon Rouge",
        desc: "Gingembre frais, coriandre et perles de wasabi",
        price: "24",
      },
      {
        name: "Carpaccio de Saint-Jacques",
        desc: "Zestes de combava et fleur de sel de l'Océan Indien",
        price: "28",
      },
      {
        name: "Velouté de Potiron & Truffe",
        desc: "Émulsion au lait de coco et noisettes torréfiées",
        price: "21",
      },
      {
        name: "Croustillant de Gambas",
        desc: "Basilic thaï et sauce aigre-douce maison",
        price: "23",
      },
      {
        name: "Escargots en Persillade",
        desc: "Beurre noisette et ail des ours en fine coque",
        price: "22",
      },
      {
        name: "Burrata Crémeuse",
        desc: "Tomates anciennes, pesto de pistache et basilic",
        price: "19",
      },
    ],
    plats: [
      {
        name: "Légine de nos Côtes",
        desc: "Rôtie sur peau, écrasé de patate douce à la vanille Bleue",
        price: "42",
      },
      {
        name: "Magret de Canard au Miel",
        desc: "Miel de forêt, petits légumes glacés et jus corsé",
        price: "36",
      },
      {
        name: "Filet de Bœuf Simmental",
        desc: "Fumé au bois de litchi, gratin dauphinois à la truffe",
        price: "48",
      },
      {
        name: "Risotto aux Cèpes & Gambas",
        desc: "Riz Carnaroli, parmesan 24 mois et queues de gambas poêlées",
        price: "38",
      },
      {
        name: "Carré d'Agneau en Croûte",
        desc: "Herbes de Provence, ail confit et polenta crémeuse",
        price: "40",
      },
      {
        name: "Souris d'Agneau Confite",
        desc: "7 heures de cuisson, jus au romarin et purée de panais",
        price: "35",
      },
      {
        name: "Pavé de Saumon Label Rouge",
        desc: "Sauce oseille, quinoa gourmand et asperges vertes",
        price: "34",
      },
      {
        name: "Ravioles de Langouste",
        desc: "Bisque onctueuse et petits pois à la française",
        price: "45",
      },
    ],
    desserts: [
      {
        name: "Sphère de Chocolat Noir",
        desc: "Cœur fondant caramel, éclat de fève tonka",
        price: "16",
      },
      {
        name: "Ananas Victoria Rôti",
        desc: "Infusion à la citronnelle et sorbet coco maison",
        price: "14",
      },
      {
        name: "Mille-feuille Vanille",
        desc: "Vanille givrée de l'Est, crème légère et feuilletage inversé",
        price: "15",
      },
      {
        name: "Pavlova aux Fruits Rouges",
        desc: "Meringue craquante, chantilly mascarpone et coulis frais",
        price: "14",
      },
      {
        name: "Soufflé au Grand Marnier",
        desc: "Cœur chaud et zests d'orange amère",
        price: "17",
      },
      {
        name: "Tartelette Citron Meringuée",
        desc: "Citron jaune et vert, meringue italienne flambée",
        price: "13",
      },
      {
        name: "Profiteroles Artisanales",
        desc: "Glace vanille, sauce chocolat chaud 70%",
        price: "15",
      },
      {
        name: "Café Gourmand de l'Atelier",
        desc: "Sélection de 4 miniatures de notre pâtissier",
        price: "18",
      },
    ],
    boissons: [
      {
        name: "Cocktail Signature 'L'Éveil'",
        desc: "Rhum blanc, passion, sirop de poivre sauvage",
        price: "16",
      },
      {
        name: "Champagne de Propriétaire",
        desc: "Coupe de 12cl - Blanc de Blancs",
        price: "18",
      },
      {
        name: "Gin Tonic Premium",
        desc: "Gin artisanal, baie de genièvre et tonic botanical",
        price: "15",
      },
      {
        name: "Nectar de Fruits Frais",
        desc: "Pressé minute selon arrivage des vergers",
        price: "9",
      },
      {
        name: "Thé Glacé Maison",
        desc: "Infusion de thé noir à la pêche et menthe fraîche",
        price: "8",
      },
      {
        name: "Eau Minérale Gazeuse",
        desc: "Sélection locale ou internationale (75cl)",
        price: "7",
      },
      {
        name: "Limonade à la Lavande",
        desc: "Sirop maison et fines bulles",
        price: "8",
      },
      {
        name: "Dégustation de Rhums",
        desc: "Plateau de 3 rhums vieux sélectionnés (2cl chacun)",
        price: "22",
      },
    ],
  }

  const categories = [
    { id: "entrees", label: "Entrées" },
    { id: "plats", label: "Plats" },
    { id: "desserts", label: "Desserts" },
    { id: "boissons", label: "Boissons" },
  ]

  return (
    <div className="min-h-screen bg-[#FAF9F6] px-4 py-20 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-12 text-[10px] uppercase tracking-[0.4em] text-slate-400 hover:text-slate-900 transition-colors flex items-center gap-4 group"
        >
          <span className="text-lg group-hover:-translate-x-2 transition-transform">
            ←
          </span>{" "}
          Retour à l'accueil
        </button>

        <header className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-serif tracking-[0.2em] uppercase mb-6 text-slate-900">
            La Carte
          </h1>
          <div className="w-12 h-px bg-slate-300 mx-auto"></div>
        </header>

        <nav className="flex flex-wrap justify-center gap-6 md:gap-12 mb-24 border-b border-slate-100 pb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-500 pb-2 ${
                activeCategory === cat.id
                  ? "text-slate-900 font-bold border-b-2 border-slate-900"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </nav>

        <div className="space-y-12 animate-fade-in min-h-[500px]">
          {menuData[activeCategory].map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-baseline group"
            >
              <div className="flex-1 pr-8">
                <h3 className="text-md font-serif text-slate-800 mb-1 group-hover:text-slate-500 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-400 font-light italic leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="text-xs font-light tracking-widest text-slate-900">
                {item.price}€
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 pt-20 border-t border-slate-100 text-center space-y-8">
          <p className="text-sm text-slate-400 font-light italic tracking-wide">
            Cette sélection vous a séduit ?
          </p>
          <button
            onClick={onBack}
            className="px-16 py-6 bg-slate-900 text-white text-[10px] uppercase tracking-[0.5em] font-bold hover:bg-white hover:text-slate-900 border border-slate-900 transition-all duration-700 shadow-xl"
          >
            Réserver ma table
          </button>
        </div>

        <footer className="mt-32 text-center text-[9px] uppercase tracking-[0.4em] text-slate-300 italic pt-10 border-t border-slate-50">
          L'Atelier 7 — Prix nets, service compris.
        </footer>
      </div>
    </div>
  )
}
