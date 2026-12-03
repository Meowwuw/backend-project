module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Mi primera API",
    version: "1.0.0",
    description: "Backend Developer Web · SENATI Pucallpa",
  },
  paths: {
    "/apiI/productos": {
      get: {
        tags: ["GET"],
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
    "/api/productos": {
      post: {
        tags: ["POST"],
        summary: "Crea un nuevo producto",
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
      },
    },
    "/apiI/productos/{id}": {
      put: {
        tags: ["PUT"], 
        summary: "Actualiza un producto existente",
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
      },
    },
    "/api/productos/{id}": {
      delete: {
        tags: ["DELETE"],
        summary: "Elimina un producto existente",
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