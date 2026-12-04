const validar = (schema) => (req, res, next) => {
  const resultado = schema.safeParse(req.body);

  if (!resultado.success) {
    return res.status(400).json({ errores: resultado.error.issues });
  }

  req.body = resultado.data;
  next();
};

module.exports = { validar };
