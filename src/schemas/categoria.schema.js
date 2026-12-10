//Validacion de datos para la entidad Categoria
const { z } = require("zod");

const categoriaSchema = z.object({
      categoriaId: z.number().int().positive().optional(),
      nombre: z.string().trim().min(3, "Mínimo 3 caracteres"),
      descripcion: z.string().trim().optional(),
});

module.exports = { categoriaSchema };