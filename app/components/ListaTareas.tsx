"use client";

import { useState, useEffect } from "react";
import FormularioEdicion from "./FormularioEdicion";
import FondoAnimado from "./FondoAnimado";

export default function ListaTareas() {
  const [inputTarea, setInputTarea] = useState("");
  const [tareas, setTareas] = useState<
    {
      id: number;
      texto: string;
      completada: boolean;
      categoria: string;
      prioridad: string;
    }[]
  >([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoria, setCategoria] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [filtroPrioridad, setFiltroPrioridad] = useState("");
  const [filtroCompletada, setFiltroCompletada] = useState("");
  const [prioridad, setPrioridad] = useState("");
  const [ordernamiento, setOrdernamiento] = useState("");
  // menus
  const [menuAbierto, setMenuAbierto] = useState<number | null>(null);
  const [tareaEditando, setTareaEditando] = useState<number | null>(null);
  // funcion para filtrar por completadas para que el codigo sea mas limpio 5 / 5

  const filtrarPorCompletada = (tarea: (typeof tareas)[0]) => {
    return filtroCompletada === ""
      ? true
      : filtroCompletada === "Completadas"
        ? tarea.completada
        : !tarea.completada;
  };

  const prioridadOrden = {
    Alta: 3,
    Media: 2,
    Baja: 1,
  };

  // 4 / 5
  function obtenerValorPrioridad(prioridad: string): number {
    return prioridadOrden[prioridad as keyof typeof prioridadOrden] || 0;
  }

  // Cargar tareas al inicio
  useEffect(() => {
    fetch("/api/tareas")
      .then((res) => res.json())
      .then((data) => setTareas(data));
  }, []);

  // Crear tarea
  async function handleAddTarea() {
    if (!inputTarea.trim()) return;

    try {
      const res = await fetch("/api/tareas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          texto: inputTarea,
          categoria: categoria,
          prioridad: prioridad,
        }),
      });
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Error del servidor:", errorText);
        alert("Error al agregar tarea, revisa la consola");
        return;
      }

      const nueva = await res.json();
      setTareas((prev) => [...prev, nueva]);
      setInputTarea("");
      setCategoria("");
      setPrioridad("");
    } catch (error) {
      console.error("Error al agregar la tarea", error);
      alert("Error al agregar la tarea");
    }
  }

  // Marcar como completada
  async function toggleCompletada(id: number, completada: boolean) {
    await fetch("/api/tareas", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completada: !completada }),
    });

    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !completada } : t)),
    );
  }

  // Eliminar tarea
  async function deleteTarea(id: number) {
    await fetch("/api/tareas", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setTareas((prev) => prev.filter((t) => t.id !== id));
  }

  async function editarTarea(id: number) {
    setTareaEditando(id);
    setMenuAbierto(null);
  }

  // 5 / 5
  async function handleGuardarTareaEditada(
    tareaActualzada: (typeof tareas)[0],
  ) {
    await fetch("/api/tareas", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tareaActualzada),
    });

    setTareas((prev) =>
      prev.map((t) => (t.id === tareaActualzada.id ? tareaActualzada : t)),
    );

    setTareaEditando(null);
  }

  function toggleMenu(tareaID: number) {
    setMenuAbierto(menuAbierto === tareaID ? null : tareaID);
  }
  //front 12 / 12

  return (
    <>
      <FondoAnimado />
      <div className="min-h-screen py-8 px-4 relative">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Lista de tareas
            </h1>
            <p className="text-gray-600">
              Vamos a organizar tu dia de la mejor manera!
            </p>
          </div>
        </div>

        {/* Sección de lista de tareas */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6">
          <FondoAnimado />
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Mis Tareas</h2>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {tareas.length} {tareas.length === 1 ? "tarea" : "tareas"}
            </span>
          </div>

          {/* Sección de búsqueda y filtros */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
            <input
              placeholder=" Buscar tareas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border-0 bg-gray-50 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition-all placeholder:text-gray-400"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <select
                value={filtroCompletada}
                onChange={(e) => setFiltroCompletada(e.target.value)}
                className="border-0 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer transition-all"
              >
                <option value="">Todas</option>
                <option value="Completadas">Completadas</option>
                <option value="Pendientes">Pendientes</option>
              </select>

              <select
                value={filtroPrioridad}
                onChange={(e) => setFiltroPrioridad(e.target.value)}
                className="border-0 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer transition-all"
              >
                <option value="">Filtrar prioridad</option>
                <option value="Baja">Baja</option>
                <option value="Media">Media</option>
                <option value="Alta">Alta</option>
              </select>

              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="border-0 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer transition-all"
              >
                <option value="">Filtrar categoría</option>
                <option value="Personal">Personal</option>
                <option value="Trabajo">Trabajo</option>
                <option value="Estudio">Estudio</option>
              </select>

              <select
                value={ordernamiento}
                onChange={(e) => setOrdernamiento(e.target.value)}
                className="border-0 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer transition-all"
              >
                <option value="">Ordenar</option>
                <option value="ascendente">Prioridad ↑</option>
                <option value="descendente">Prioridad ↓</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {tareas.length === 0 ? (
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <p className="text-gray-400 text-lg">
                  No hay tareas pendientes. Agrega una para comenzar
                </p>
              </div>
            ) : tareas.filter((t) =>
                t.texto.toLowerCase().includes(searchTerm.toLowerCase()),
              ).length == 0 ? (
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <p className="text-gray-400 text-lg">
                  No se encontraron resultados
                </p>
              </div>
            ) : (
              tareas
                .filter(
                  (t) =>
                    t.texto.toLowerCase().includes(searchTerm.toLowerCase()) &&
                    t.categoria
                      .toLowerCase()
                      .includes(filtroCategoria.toLowerCase()) &&
                    t.prioridad
                      .toLowerCase()
                      .includes(filtroPrioridad.toLowerCase()) &&
                    filtrarPorCompletada(t),
                )
                .slice()
                .sort((a, b) => {
                  const valorA = obtenerValorPrioridad(a.prioridad);
                  const valorB = obtenerValorPrioridad(b.prioridad);
                  if (ordernamiento === "ascendente") {
                    return valorA - valorB;
                  } else if (ordernamiento === "descendente") {
                    return valorB - valorA;
                  } else {
                    return 0;
                  }
                })
                .map((tarea) => (
                  <div
                    key={tarea.id}
                    className={`bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-all ${
                      tarea.completada ? "opacity-60" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <input
                        type="checkbox"
                        checked={tarea.completada}
                        onChange={() =>
                          toggleCompletada(tarea.id, tarea.completada)
                        }
                        className="w-5 h-5 cursor-pointer accent-blue-500 mt-1 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-lg break-words mb-2 ${
                            tarea.completada
                              ? "line-through text-gray-400"
                              : "text-gray-800"
                          }`}
                        >
                          {tarea.texto}
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span
                            className={`font-light ${
                              tarea.completada
                                ? "line-through text-gray-400"
                                : tarea.prioridad === "Alta"
                                  ? "text-red-500"
                                  : tarea.prioridad === "Media"
                                    ? "text-yellow-500"
                                    : "text-green-500"
                            }`}
                          >
                            Prioridad: {tarea.prioridad}
                          </span>
                          <span
                            className={`font-light ${
                              tarea.completada
                                ? "line-through text-gray-400"
                                : "text-gray-400"
                            }`}
                          >
                            {tarea.categoria}
                          </span>
                        </div>
                      </div>
                      <div className="relative flex-shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleMenu(tarea.id);
                          }}
                          className="text-gray-600 hover:text-gray-800 text-2xl font-bold px-2"
                        >
                          •••
                        </button>
                        {menuAbierto === tarea.id && (
                          <div className="flex flex-col absolute right-0 top-10 bg-white shadow-xl rounded-lg border border-gray-200 min-w-[120px] z-10 gap-2 p-2">
                            <button
                              onClick={() => editarTarea(tarea.id)}
                              className="px-4 py-2 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 active:scale-95 transition-all"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => deleteTarea(tarea.id)}
                              className="px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 active:scale-95 transition-all"
                            >
                              Eliminar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {tareaEditando && (
          <FormularioEdicion
            tarea={tareas.find((t) => t.id === tareaEditando)!}
            onGuardar={handleGuardarTareaEditada}
            onCancelar={() => setTareaEditando(null)}
          />
        )}

        {tareas.length > 0 && (
          <div className="mt-6 bg-white rounded-xl shadow-md p-4">
            <div className="flex justify-around text-center">
              <div>
                <p className="text-2xl font-bold text-blue-500">
                  {tareas.length}
                </p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">
                  {tareas.filter((t) => t.completada).length}
                </p>
                <p className="text-sm text-gray-600">Completadas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-500">
                  {tareas.filter((t) => !t.completada).length}
                </p>
                <p className="text-sm text-gray-600">Pendientes</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
