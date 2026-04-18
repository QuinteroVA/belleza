import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Page } from "../App";

interface Props { navigate: (p: Page) => void; }

export default function Login({ navigate }: Props) {
  const { login } = useAuth();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(user, pass);
    if (ok) {
      navigate("admin");
    } else {
      setError("Credenciales incorrectas. Intenta con admin / admin123");
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="text-rose-400 text-3xl">✦</span>
          <h1 className="text-2xl font-bold text-white mt-3">Acceso Admin</h1>
          <p className="text-neutral-500 text-sm mt-1">Panel de administración de Belleza Store</p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm text-neutral-400 mb-2">Usuario</label>
              <input
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="admin"
                className="w-full bg-neutral-800 border border-neutral-700 focus:border-rose-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder-neutral-600"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-400 mb-2">Contraseña</label>
              <input
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-neutral-800 border border-neutral-700 focus:border-rose-500 rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors placeholder-neutral-600"
              />
            </div>

            {error && (
              <p className="text-rose-400 text-sm bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3.5 rounded-xl transition-colors"
            >
              Ingresar
            </button>
          </form>

          <p className="text-center text-neutral-600 text-xs mt-6">
            Demo: usuario <span className="text-neutral-400">admin</span> / contraseña <span className="text-neutral-400">admin123</span>
          </p>
        </div>

        <button
          onClick={() => navigate("home")}
          className="w-full text-center text-neutral-600 hover:text-neutral-400 text-sm mt-4 transition-colors"
        >
          ← Volver al inicio
        </button>
      </div>
    </div>
  );
}
