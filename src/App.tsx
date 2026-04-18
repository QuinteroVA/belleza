import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import Rostro from "./pages/Rostro";
import Acrilico from "./pages/Acrilico";
import Cabello from "./pages/Cabello";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Nosotros from "./pages/Nosotros";
import Contactos from "./pages/Contactos";
import Ventas from "./pages/Ventas";
import { CarritoProvider } from "./context/CarritoContext";
import { AuthProvider } from "./context/AuthContext";

export type Page =
  | "home"
  | "productos"
  | "rostro"
  | "acrilico"
  | "cabello"
  | "admin"
  | "login"
  | "nosotros"
  | "contactos"
  | "ventas";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [ventaId, setVentaId] = useState<number | null>(null);

  const navigate = (p: Page, id?: number) => {
    setPage(p);
    if (id !== undefined) setVentaId(id);
  };

  const renderPage = () => {
    switch (page) {
      case "home":       return <Home navigate={navigate} />;
      case "productos":  return <Productos navigate={navigate} />;
      case "rostro":     return <Rostro navigate={navigate} />;
      case "acrilico":   return <Acrilico navigate={navigate} />;
      case "cabello":    return <Cabello navigate={navigate} />;
      case "admin":      return <Admin navigate={navigate} />;
      case "login":      return <Login navigate={navigate} />;
      case "nosotros":   return <Nosotros />;
      case "contactos":  return <Contactos />;
      case "ventas":     return <Ventas id={ventaId} navigate={navigate} />;
      default:           return <Home navigate={navigate} />;
    }
  };

  return (
    <AuthProvider>
      <CarritoProvider>
        <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100 font-sans">
          <Navbar navigate={navigate} currentPage={page} />
          <main className="flex-1">{renderPage()}</main>
          <Footer />
        </div>
      </CarritoProvider>
    </AuthProvider>
  );
}
