"use client";

import { useState } from "react";

interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
  categoria: string;
  prioridad: string;
}

interface Props {
  tarea: Tarea;
  onGuardar: (tareaActualzada: Tarea) => void;
  onCancelar: () => void;
}

export default function FormularioEdicion({
  tarea,
  onGuardar,
  onCancelar,
}: Props) {
  const [texto, setTexto] = useState(tarea.texto);
  const [categoria, setCategoria] = useState(tarea.categoria);
  const [prioridad, setPrioridad] = useState(tarea.prioridad);

  function handleGuardar() {
    onGuardar({
      ...tarea,
      texto,
      categoria,
      prioridad,
    });
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Editar Tarea</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tarea
            </label>
            <input
              type="text"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Descripción de la tarea"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Sin categoría</option>
              <option value="Personal">Personal</option>
              <option value="Trabajo">Trabajo</option>
              <option value="Estudio">Estudio</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Prioridad
            </label>
            <select
              value={prioridad}
              onChange={(e) => setPrioridad(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Sin prioridad</option>
              <option value="Baja">Baja</option>
              <option value="Media">Media</option>
              <option value="Alta">Alta</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={onCancelar}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all"
            >
              Cancelar
            </button>
            <button
              onClick={handleGuardar}
              className="flex-1 px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
