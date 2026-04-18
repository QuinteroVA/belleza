import { Page } from "../App";

interface Props {
  navigate: (p: Page) => void;
}

const categories = [
  {
    id: "rostro" as Page,
    label: "Cuidado Facial",
    icon: "✨",
    desc: "Bases, correctores, rubores y más para un acabado perfecto.",
    gradient: "from-pink-500/20 to-rose-500/10",
    border: "hover:border-pink-500/50",
  },
  {
    id: "acrilico" as Page,
    label: "Tratamiento de Uñas",
    icon: "💅",
    desc: "Esmaltes, geles UV y polvos acrílicos profesionales.",
    gradient: "from-purple-500/20 to-pink-500/10",
    border: "hover:border-purple-500/50",
  },
  {
    id: "cabello" as Page,
    label: "Cuidado Capilar",
    icon: "🪭",
    desc: "Shampoos, mascarillas y aceites para un cabello radiante.",
    gradient: "from-amber-500/20 to-rose-500/10",
    border: "hover:border-amber-500/50",
  },
];

export default function Home({ navigate }: Props) {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Ambient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-rose-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-rose-400 mb-4 font-medium">
              Tu tienda de belleza
            </span>
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-6">
              Belleza que
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500">
                te transforma
              </span>
            </h1>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8 max-w-md">
              Descubre nuestra colección premium de productos para rostro, uñas y cabello. 
              Calidad profesional al alcance de todos.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("productos")}
                className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-rose-500/25"
              >
                Ver Productos
              </button>
              <button
                onClick={() => navigate("nosotros")}
                className="border border-neutral-700 hover:border-neutral-500 text-neutral-300 hover:text-white font-medium px-8 py-3.5 rounded-xl transition-all duration-200"
              >
                Conocernos
              </button>
            </div>
          </div>

          {/* Decorative grid */}
          <div className="hidden md:grid grid-cols-2 gap-3">
            {[
              "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=300&h=300&fit=crop",
              "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&h=300&fit=crop",
            ].map((src, i) => (
              <div
                key={i}
                className={`rounded-2xl overflow-hidden border border-neutral-800 ${i === 1 ? "mt-6" : ""} ${i === 3 ? "-mt-6" : ""}`}
              >
                <img src={src} alt="" className="w-full h-36 object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">Nuestras Categorías</h2>
          <p className="text-neutral-500">Explora nuestra selección especializada de productos de belleza</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(cat.id)}
              className={`group text-left bg-gradient-to-br ${cat.gradient} border border-neutral-800 ${cat.border} rounded-2xl p-8 transition-all duration-300 hover:shadow-xl`}
            >
              <span className="text-4xl block mb-4">{cat.icon}</span>
              <h3 className="text-white font-bold text-xl mb-2 group-hover:text-rose-300 transition-colors">
                {cat.label}
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{cat.desc}</p>
              <span className="inline-block mt-4 text-rose-400 text-sm font-medium group-hover:translate-x-1 transition-transform duration-200">
                Ver productos →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-gradient-to-r from-rose-500/20 via-pink-500/10 to-purple-500/20 border border-rose-500/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">¿Lista para brillar?</h2>
          <p className="text-neutral-400 mb-6">Productos premium con envío a todo Ecuador</p>
          <button
            onClick={() => navigate("contactos")}
            className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-10 py-3.5 rounded-xl transition-all"
          >
            Contáctanos
          </button>
        </div>
      </section>
    </div>
  );
}
