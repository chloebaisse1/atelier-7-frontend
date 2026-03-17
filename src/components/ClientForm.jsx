export default function ClientForm({ formData, setFormData, inputStyle }) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800">
        <span className="bg-slate-100 text-slate-600 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">
          1
        </span>
        Informations Client
      </h2>
      <div className="space-y-4">
        <input
          placeholder="Nom complet"
          className={inputStyle}
          value={formData.nom}
          onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
          required
        />
        <input
          placeholder="Email"
          type="email"
          className={inputStyle}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          placeholder="Téléphone"
          className={inputStyle}
          value={formData.telephone}
          onChange={(e) =>
            setFormData({ ...formData, telephone: e.target.value })
          }
          required
        />
      </div>
    </div>
  )
}
