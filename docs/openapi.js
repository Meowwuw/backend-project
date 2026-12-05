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
      post: {
        tags: ["Productos"],
        summary: "Crea un nuevo producto",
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
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
                },
              },
            },
          },
          400: {
            description: "Datos inválidos",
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
    "/api/productos/{id}": {
      put: {
        tags: ["Productos"],
        summary: "Actualiza un producto existente",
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
                  fecha: "2026-11-01T09:00:00.000Z",
                  createdAt: "2026-11-01T09:00:00.000Z",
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
      delete: {
        tags: ["Productos"],
        summary: "Elimina un producto existente",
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
  },
};
