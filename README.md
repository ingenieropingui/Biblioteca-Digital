# 📚 Biblioteca Digital — Fullstack
## DAWeb 2026-10 · Ingeniería de Sistemas e Informática · UPB Bucaramanga

Proyecto fullstack integrado: **un solo servidor** sirve tanto la API REST (backend) como el frontend estático.

---

## 🚀 Inicio rápido (3 pasos)

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar TypeScript (backend)
npm run build

# 3. Levantar el servidor
npm start
```

Luego abrí el navegador en: **http://localhost:3000**

---

## 🔑 Credenciales de prueba

| Rol           | Email                          | Contraseña |
|---------------|--------------------------------|------------|
| Miembro       | ana@biblioteca.upb.edu.co      | clave123   |
| Miembro       | carlos.r@biblioteca.upb.edu.co | clave123   |
| Miembro       | laura@biblioteca.upb.edu.co    | clave123   |
| Miembro       | pedro@biblioteca.upb.edu.co    | clave123   |
| Bibliotecario | carlos@biblioteca.edu          | bib123     |
| Bibliotecario | ana@biblioteca.edu             | bib456     |

---

## 🗂️ Estructura del proyecto

```
biblioteca-digital/
│
├── src/                         ← Backend TypeScript (Arquitectura Hexagonal)
│   ├── index.ts                 ← Entry point
│   ├── api/                     ← Adaptador HTTP (puerto de entrada)
│   │   └── infrastructure/adapter/express/
│   │       ├── ExpressServer.ts ← Sirve API + Frontend estático
│   │       ├── ExpressRouter.ts ← Rutas REST + RBAC
│   │       └── Controllers.ts   ← Auth/Libro/Prestamo/Miembro/Multa/Reporte
│   ├── biblioteca/
│   │   ├── domain/
│   │   │   ├── model/           ← Entidades: Libro, Ejemplar, Miembro, Prestamo…
│   │   │   │   └── state/       ← Patrón State (ciclo de vida Ejemplar)
│   │   │   └── port/            ← Interfaces (puertos hexagonales)
│   │   ├── application/
│   │   │   ├── service/         ← AuthService, LibroService, PrestamoService…
│   │   │   └── usecase/         ← BibliotecaUseCase (orquestador)
│   │   └── infrastructure/
│   │       ├── adapter/         ← Repositorios JSON + JsonLoader
│   │       │   └── db.json      ← Base de datos en memoria
│   │       └── factory/         ← BibliotecaFactory (inyección de dependencias)
│   └── shared/
│       └── infrastructure/
│           └── JwtUtil.ts       ← JWT sin librerías externas (Node crypto)
│
├── frontend-src/                ← Frontend TypeScript (Patrón MVC)
│   ├── app.ts                   ← Router SPA (hash routing)
│   ├── models/                  ← Interfaces de dominio frontend
│   ├── services/
│   │   ├── ApiService.ts        ← HTTP client con JWT (llamadas relativas)
│   │   └── AuthStore.ts         ← Singleton de sesión
│   ├── i18n/                    ← Internacionalización ES/EN
│   ├── decorators/
│   │   └── LibroDecorator.ts    ← Patrón Decorator (badges dinámicos)
│   ├── views/                   ← Vistas MVC
│   │   ├── BaseView.ts
│   │   ├── AuthView.ts          ← Login / Registro
│   │   ├── CatalogoView.ts      ← Catálogo con búsqueda y paginación
│   │   ├── PrestamosView.ts     ← Préstamos y Multas
│   │   ├── AdminView.ts         ← Panel admin (reportes, miembros)
│   │   └── NavbarView.ts        ← Navegación dinámica por rol
│   └── controllers/             ← Controladores MVC
│       ├── AuthController.ts
│       ├── LibroController.ts
│       ├── PrestamoController.ts
│       └── AdminController.ts
│
├── public/                      ← Frontend compilado (servido por ExpressServer)
│   ├── index.html               ← SPA entry point
│   ├── css/
│   │   └── biblioteca.css       ← Paleta Marrón/Naranja, light/dark mode
│   └── js/
│       └── bundle.js            ← Frontend bundle (compilado de frontend-src/)
│
├── build/                       ← Backend compilado (generado por npm run build)
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🌐 Endpoints de la API

