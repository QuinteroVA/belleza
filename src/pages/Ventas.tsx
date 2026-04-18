import { getProductoById } from "../data/productos";
import { useCarrito } from "../context/CarritoContext";
import { Page } from "../App";
import { useState } from "react";

interface Props {
  id: number | null;
  navigate: (p: Page) => void;
}

export default function Ventas({ id, navigate }: Props) {
  const producto = id ? getProductoById(id) : undefined;
  const { agregar } = useCarrito();
  const [comprado, setComprado] = useState(false);

  if (!producto) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <p className="text-neutral-500 text-xl mb-4">Producto no encontrado.</p>
        <button
          onClick={() => navigate("productos")}
          className="text-rose-400 hover:underline"
        >
          ← Volver a productos
        </button>
      </div>
    );
  }

  const handleComprar = () => {
    agregar(producto);
    setComprado(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <button
        onClick={() => navigate("productos")}
        className="text-neutral-500 hover:text-rose-400 text-sm mb-8 flex items-center gap-2 transition-colors"
      >
        ← Volver a productos
      </button>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden border border-neutral-800 aspect-square">
          <img
            src={producto.image}
            alt={producto.nombre}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <span className="text-xs uppercase tracking-widest text-rose-400 font-medium">
            {producto.categoria === "rostro"
              ? "Cuidado Facial"
              : producto.categoria === "acrilico"
              ? "Tratamiento de Uñas"
              : "Cuidado Capilar"}
          </span>
          <h1 className="text-3xl font-bold text-white mt-2 mb-1">{producto.nombre}</h1>
          <p className="text-neutral-500 text-sm mb-6">Marca: {producto.marca}</p>

          <p className="text-neutral-400 leading-relaxed mb-8">{producto.descripcion}</p>

          <div className="flex items-center gap-4 mb-2">
            <span className="text-rose-400 text-4xl font-bold">
              ${producto.precio.toFixed(2)}
            </span>
          </div>
          <p className="text-neutral-600 text-sm mb-8">
            {producto.cantidad > 0
              ? `${producto.cantidad} unidades disponibles`
              : "Sin stock"}
          </p>

          {comprado ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center">
              <p className="text-emerald-400 font-semibold text-lg mb-1">✓ Agregado al carrito</p>
              <p className="text-neutral-500 text-sm mb-4">
                Abre el carrito para finalizar tu compra.
              </p>
              <button
                onClick={() => navigate("productos")}
                className="text-sm text-rose-400 hover:underline"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={handleComprar}
                disabled={producto.cantidad === 0}
                className="flex-1 bg-rose-500 hover:bg-rose-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors text-base"
              >
                Comprar ahora
              </button>
              <button
                onClick={() => agregar(producto)}
                className="px-6 border border-neutral-700 hover:border-rose-500/50 text-neutral-300 hover:text-rose-400 font-medium rounded-xl transition-all"
              >
                + Carrito
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
