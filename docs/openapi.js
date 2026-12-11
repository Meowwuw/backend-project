module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Mi primera API",
    version: "1.0.0",
    description: "Backend Developer Web · SENATI Pucallpa",
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Registra un nuevo usuario",
        description: "Acceso público. No requiere autenticación. El rol se asigna automáticamente como \"usuario\".",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Juan Pérez" },
                  email: { type: "string", format: "email", example: "juan@example.com" },
                  password: { type: "string", format: "password", example: "password123" },
                },
                required: ["nombre", "email", "password"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "Usuario registrado",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Juan Pérez",
                  email: "juan@example.com",
                  rol: "usuario",
                  createdAt: "2026-12-05T09:00:00.000Z",
                },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                example: {
                  error: "Datos inválidos",
                  detalles: [{ campo: "email", mensaje: "Email inválido" }],
                },
              },
            },
          },
          409: {
            description: "El email ya está registrado",
            content: {
              "application/json": {
                example: { error: "El email ya está registrado" },
              },
            },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Inicia sesión y devuelve un token JWT",
        description: "Acceso público. No requiere autenticación.",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  email: { type: "string", format: "email", example: "juan@example.com" },
                  password: { type: "string", format: "password", example: "password123" },
                },
                required: ["email", "password"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Login exitoso",
            content: {
              "application/json": {
                example: { token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
              },
            },
          },
          401: {
            description: "Credenciales inválidas",
            content: {
              "application/json": {
                example: { error: "Credenciales inválidas" },
              },
            },
          },
        },
      },
    },
    "/api/auth/perfil": {
      get: {
        tags: ["Auth"],
        summary: "Devuelve el perfil del usuario autenticado",
        description: "Requiere estar autenticado. Cualquier rol (usuario o admin) puede usarlo.",
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "Perfil del usuario",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Juan Pérez",
                  email: "juan@example.com",
                  rol: "usuario",
                },
              },
            },
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
        },
      },
    },
    "/api/saludo": {
      get: {
        tags: ["General"],
        summary: "Devuelve un saludo",
        responses: {
          200: {
            description: "Saludo en JSON",
            content: {
              "application/json": {
                example: { mensaje: "Hola desde mi API" },
              },
            },
          },
        },
      },
    },
    "/api/yo": {
      get: {
        tags: ["General"],
        summary: "Devuelve tu nombre y carrera",
        responses: {
          200: {
            description: "Datos del estudiante",
            content: {
              "application/json": {
                example: { nombre: "Juan Pérez", carrera: "Desarrollo de Software" },
              },
            },
          },
        },
      },
    },
    "/api/edad/{anio}": {
      get: {
        tags: ["General"],
        summary: "Calcula tu edad",
        parameters: [
          {
            name: "anio",
            in: "path",
            required: true,
            description: "Año de nacimiento",
            schema: { type: "integer", example: 2000 },
          },
        ],
        responses: {
          200: {
            description: "Edad calculada",
            content: {
              "application/json": {
                example: { anioNacimiento: 2000, anioActual: 2026, edad: 26 },
              },
            },
          },
          400: {
            description: "Año inválido",
            content: {
              "application/json": {
                example: { error: "El año debe estar entre 1900 y 2026" },
              },
            },
          },
        },
      },
    },
    "/api/productos": {
      get: {
        tags: ["Productos"],
        summary: "Lista productos (paginado y con filtros)",
        description: "Acceso público. No requiere autenticación.",
        parameters: [
          {
            name: "page",
            in: "query",
            required: false,
            description: "Número de página",
            schema: { type: "integer", example: 1, default: 1 },
          },
          {
            name: "limit",
            in: "query",
            required: false,
            description: "Cantidad de resultados por página",
            schema: { type: "integer", example: 10, default: 10 },
          },
          {
            name: "nombre",
            in: "query",
            required: false,
            description: "Filtra por nombre (contiene, sin distinguir mayúsculas/minúsculas)",
            schema: { type: "string", example: "Producto" },
          },
          {
            name: "categoriaId",
            in: "query",
            required: false,
            description: "Filtra por ID de categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: {
            description: "Lista de productos paginada",
            content: {
              "application/json": {
                example: {
                  data: [
                    {
                      id: 1,
                      nombre: "Producto A",
                      precio: 1500.0,
                      stock: 10,
                      fecha: "2026-11-01T09:00:00.000Z",
                      createdAt: "2026-11-01T09:00:00.000Z",
                      categoria: { id: 1, nombre: "Ropa" },
                    },
                  ],
                  total: 1,
                  page: 1,
                  totalPages: 1,
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Productos"],
        summary: "Crea un nuevo producto",
        description: "Requiere rol admin.",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Producto A" },
                  fecha: { type: "string", format: "date-time", example: "2026-11-01T09:00:00" },
                  precio: { type: "number", format: "float", example: 1500.00 },
                  stock: { type: "integer", example: 10 },
                  categoriaId: { type: "integer", example: 1, description: "ID de la categoría (llave foránea)" },
                },
                required: ["nombre", "fecha", "precio", "stock"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "Producto creado",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Producto A",
                  precio: 1500.0,
                  stock: 10,
                  categoriaId: 1,
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
                },
              },
            },
          },
          400: {
            description: "Datos inválidos o la categoría no existe",
            content: {
              "application/json": {
                example: { error: "La categoría no existe" },
              },
            },
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
          403: {
            description: "No tienes permiso (se requiere rol admin)",
            content: {
              "application/json": {
                example: { error: "No tienes permiso" },
              },
            },
          },
        },
      },
    },
    "/api/productos/{id}": {
      get: {
        tags: ["Productos"],
        summary: "Obtiene un producto por ID",
        description: "Acceso público. No requiere autenticación.",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: {
            description: "Producto encontrado",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Producto A",
                  precio: 1500.0,
                  stock: 10,
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
                  categoria: { id: 1, nombre: "Ropa" },
                },
              },
            },
          },
          404: {
            description: "No encontrado",
            content: {
              "application/json": {
                example: { error: "No encontrado" },
              },
            },
          },
        },
      },
      put: {
        tags: ["Productos"],
        summary: "Actualiza un producto existente",
        description: "Requiere rol admin.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto a actualizar",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Producto A" },
                  fecha: { type: "string", format: "date-time", example: "2026-11-01T09:00:00" },
                  precio: { type: "number", format: "float", example: 1500.00 },
                  stock: { type: "integer", example: 10 },
                  categoriaId: { type: "integer", example: 1, description: "ID de la categoría (llave foránea)" },
                },
                required: ["nombre", "fecha", "precio", "stock"],
              },
            },
          },
        },
        responses: {
          200: {
            description: "Producto actualizado",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Producto A",
                  precio: 1500.0,
                  stock: 10,
                  categoriaId: 1,
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
                },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                example: {
                  error: "Datos inválidos",
                  detalles: [{ campo: "precio", mensaje: "Debe ser mayor a 0" }],
                },
              },
            },
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
          403: {
            description: "No tienes permiso (se requiere rol admin)",
            content: {
              "application/json": {
                example: { error: "No tienes permiso" },
              },
            },
          },
          404: {
            description: "No encontrado",
            content: {
              "application/json": {
                example: { error: "No encontrado" },
              },
            },
          },
        },
      },
      patch: {
        tags: ["Productos"],
        summary: "Actualiza parcialmente un producto existente",
        description: "Requiere rol admin. Igual que PUT, pero todos los campos son opcionales.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto a actualizar",
            schema: { type: "integer", example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Producto A" },
                  fecha: { type: "string", format: "date-time", example: "2026-11-01T09:00:00" },
                  precio: { type: "number", format: "float", example: 1500.00 },
                  stock: { type: "integer", example: 10 },
                  categoriaId: { type: "integer", example: 1, description: "ID de la categoría (llave foránea)" },
                },
              },
              example: { precio: 1800.0, stock: 5 },
            },
          },
        },
        responses: {
          200: {
            description: "Producto actualizado",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Producto A",
                  precio: 1800.0,
                  stock: 5,
                  categoriaId: 1,
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
                },
              },
            },
          },
          400: {
            description: "Datos inválidos",
            content: {
              "application/json": {
                example: {
                  error: "Datos inválidos",
                  detalles: [{ campo: "precio", mensaje: "Debe ser mayor a 0" }],
                },
              },
            },
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
          403: {
            description: "No tienes permiso (se requiere rol admin)",
            content: {
              "application/json": {
                example: { error: "No tienes permiso" },
              },
            },
          },
          404: {
            description: "No encontrado",
            content: {
              "application/json": {
                example: { error: "No encontrado" },
              },
            },
          },
        },
      },
      delete: {
        tags: ["Productos"],
        summary: "Elimina un producto existente",
        description: "Requiere rol admin.",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID del producto a eliminar",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          204: {
            description: "Producto eliminado correctamente",
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
          403: {
            description: "No tienes permiso (se requiere rol admin)",
            content: {
              "application/json": {
                example: { error: "No tienes permiso" },
              },
            },
          },
          404: {
            description: "Producto no encontrado",
            content: {
              "application/json": {
                example: { error: "No encontrado" },
              },
            },
          },
        },
      },
    },
    "/api/categorias": {
      get: {
        tags: ["Categorías"],
        summary: "Lista todas las categorías",
        description: "Acceso público. No requiere autenticación.",
        responses: {
          200: {
            description: "Lista de categorías",
            content: {
              "application/json": {
                example: [{ id: 1, nombre: "Ropa" }],
              },
            },
          },
        },
      },
      post: {
        tags: ["Categorías"],
        summary: "Crea una nueva categoría",
        description: "Requiere estar autenticado. Cualquier rol (usuario o admin) puede usarlo.",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  nombre: { type: "string", example: "Ropa" },
                },
                required: ["nombre"],
              },
            },
          },
        },
        responses: {
          201: {
            description: "Categoría creada",
            content: {
              "application/json": {
                example: { id: 1, nombre: "Ropa" },
              },
            },
          },
          400: {
            description: "Datos inválidos o nombre duplicado",
            content: {
              "application/json": {
                example: { error: "Ya existe una categoría con ese nombre" },
              },
            },
          },
          401: {
            description: "Token requerido, inválido o expirado",
            content: {
              "application/json": {
                example: { error: "Token requerido" },
              },
            },
          },
        },
      },
    },
    "/api/categorias/{id}": {
      get: {
        tags: ["Categorías"],
        summary: "Obtiene una categoría por ID, incluyendo sus productos",
        description: "Acceso público. No requiere autenticación.",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "ID de la categoría",
            schema: { type: "integer", example: 1 },
          },
        ],
        responses: {
          200: {
            description: "Categoría encontrada",
            content: {
              "application/json": {
                example: {
                  id: 1,
                  nombre: "Ropa",
                  productos: [
                    { id: 1, nombre: "Producto A", precio: 1500.0, stock: 10 },
                  ],
                },
              },
            },
          },
          404: {
            description: "No encontrado",
            content: {
              "application/json": {
                example: { error: "No encontrado" },
              },
            },
          },
        },
      },
    },
  },
};
