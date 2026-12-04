const validar = (schema) => (req, res, next) => {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    const detalles = resultado.error.issues.map((issue) => ({
      campo: issue.path.join("."),
      mensaje: issue.message,
    }));
    return res.status(400).json({ error: "Datos inválidos", detalles });
  }

  req.body = resultado.data;
  next();
};

module.exports = validar;
