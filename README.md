# Belleza Store — React + TypeScript + Tailwind CSS

Proyecto de Gestión y Venta de Productos de Belleza.

## 🚀 Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Build de producción
npm run build
```

## 📁 Estructura del proyecto

```
src/
├── App.tsx                   # Router SPA (estado de página con useState)
├── main.tsx                  # Entry point
├── index.css                 # Estilos globales + directivas Tailwind
│
├── context/
│   ├── CarritoContext.tsx    # Estado global del carrito (reemplaza CarritoService)
│   └── AuthContext.tsx       # Autenticación admin (reemplaza LoginGuard)
│
├── data/
│   └── productos.ts          # Tipos TypeScript + datos mock de productos
│
├── components/
│   ├── Navbar.tsx            # Navegación + carrito drawer
│   ├── Footer.tsx
│   └── ProductCard.tsx       # Tarjeta de producto reutilizable
│
└── pages/
    ├── Home.tsx              # Landing page con hero + categorías
    ├── Productos.tsx         # Catálogo completo
    ├── Rostro.tsx            # Categoría: cuidado facial
    ├── Acrilico.tsx          # Categoría: uñas
    ├── Cabello.tsx           # Categoría: cabello
    ├── Ventas.tsx            # Detalle y compra de producto
    ├── Admin.tsx             # Panel CRUD protegido
    ├── Login.tsx             # Login de administrador
    ├── Nosotros.tsx          # Página sobre nosotros
    └── Contactos.tsx         # Formulario de contacto
```

## 🔄 Equivalencias Angular → React

| Angular                             | React                             |
|-------------------------------------|-----------------------------------|
| `AppRoutingModule` + `RouterModule` | `useState<Page>` en `App.tsx`     |
| `NgModule` / `declarations`         | Imports directos de componentes   |
| `*ngFor`                            | `.map()` en JSX                   |
| `*ngIf`                             | Operador ternario / `&&`          |
| `[(ngModel)]`                       | `value` + `onChange`              |
| `@Injectable` Service               | React Context                     |
| `CanActivate` Guard                 | Condicional en render             |
| `HttpClientModule`                  | `fetch` / API calls directos      |
| `EventEmitter` / `@Output`          | Props de tipo función             |
| `{{ variable }}`                    | `{variable}` en JSX               |

## 🔐 Credenciales de prueba

- Usuario: `admin`
- Contraseña: `admin123`

## 🌐 Conectar a API real

Para conectar a una API real, reemplaza los datos en `src/data/productos.ts` por llamadas `fetch`:

```typescript
// Ejemplo con useEffect en un componente
useEffect(() => {
  fetch("https://tu-api.com/productos")
    .then(res => res.json())
    .then(data => setProductos(data));
}, []);
```
