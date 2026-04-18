export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <p className="text-white font-bold text-lg mb-2 flex items-center gap-1">
            <span className="text-rose-400">✦</span> Belleza Store
          </p>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Tu tienda de belleza de confianza. Productos de calidad para rostro, uñas y cabello.
          </p>
        </div>
        <div>
          <p className="text-white font-semibold mb-3 text-sm uppercase tracking-widest">Categorías</p>
          <ul className="space-y-1 text-neutral-500 text-sm">
            <li>Cuidado Facial</li>
            <li>Tratamiento de Uñas</li>
            <li>Cuidado Capilar</li>
            <li>Ofertas</li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-3 text-sm uppercase tracking-widest">Contacto</p>
          <ul className="space-y-1 text-neutral-500 text-sm">
            <li>📍 Esmeraldas, Ecuador</li>
            <li>📞 +593 600 000 000</li>
            <li>✉️ hola@bellezastore.ec</li>
          </ul>
        </div>
      </div>
      <p className="text-center text-neutral-700 text-xs mt-10">
        © {new Date().getFullYear()} Belleza Store — Todos los derechos reservados
      </p>
    </footer>
  );
}