### Públicos (sin autenticación)
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/login` | Login → JWT |
| GET | `/libros` | Catálogo (con filtros: titulo, autor, genero, isbn, disponible) |
| GET | `/libros/:id` | Detalle de libro |
| POST | `/miembros` | Registro de nuevo miembro |

### Miembro autenticado
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/miembros/:id` | Perfil propio |
| GET | `/miembros/:id/prestamos` | Mis préstamos |
| GET | `/miembros/:id/multas` | Mis multas |
| POST | `/prestamos` | Solicitar préstamo |
| PATCH | `/multas/:id/pagar` | Pagar multa |

### Bibliotecario / Admin
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/libros` | Crear libro |
| PUT | `/libros/:id` | Editar libro |
| DELETE | `/libros/:id` | Eliminar libro |
| GET | `/prestamos` | Todos los préstamos |
| PATCH | `/prestamos/:id/confirmar` | Confirmar entrega |
| PATCH | `/prestamos/:id/devolucion` | Registrar devolución |
| GET | `/miembros` | Lista de miembros |
| GET | `/reportes/popularidad` | Libros más prestados |

---

## 🏗️ Patrones de diseño implementados

### Backend
| Patrón | Dónde | Descripción |
|--------|-------|-------------|
| **Arquitectura Hexagonal** | `src/biblioteca/` | Puertos (interfaces) y Adaptadores (implementaciones) |
| **State** | `domain/model/state/EjemplarStates.ts` | Ciclo de vida: Disponible → Prestado → Devuelto |
| **Null Object** | `NullMiembro.ts` | Evita null checks en búsquedas |
| **Factory** | `infrastructure/factory/BibliotecaFactory.ts` | Inyección de dependencias |
| **Repository** | `infrastructure/adapter/*Repository.ts` | Abstracción de persistencia |

### Frontend
| Patrón | Dónde | Descripción |
|--------|-------|-------------|
| **MVC** | `controllers/ + views/` | Separación clara Modelo-Vista-Controlador |
| **Decorator** | `decorators/LibroDecorator.ts` | Badges dinámicos: "Nuevo Ingreso" y "Último Ejemplar" |
| **Singleton** | `services/AuthStore.ts` | Sesión única de usuario |

---

## ⚙️ Variables de entorno (opcionales)

```env
PORT=3000                              # Puerto del servidor (default: 3000)
JWT_SECRET=biblioteca-hex-secret-2026  # Secreto JWT (default incluido)
```

---

## 📋 Requisitos académicos cumplidos (DAWeb 2026-10)

- ✅ **TypeScript Strict Mode** — `tsconfig.json`
- ✅ **Arquitectura Hexagonal** — Puertos y Adaptadores (sección 6.2)
- ✅ **Patrón State** en backend (sección 6.5.5)
- ✅ **Patrón Decorator** en frontend (sección 6.5.5)
- ✅ **MVC Frontend** con Web Components nativos (sección 6.2)
- ✅ **API RESTful** — verbos HTTP correctos, códigos de estado
- ✅ **JWT** sin librerías externas
- ✅ **RBAC** — control de acceso por roles (sección 6.3.2)
- ✅ **i18n** — Español / Inglés (sección 6.1)
- ✅ **Light / Dark Mode** (sección 6.1)
- ✅ **WCAG 2.1 Nivel AA** — ARIA, skip link, focus visible (sección 6.5.4)
- ✅ **Paleta de colores** — Marrón #5D4037, Naranja #FF5722 (sección 6.5.8)
- ✅ **Tipografía** — Playfair Display + Nunito Sans (sección 6.5.8)
- ✅ **Responsivo** — Bootstrap 5.3 + CSS Grid/Flexbox
- ✅ **CRUD completo** de libros, préstamos, multas (sección 6.3.5)
- ✅ **Filtros y paginación** del catálogo (sección 6.3.6)
- ✅ **Manejo de errores** — validación, toasts, alertas (sección 6.3.7)
