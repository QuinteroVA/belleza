export interface Producto {
  id: number;
  nombre: string;
  marca: string;
  precio: number;
  cantidad: number;
  descripcion: string;
  image: string;
  categoria: "rostro" | "acrilico" | "cabello";
}

export const productosData: Producto[] = [
  // Rostro
  {
    id: 1,
    nombre: "Base Líquida Mate",
    marca: "Maybelline",
    precio: 18.99,
    cantidad: 30,
    descripcion: "Base de larga duración con acabado mate perfecto para todo tipo de piel.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    categoria: "rostro",
  },
  {
    id: 2,
    nombre: "Corrector HD",
    marca: "L'Oréal",
    precio: 14.5,
    cantidad: 45,
    descripcion: "Corrector de alta definición para ojeras y manchas.",
    image: "https://images.unsplash.com/photo-1631214524020-3c69f38b1ba0?w=400&h=400&fit=crop",
    categoria: "rostro",
  },
  {
    id: 3,
    nombre: "Rubor Coral",
    marca: "NYX",
    precio: 12.0,
    cantidad: 20,
    descripcion: "Rubor en polvo de larga duración con acabado satinado.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop",
    categoria: "rostro",
  },
  // Acrilico / Uñas
  {
    id: 4,
    nombre: "Esmalte Gel Rojo",
    marca: "OPI",
    precio: 9.99,
    cantidad: 60,
    descripcion: "Esmalte semipermanente de larga duración, resistente al astillado.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=400&fit=crop",
    categoria: "acrilico",
  },
  {
    id: 5,
    nombre: "Polvo Acrílico Rosa",
    marca: "Nail Tek",
    precio: 22.5,
    cantidad: 15,
    descripcion: "Polvo acrílico profesional para construcción de uñas naturales.",
    image: "https://images.unsplash.com/photo-1604655013867-5d73eeb8ed7e?w=400&h=400&fit=crop",
    categoria: "acrilico",
  },
  {
    id: 6,
    nombre: "Gel UV Transparente",
    marca: "CND",
    precio: 17.0,
    cantidad: 25,
    descripcion: "Gel UV de cobertura total para sellado y brillo extremo.",
    image: "https://images.unsplash.com/photo-1604655013867-5d73eeb8ed7e?w=400&h=400&fit=crop",
    categoria: "acrilico",
  },
  // Cabello
  {
    id: 7,
    nombre: "Shampoo Reparador",
    marca: "TRESemmé",
    precio: 11.5,
    cantidad: 50,
    descripcion: "Shampoo con keratina para cabello dañado y quebradizo.",
    image: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400&h=400&fit=crop",
    categoria: "cabello",
  },
  {
    id: 8,
    nombre: "Mascarilla Nutritiva",
    marca: "Pantene",
    precio: 13.99,
    cantidad: 35,
    descripcion: "Mascarilla intensiva con aceite de argán para un brillo espectacular.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop",
    categoria: "cabello",
  },
  {
    id: 9,
    nombre: "Aceite Capilar",
    marca: "Garnier",
    precio: 16.0,
    cantidad: 40,
    descripcion: "Aceite ligero de argán y camelia para nutrición sin residuos grasos.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    categoria: "cabello",
  },
];

export const getProductoById = (id: number): Producto | undefined =>
  productosData.find((p) => p.id === id);

export const getByCategoria = (cat: Producto["categoria"]): Producto[] =>
  productosData.filter((p) => p.categoria === cat);
