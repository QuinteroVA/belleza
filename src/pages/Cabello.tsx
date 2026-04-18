import { getByCategoria } from "../data/productos";
import ProductCard from "../components/ProductCard";
import { Page } from "../App";

interface Props { navigate: (p: Page, id?: number) => void; }

export default function Cabello({ navigate }: Props) {
  const productos = getByCategoria("cabello");
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-rose-400">Categoría</span>
        <h1 className="text-4xl font-bold text-white mt-2">Cuidado Capilar</h1>
        <p className="text-neutral-500 mt-2">Shampoos, mascarillas y aceites para un cabello radiante.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((p) => (
          <ProductCard key={p.id} producto={p} navigate={navigate} />
        ))}
      </div>
    </div>
  );
}
