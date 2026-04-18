import { useState } from "react";
import { Page } from "../App";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";

interface Props {
  navigate: (p: Page) => void;
  currentPage: Page;
}

export default function Navbar({ navigate, currentPage }: Props) {
  const { items } = useCarrito();
  const { isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [carritoOpen, setCarritoOpen] = useState(false);
  const { quitar, vaciar, total } = useCarrito();

  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  const navLink = (label: string, page: Page) => (
    <button
      onClick={() => { navigate(page); setMenuOpen(false); }}
      className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-200
        ${currentPage === page
          ? "bg-rose-500 text-white"
          : "text-neutral-300 hover:text-rose-400 hover:bg-neutral-800"}`}
    >
      {label}
    </button>
  );

  return (
    <>
      <nav className="sticky top-0 z-50 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate("home")}
            className="text-xl font-bold tracking-tight text-white flex items-center gap-2"
          >
            <span className="text-rose-400">✦</span>
            <span>Belleza</span>
            <span className="text-rose-400 font-light italic">Store</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLink("Inicio", "home")}
            {navLink("Productos", "productos")}
            {navLink("Rostro", "rostro")}
            {navLink("Acrílico", "acrilico")}
            {navLink("Cabello", "cabello")}
            {navLink("Nosotros", "nosotros")}
            {navLink("Contacto", "contactos")}
            {isAdmin && navLink("Admin", "admin")}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <button
              onClick={() => setCarritoOpen(true)}
              className="relative p-2 text-neutral-300 hover:text-rose-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalQty > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalQty}
                </span>
              )}
            </button>

            {/* Login / logout */}
            {isAdmin ? (
              <button
                onClick={logout}
                className="text-sm text-neutral-400 hover:text-rose-400 transition-colors"
              >
                Salir
              </button>
            ) : (
              <button
                onClick={() => navigate("login")}
                className="text-sm px-3 py-1.5 border border-neutral-700 rounded-full text-neutral-300 hover:border-rose-500 hover:text-rose-400 transition-all"
              >
                Admin
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-neutral-400"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-neutral-900 border-t border-neutral-800 px-4 py-3 flex flex-col gap-2">
            {(["home","productos","rostro","acrilico","cabello","nosotros","contactos"] as Page[]).map((p) =>
              navLink(p.charAt(0).toUpperCase() + p.slice(1), p)
            )}
            {isAdmin && navLink("Admin", "admin")}
          </div>
        )}
      </nav>

      {/* Carrito drawer */}
      {carritoOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/60" onClick={() => setCarritoOpen(false)} />
          <div className="w-80 bg-neutral-900 border-l border-neutral-800 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-neutral-800">
              <h2 className="font-semibold text-white">Carrito ({totalQty})</h2>
              <button onClick={() => setCarritoOpen(false)} className="text-neutral-400 hover:text-white">✕</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 && (
                <p className="text-neutral-500 text-center py-8">Tu carrito está vacío</p>
              )}
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 bg-neutral-800 rounded-xl p-3">
                  <img src={item.image} alt={item.nombre} className="w-12 h-12 object-cover rounded-lg" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{item.nombre}</p>
                    <p className="text-xs text-neutral-400">${item.precio} × {item.qty}</p>
                  </div>
                  <button onClick={() => quitar(item.id)} className="text-neutral-500 hover:text-rose-400 text-lg">✕</button>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="p-4 border-t border-neutral-800 space-y-3">
                <div className="flex justify-between text-white font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 rounded-xl transition-colors">
                  Proceder al Pago
                </button>
                <button onClick={vaciar} className="w-full text-sm text-neutral-500 hover:text-neutral-300 transition-colors">
                  Vaciar carrito
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
