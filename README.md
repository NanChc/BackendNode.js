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

## Ejemplos con curl
```bash
# 1) Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@techlab.com","password":"123456"}'

# 2) Usar el token recibido
curl http://localhost:3000/api/products \
  -H "Authorization: Bearer <TOKEN>"

# 3) Crear producto
curl -X POST http://localhost:3000/api/products/create \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"title":"Remera Rex","price":300,"category":"remeras"}'

# 4) Eliminar producto
curl -X DELETE http://localhost:3000/api/products/<ID> \
  -H "Authorization: Bearer <TOKEN>"
```

## Códigos de error
| Código | Cuándo ocurre |
|---|---|
| 400 | Body inválido o faltan datos |
| 401 | No se envió token, o credenciales incorrectas en el login |
| 403 | Token inválido o vencido |
| 404 | Ruta o producto inexistente |
| 500 | Falla de Firestore u otro error interno |

## Estructura
```
techlab-api/
├── index.js                    # Servidor Express (CORS, body-parser, rutas, 404, errores)
├── package.json
├── .env                        # Variables de entorno (no subir a GitHub)
├── .env.example
└── src/
    ├── config/firebase.js      # Conexión a Firebase / Firestore
    ├── routes/                 # products.routes.js, auth.routes.js
    ├── controllers/            # product.controller.js, auth.controller.js
    ├── services/               # product.service.js, auth.service.js
    ├── models/                 # product.model.js (acceso a Firestore)
    ├── middlewares/            # auth, notFound y manejo de errores
    └── utils/HttpError.js
```
# BackendNode.js
