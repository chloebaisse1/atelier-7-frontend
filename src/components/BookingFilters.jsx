export default function BookingFilters({
  formData,
  setFormData,
  labelStyle,
  inputStyle,
}) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800">
        <span className="bg-slate-100 text-e-600 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">
          2
        </span>
        Détails de la réservation
      </h2>
      <div className="space-y-4">
        <div>
          <label className={labelStyle}>Combien de personnes ?</label>
          <input
            type="number"
            min="1"
            className={inputStyle}
            value={formData.nb_personnes}
            onChange={(e) =>
              setFormData({
                ...formData,
                nb_personnes: parseInt(e.target.value) || 1,
              })
            }
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelStyle}>Date</label>
            <input
              type="date"
              className={inputStyle}
              value={formData.date_resa}
              onChange={(e) =>
                setFormData({ ...formData, date_resa: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className={labelStyle}>Heure</label>
            <select
              className={inputStyle}
              value={formData.creneau_horaire}
              onChange={(e) =>
                setFormData({ ...formData, creneau_horaire: e.target.value })
              }
              required
            >
              <option value="">-- Heure --</option>
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="19:00">19:00</option>
              <option value="20:00">20:00</option>
              <option value="21:00">21:00</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
