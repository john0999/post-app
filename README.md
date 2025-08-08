# 📦 API de Gestión de Inventario

Este proyecto es una API RESTful desarrollada con NestJS para gestionar un sistema de inventario, incluyendo autenticación, usuarios, categorías y productos. También permite controlar las entradas y salidas de stock.

## 🚀 Requisitos Previos

- Node.js v18+
- MySQL (Laragon o en contenedor Docker)
- Postman (para pruebas)

## 🧱 Instrucciones de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [url]
   cd [carpeta]
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar la base de datos**
   - Crea una base de datos MySQL llamada: `inventario`
   - Puedes usar un servidor local o un contenedor Docker.
   - Modifica el archivo `main.ts` con tus credenciales MySQL

4. **Ejecutar el proyecto**
   Al iniciar el proyecto por primera vez, la base de datos se migrará automáticamente, y se creará un **usuario administrador** por defecto.

   El archivo `src/main.ts` contiene los datos del usuario admin creado automáticamente:
   ```ts
   email: 
   password: 
   ```

   Para iniciar el proyecto:
   ```bash
   npm run start:dev
   ```

---

## 🧪 Pruebas con Postman

Puedes utilizar Postman para probar todos los endpoints. Aquí tienes la estructura general:

### 🔐 Autenticación

| Método | Endpoint       | Descripción         |
|--------|----------------|---------------------|
| POST   | `/auth/login`  | Iniciar sesión      |
| POST   | `/auth/register` | Registrar usuario (por defecto no admin) |

---

### 👤 Administración de Usuarios (Solo para administradores)

| Método | Endpoint       | Descripción             |
|--------|----------------|-------------------------|
| GET    | `/users`       | Obtener todos los usuarios |
| GET    | `/users/id`   | Obtener un usuario por ID |
| POST   | `/users`       | Crear un nuevo usuario     |
| PUT    | `/users/id`   | Actualizar un usuario      |
| DELETE | `/users/id`   | Eliminar un usuario        |

---

### 📁 Categorías

| Método | Endpoint          | Descripción               |
|--------|-------------------|---------------------------|
| GET    | `/categories`     | Obtener todas las categorías |
| GET    | `/categories/id` | Obtener categoría por ID      |
| POST   | `/categories`     | Crear categoría               |
| PUT    | `/categories/id` | Actualizar categoría          |
| DELETE | `/categories/id` | Eliminar categoría            |

---

### 📦 Productos

| Método | Endpoint            | Descripción                   |
|--------|---------------------|-------------------------------|
| GET    | `/products`         | Obtener todos los productos   |
| GET    | `/products/id`     | Obtener producto por ID       |
| POST   | `/products`         | Crear producto                |
| PUT    | `/products/id`     | Actualizar producto           |
| DELETE | `/products/id`     | Eliminar producto             |

#### 📥 Entrada de stock
```http
POST /products/id/entrada-stock
```
**Ejemplo de cuerpo (JSON):**
```json
{
  "product_id": 1,
  "quantity": 10,
  "notes": "Compra a proveedor"
}
```

#### 📤 Salida de stock
```http
POST /products/id/salida-stock
```
**Ejemplo de cuerpo (JSON):**
```json
{
  "product_id": 1,
  "quantity": 3,
  "notes": "Venta a cliente"
}
```

---

## 🧑‍💻 Usuario Administrador por defecto`

Puedes cambiar los datos directamente en `src/main.ts`.

---

## 🛠 Tecnologías Utilizadas

- NestJS
- TypeORM
- MySQL
- JWT para autenticación
- Laragon
- Docker (opcional)

---

## 📬 Contacto

[Johnny Morales Gómez](mailto:moralesgomezjohnny@gmail.com)
