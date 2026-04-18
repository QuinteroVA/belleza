import { useState } from "react";
import { productosData, Producto } from "../data/productos";
import { useAuth } from "../context/AuthContext";
import { Page } from "../App";

interface Props { navigate: (p: Page) => void; }

type Tab = "rostro" | "acrilico" | "cabello";

const TAB_LABELS: Record<Tab, string> = {
  rostro: "Cuidado Facial",
  acrilico: "Esmalte de Uñas",
  cabello: "Cuidado Capilar",
};

const emptyForm = (): Omit<Producto, "id"> => ({
  nombre: "",
  marca: "",
  precio: 0,
  cantidad: 0,
  descripcion: "",
  image: "",
  categoria: "rostro",
});

export default function Admin({ navigate }: Props) {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState<Tab>("rostro");
  const [productos, setProductos] = useState<Producto[]>(productosData);
  const [editando, setEditando] = useState<Producto | null>(null);
  const [creando, setCreando] = useState(false);
  const [form, setForm] = useState(emptyForm());

  if (!isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <p className="text-neutral-500 text-xl mb-4">Acceso restringido.</p>
        <button onClick={() => navigate("login")} className="text-rose-400 hover:underline">
          Ir al login
        </button>
      </div>
    );
  }

  const filtrados = productos.filter((p) => p.categoria === tab);

  const iniciarEdicion = (p: Producto) => {
    setEditando(p);
    setForm({ nombre: p.nombre, marca: p.marca, precio: p.precio, cantidad: p.cantidad, descripcion: p.descripcion, image: p.image, categoria: p.categoria });
    setCreando(false);
  };

  const iniciarCreacion = () => {
    setForm({ ...emptyForm(), categoria: tab });
    setCreando(true);
    setEditando(null);
  };

  const cancelar = () => { setEditando(null); setCreando(false); };

  const guardar = () => {
    if (editando) {
      setProductos((prev) => prev.map((p) => p.id === editando.id ? { ...form, id: editando.id } : p));
    } else {
      const nuevoId = Math.max(...productos.map((p) => p.id)) + 1;
      setProductos((prev) => [...prev, { ...form, id: nuevoId }]);
    }
    cancelar();
  };

  const eliminar = (id: number) => {
    if (confirm("¿Eliminar este producto?")) {
      setProductos((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const fieldClass = "w-full bg-neutral-800 border border-neutral-700 focus:border-rose-500 rounded-xl px-4 py-2.5 text-white text-sm outline-none transition-colors placeholder-neutral-600";
  const labelClass = "block text-xs text-neutral-500 mb-1.5 uppercase tracking-wide";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-rose-400">Panel</span>
          <h1 className="text-3xl font-bold text-white mt-1">Administración</h1>
        </div>
        <button
          onClick={iniciarCreacion}
          className="bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2"
        >
          + Nuevo producto
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-neutral-800 pb-0">
        {(Object.keys(TAB_LABELS) as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-sm font-medium rounded-t-xl border-b-2 transition-all -mb-px ${
              tab === t
                ? "border-rose-500 text-rose-400 bg-rose-500/5"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      {/* Form Modal */}
      {(editando || creando) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-white font-bold text-xl mb-6">
              {editando ? "Editar producto" : "Nuevo producto"}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className={labelClass}>Nombre</label>
                <input className={fieldClass} value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre del producto" />
              </div>
              <div>
                <label className={labelClass}>Marca</label>
                <input className={fieldClass} value={form.marca} onChange={(e) => setForm({ ...form, marca: e.target.value })} placeholder="Marca" />
              </div>
              <div>
                <label className={labelClass}>Precio ($)</label>
                <input type="number" step="0.01" className={fieldClass} value={form.precio} onChange={(e) => setForm({ ...form, precio: parseFloat(e.target.value) || 0 })} />
              </div>
              <div>
                <label className={labelClass}>Cantidad</label>
                <input type="number" className={fieldClass} value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: parseInt(e.target.value) || 0 })} />
              </div>
              <div>
                <label className={labelClass}>Categoría</label>
                <select className={fieldClass} value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value as Producto["categoria"] })}>
                  <option value="rostro">Rostro</option>
                  <option value="acrilico">Acrílico</option>
                  <option value="cabello">Cabello</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className={labelClass}>URL de imagen</label>
                <input className={fieldClass} value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="col-span-2">
                <label className={labelClass}>Descripción</label>
                <textarea rows={3} className={fieldClass} value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción del producto" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={guardar} className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-xl transition-colors">
                Guardar
              </button>
              <button onClick={cancelar} className="flex-1 border border-neutral-700 text-neutral-400 hover:text-white py-3 rounded-xl transition-colors">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-800">
              <th className="text-left px-6 py-4 text-neutral-500 font-medium">ID</th>
              <th className="text-left px-6 py-4 text-neutral-500 font-medium">Producto</th>
              <th className="text-left px-6 py-4 text-neutral-500 font-medium">Precio</th>
              <th className="text-left px-6 py-4 text-neutral-500 font-medium">Cantidad</th>
              <th className="text-left px-6 py-4 text-neutral-500 font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-12 text-neutral-600">
                  No hay productos en esta categoría.
                </td>
              </tr>
            )}
            {filtrados.map((p, i) => (
              <tr
                key={p.id}
                className={`border-b border-neutral-800/50 hover:bg-neutral-800/40 transition-colors ${i === filtrados.length - 1 ? "border-b-0" : ""}`}
              >
                <td className="px-6 py-4 text-neutral-600 font-mono">#{p.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt={p.nombre} className="w-10 h-10 rounded-lg object-cover border border-neutral-800" />
                    <div>
                      <p className="text-white font-medium">{p.nombre}</p>
                      <p className="text-neutral-500 text-xs">{p.marca}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-rose-400 font-semibold">${p.precio.toFixed(2)}</td>
                <td className="px-6 py-4 text-neutral-300">{p.cantidad}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => iniciarEdicion(p)}
                      className="px-4 py-1.5 border border-neutral-700 hover:border-rose-500/50 text-neutral-300 hover:text-rose-400 text-xs font-medium rounded-lg transition-all"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminar(p.id)}
                      className="px-4 py-1.5 border border-neutral-700 hover:border-red-500/50 text-neutral-500 hover:text-red-400 text-xs font-medium rounded-lg transition-all"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
