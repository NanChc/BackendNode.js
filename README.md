# TechLab API – Proyecto Final

API REST para administrar productos, con Express, Firebase (Firestore) y autenticación JWT.

## Requisitos
- Node.js 18 o superior
- Un proyecto de Firebase con Firestore habilitado

## Instalación
```bash
npm install
```

## Configuración
1. Entrá a https://console.firebase.google.com y creá un proyecto.
2. En **Firestore Database** → *Crear base de datos* → modo **prueba** (para desarrollo).
3. Creá la colección **products** y un primer documento con esta estructura:
   - `title` (string): "Remera básica"
   - `price` (number): 15000
   - `category` (string): "remeras"
   - `description` (string): "Remera de algodón"
   - `image` (string): "https://..."
4. En **Configuración del proyecto → Tus apps → Web (</>)** registrá una app y copiá los valores de `firebaseConfig`.
5. Pegá esos valores en el archivo `.env` (variables `FIREBASE_*`) y cambiá `JWT_SECRET`, `AUTH_EMAIL` y `AUTH_PASSWORD`.

## Ejecutar
```bash
npm run start      # producción
npm run dev        # desarrollo (reinicia al guardar)
```

## Endpoints
| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/auth/login` | No | Devuelve el Bearer token |
| GET | `/api/products` | Sí | Lista todos los productos |
| GET | `/api/products/:id` | Sí | Devuelve un producto |
| POST | `/api/products/create` | Sí | Crea un producto |
| PUT | `/api/products/:id` | Sí | Actualiza un producto |
| DELETE | `/api/products/:id` | Sí | Elimina un producto |
