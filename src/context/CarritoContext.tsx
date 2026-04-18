import { createContext, useContext, useState, ReactNode } from "react";
import { Producto } from "../data/productos";

interface CarritoItem extends Producto {
  qty: number;
}

interface CarritoCtx {
  items: CarritoItem[];
  agregar: (p: Producto) => void;
  quitar: (id: number) => void;
  vaciar: () => void;
  total: number;
}

const CarritoContext = createContext<CarritoCtx>({} as CarritoCtx);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CarritoItem[]>([]);

  const agregar = (p: Producto) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.id === p.id);
      if (ex) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const quitar = (id: number) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const vaciar = () => setItems([]);

  const total = items.reduce((s, i) => s + i.precio * i.qty, 0);

  return (
    <CarritoContext.Provider value={{ items, agregar, quitar, vaciar, total }}>
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
