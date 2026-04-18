import { getByCategoria } from "../data/productos";
import ProductCard from "../components/ProductCard";
import { Page } from "../App";

interface Props { navigate: (p: Page, id?: number) => void; }

export default function Acrilico({ navigate }: Props) {
  const productos = getByCategoria("acrilico");
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.3em] text-rose-400">Categoría</span>
        <h1 className="text-4xl font-bold text-white mt-2">Tratamiento de Uñas</h1>
        <p className="text-neutral-500 mt-2">Esmaltes gel, polvos acrílicos y geles UV profesionales.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((p) => (
          <ProductCard key={p.id} producto={p} navigate={navigate} />
        ))}
      </div>
    </div>
  );
}
