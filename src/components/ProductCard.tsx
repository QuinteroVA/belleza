import { Producto } from "../data/productos";
import { useCarrito } from "../context/CarritoContext";
import { Page } from "../App";

interface Props {
  producto: Producto;
  navigate: (p: Page, id?: number) => void;
}

export default function ProductCard({ producto, navigate }: Props) {
  const { agregar } = useCarrito();

  return (
    <div className="group bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-rose-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/5 flex flex-col">
      <div className="relative overflow-hidden h-52">
        <img
          src={producto.image}
          alt={producto.nombre}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className="absolute top-3 right-3 bg-neutral-900/80 backdrop-blur-sm text-xs text-neutral-400 px-2 py-1 rounded-full border border-neutral-700">
          {producto.marca}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-white text-base mb-1">{producto.nombre}</h3>
        <p className="text-neutral-500 text-sm leading-relaxed flex-1 mb-4">{producto.descripcion}</p>

        <div className="flex items-center justify-between">
          <span className="text-rose-400 font-bold text-lg">${producto.precio.toFixed(2)}</span>
          <span className="text-neutral-600 text-xs">Stock: {producto.cantidad}</span>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => agregar(producto)}
            className="flex-1 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold py-2 rounded-xl transition-colors duration-200"
          >
            Agregar
          </button>
          <button
            onClick={() => navigate("ventas", producto.id)}
            className="flex-1 border border-neutral-700 hover:border-rose-500/50 text-neutral-300 hover:text-rose-400 text-sm font-medium py-2 rounded-xl transition-all duration-200"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
