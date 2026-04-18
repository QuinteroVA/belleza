export default function Nosotros() {
  const equipo = [
    { nombre: "Valentina Torres", rol: "Fundadora & Directora", emoji: "👩‍💼" },
    { nombre: "Camila Ruiz", rol: "Especialista en Belleza", emoji: "💄" },
    { nombre: "Sofía Mendoza", rol: "Asesora de Productos", emoji: "🌸" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-rose-400 font-medium">Nuestra historia</span>
        <h1 className="text-5xl font-bold text-white mt-3 mb-6 leading-tight">
          Somos <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-500">Belleza Store</span>
        </h1>
        <p className="text-neutral-400 text-lg leading-relaxed max-w-2xl mx-auto">
          Nacimos en Esmeraldas con una misión clara: democratizar el acceso a productos de belleza de calidad profesional,
          para que cada persona pueda expresar su mejor versión.
        </p>
      </div>

      {/* Values */}
      <div className="grid sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: "✨", title: "Calidad", desc: "Solo trabajamos con marcas reconocidas y productos con fórmulas probadas." },
          { icon: "💜", title: "Confianza", desc: "Asesoramiento honesto para ayudarte a elegir lo que realmente necesitas." },
          { icon: "🌿", title: "Cuidado", desc: "Priorizamos productos amigables con la piel y responsables con el ambiente." },
        ].map((v) => (
          <div key={v.title} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 text-center hover:border-rose-500/30 transition-colors">
            <span className="text-3xl block mb-3">{v.icon}</span>
            <h3 className="text-white font-semibold text-lg mb-2">{v.title}</h3>
            <p className="text-neutral-500 text-sm leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Team */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Nuestro Equipo</h2>
        <p className="text-neutral-500">Apasionadas por la belleza, comprometidas con tu satisfacción.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-6">
        {equipo.map((m) => (
          <div key={m.nombre} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 text-center hover:border-rose-500/30 transition-colors">
            <span className="text-5xl block mb-4">{m.emoji}</span>
            <h3 className="text-white font-semibold text-base">{m.nombre}</h3>
            <p className="text-rose-400 text-sm mt-1">{m.rol}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
