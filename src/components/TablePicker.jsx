export default function TablePicker({
  availableTables,
  formData,
  setFormData,
}) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full">
      <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-800">
        <span className="bg-slate-100 text-slate-600 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">
          3
        </span>
        Sélectionnez votre table
      </h2>

      {availableTables.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {availableTables.map((table) => (
            <button
              key={table.id}
              type="button"
              onClick={() => setFormData({ ...formData, id_table: table.id })}
              className={`relative p-6 rounded-2xl border-2 transition-all duration-200 transform hover:scale-105
                ${
                  formData.id_table === table.id
                    ? "border-slate-600 bg-slate-50 ring-4 ring-slate-100 shadow-md"
                    : "border-gray-100 bg-gray-50 hover:border-slate-200 hover:bg-white"
                }`}
            >
              <span
                className={`block text-3xl font-black ${formData.id_table === table.id ? "text-slate-600" : "text-gray-700"}`}
              >
                {table.numero || table.numero_table}
              </span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
                {table.capacite} places
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-64 border-4 border-dashed border-gray-100 rounded-3xl bg-slate-50/50">
          <p className="text-gray-400 italic text-center px-10">
            {formData.date_resa && formData.creneau_horaire
              ? "Aucune table ne correspond à vos critères pour ce créneau."
              : "Saisissez la date, l'heure et le nombre de convives pour voir le plan de salle."}
          </p>
        </div>
      )}

      {formData.id_table && (
        <button
          type="submit"
          className="w-full mt-10 bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-600 transition-all shadow-xl hover:shadow-slate-200"
        >
          Confirmer la réservation pour la Table{" "}
          {availableTables.find((t) => t.id === formData.id_table)?.numero}
        </button>
      )}
    </div>
  )
}
