import { useState } from "react";

export default function Contactos() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviado(true);
  };

  const inputClass = "w-full bg-neutral-800 border border-neutral-700 focus:border-rose-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder-neutral-600";
  const labelClass = "block text-sm text-neutral-400 mb-2";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-rose-400 font-medium">Estamos aquí</span>
        <h1 className="text-4xl font-bold text-white mt-3">Contáctanos</h1>
        <p className="text-neutral-500 mt-2">Responderemos tu mensaje en menos de 24 horas.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
          {enviado ? (
            <div className="text-center py-10">
              <span className="text-4xl block mb-4">🌸</span>
              <h3 className="text-white font-bold text-xl mb-2">¡Mensaje enviado!</h3>
              <p className="text-neutral-500 text-sm">Nos pondremos en contacto contigo pronto.</p>
              <button
                onClick={() => { setEnviado(false); setForm({ nombre: "", email: "", mensaje: "" }); }}
                className="mt-6 text-rose-400 hover:underline text-sm"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className={labelClass}>Nombre completo</label>
                <input
                  required
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className={inputClass}
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className={labelClass}>Correo electrónico</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                  placeholder="tu@correo.com"
                />
              </div>
              <div>
                <label className={labelClass}>Mensaje</label>
                <textarea
                  required
                  rows={5}
                  value={form.mensaje}
                  onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                  className={inputClass}
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Enviar mensaje
              </button>
            </form>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          {[
            { icon: "📍", title: "Dirección", desc: "Esmeraldas, Ecuador\nAv. Principal 123" },
            { icon: "📞", title: "Teléfono", desc: "+593 600 000 000\nLunes a Sábado, 9am – 6pm" },
            { icon: "✉️", title: "Email", desc: "hola@bellezastore.ec\nventas@bellezastore.ec" },
            { icon: "📦", title: "Envíos", desc: "Todo Ecuador\nEntregas en 2–5 días hábiles" },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-rose-500/20 transition-colors">
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-neutral-500 text-sm whitespace-pre-line leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
