# Perfumería Lorena 🌸

Este es un sistema de e-commerce y gestión de inventario personalizado, diseñado para optimizar las ventas y el control de stock de una perfumería boutique.

## 🚀 Tecnologías Principales
* **Framework:** Next.js (App Router)
* **Base de Datos & Auth:** Supabase
* **Estado & Cache:** TanStack Query (React Query)
* **Estilos:** Tailwind CSS (Estética Minimalista/Boutique)
* **Animaciones:** Framer Motion
* **Iconos:** Lucide React

## 🛠️ Módulos del Proyecto

### 1. Catálogo Público
- Interfaz elegante con diseño "Zebra" y enfoque en la fotografía de producto.
- Sincronización en tiempo real con la base de datos de inventario.
- Diseño responsivo adaptado para compras móviles.

### 2. Panel de Administración (Gestión Interna)
- **CRUD Completo:** Alta, baja y modificación de productos.
- **Gestión de Stock:** Alertas visuales para niveles bajos de mercadería.
- **Storage:** Sistema de carga de imágenes integrado con Supabase Storage.
- **Entidades Dinámicas:** Gestión modular de Marcas, Categorías, Submarcas y Géneros.

## 📁 Estructura del Proyecto
El proyecto utiliza una arquitectura **modular** sin carpeta `src` para facilitar el mantenimiento:
* `/app`: Rutas y páginas principales.
* `/modules`: Lógica de negocio, hooks personalizados y componentes específicos.
* `/providers`: Configuraciones globales (React Query).
* `/lib`: Clientes y configuración de servicios (Supabase).

---
**Autor:** Gastón Dávila  
**Ubicación:** San Martín, Mendoza, Argentina