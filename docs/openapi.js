module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Mi primera API",
    version: "1.0.0",
    description: "Backend Developer Web · SENATI Pucallpa",
  },
  paths: {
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
        tags: ["Nivel 1"],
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
        tags: ["Nivel 2"],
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
  },
};