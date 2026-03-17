import axios from "axios"
import { useEffect, useState } from "react"
import BookingFilters from "./components/BookingFilters"
import ClientForm from "./components/ClientForm"
import HeroSection from "./components/HeroSection"
import MenuPage from "./components/MenuPage"
import TablePicker from "./components/TablePicker"
import Testimonials from "./components/Testimonials"

function App() {
  const [showMenu, setShowMenu] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",
    date_resa: "",
    creneau_horaire: "",
    nb_personnes: 1,
    id_table: "",
  })
  const [availableTables, setAvailableTables] = useState([])
  const [message, setMessage] = useState({ type: "", text: "" })

  useEffect(() => {
    const controller = new AbortController()
    const fetchTables = async () => {
      if (!formData.date_resa || !formData.creneau_horaire) return
      try {
        const res = await axios.get(
          "https://127.0.0.1:8000/api/tables_libres",
          {
            params: {
              date: formData.date_resa,
              heure: formData.creneau_horaire,
              nb: formData.nb_personnes,
            },
            signal: controller.signal,
          },
        )
        setAvailableTables(res.data)
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error("Erreur API", err)
        }
      }
    }
    fetchTables()
    return () => controller.abort()
  }, [formData.date_resa, formData.creneau_horaire, formData.nb_personnes])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.id_table) {
      setMessage({ type: "error", text: "Veuillez sélectionner une table" })
      return
    }
    try {
      const response = await axios.post(
        "https://127.0.0.1:8000/api/reservation",
        formData,
      )
      setMessage({ type: "success", text: response.data.message })
      setFormData({
        nom: "",
        email: "",
        telephone: "",
        date_resa: "",
        creneau_horaire: "",
        nb_personnes: 1,
        id_table: "",
      })
      setAvailableTables([])
      setTimeout(() => setMessage({ type: "", text: "" }), 5000)
    } catch (error) {
      setMessage({
        type: "error",
        text: error.response?.data?.error || "Erreur lors de la réservation",
      })
    }
  }

  const labelStyle =
    "block text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold mb-2"
  const inputStyle =
    "w-full py-3 bg-transparent border-b border-slate-200 focus:border-slate-800 outline-none transition-all duration-500 font-light text-slate-800 placeholder:text-slate-300"

  if (showMenu) {
    return <MenuPage onBack={() => setShowMenu(false)} />
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans scroll-smooth">
      <HeroSection />

      <section className="py-24 px-4 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="w-px h-16 bg-slate-200 mb-8"></div>
          <h2 className="text-[10px] uppercase tracking-[0.5em] text-slate-400 mb-10">
            L'Esprit de l'Atelier
          </h2>
          <p className="text-2xl md:text-3xl font-serif text-slate-800 leading-relaxed italic font-light">
            "Une table où le temps s'arrête, pour laisser place à l'essentiel :
            le goût, le partage et l'émotion brute."
          </p>

          <button
            onClick={() => setShowMenu(true)}
            className="mt-12 px-10 py-4 border border-slate-900 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-slate-900 hover:text-white transition-all duration-700"
          >
            Découvrir la Carte
          </button>

          <p className="mt-12 text-sm text-slate-500 leading-relaxed max-w-2xl font-light tracking-wide">
            Situé au Port, notre établissement vous invite à découvrir une
            cuisine d'instinct. Nous travaillons en collaboration directe avec
            des producteurs passionnés pour vous offrir le meilleur de notre
            terroir réunionnais.
          </p>
        </div>
      </section>
      <Testimonials />

      <div id="reservation" className="max-w-6xl mx-auto px-4 pt-24 grow">
        <header className="flex flex-col items-center text-center mb-24">
          <div className="w-px h-16 bg-slate-300 mb-8"></div>
          <h1 className="text-5xl md:text-7xl font-serif tracking-[0.2em] text-slate-800 uppercase font-light">
            L'Atelier <span className="font-semibold text-slate-900">7</span>
          </h1>
          <p className="mt-6 text-[10px] uppercase tracking-[0.6em] text-slate-400 font-medium">
            Gastronomie & Terroir
          </p>
          <div className="flex items-center gap-4 mt-8 w-full max-w-xs">
            <div className="h-px bg-slate-200 flex-1"></div>
            <div className="w-1.5 h-1.5 rounded-full border border-slate-300"></div>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24"
        >
          <div className="lg:col-span-5 space-y-16">
            <section>
              <ClientForm
                formData={formData}
                setFormData={setFormData}
                inputStyle={inputStyle}
                labelStyle={labelStyle}
              />
            </section>
            <section>
              <BookingFilters
                formData={formData}
                setFormData={setFormData}
                labelStyle={labelStyle}
                inputStyle={inputStyle}
              />
            </section>
            <section className="pt-10 border-t border-slate-100">
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-900 mb-4">
                Note importante
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed italic">
                "Pour toute réservation supérieure à 10 personnes, merci de nous
                contacter directement par téléphone afin d'établir un menu
                personnalisé."
              </p>
            </section>
          </div>
          <div className="lg:col-span-7">
            <TablePicker
              availableTables={availableTables}
              formData={formData}
              setFormData={setFormData}
            />
          </div>
        </form>
      </div>

      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left mb-16">
            <div className="space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-900">
                Adresse
              </h4>
              <address className="not-italic text-sm text-slate-500 leading-relaxed">
                7, Avenue des Saveurs
                <br />
                97407 Le Port, Réunion
              </address>
              <p className="text-sm text-slate-500 font-medium">
                +262 608239867
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-900">
                Horaires
              </h4>
              <p className="text-sm text-slate-500">
                Lundi — Dimanche : 12h00 – 21h00
              </p>
            </div>
            <div className="space-y-4 md:text-right">
              <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-slate-900">
                Contact
              </h4>
              <p className="text-sm text-slate-500">contact@atelier7.fr</p>
              <div className="flex justify-center md:justify-end gap-6 pt-4">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200"></span>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center border-t border-slate-50 pt-8 text-[9px] uppercase tracking-[0.3em] text-slate-400">
            <p>© 2026 L'Atelier 7 — Tous droits réservés</p>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-900 transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="hover:text-slate-900 transition-colors">
                Mentions Légales
              </a>
            </div>
          </div>
        </div>
      </footer>

      {message.text && (
        <div className="fixed bottom-10 left-10 z-50 animate-in fade-in slide-in-from-left-10 duration-700">
          <div
            className={`px-8 py-5 shadow-2xl border-l-4 ${message.type === "success" ? "bg-slate-900 text-white border-slate-500" : "bg-white text-red-600 border-red-500 shadow-red-100"}`}
          >
            <p className="text-[10px] uppercase tracking-[0.3em] font-black">
              {message.text}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
