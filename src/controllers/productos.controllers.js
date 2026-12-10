const prisma = require('../lib/prisma');

exports.crear = async (req, res, next) => {
  try {
    const nuevo = await prisma.producto.create({
      data: req.body,
    });
    res.status(201).json(nuevo);
  } catch (err) {
    if (err.code === "P2003") {
      return res.status(400).json({
        error: "La categoría no existe",
      });
    }
    next(err);
  }

};

exports.actualizar = async (req, res, next) => {
  try {
    const producto = await prisma.producto.update({
      where: { id: Number(req.params.id) },
      data: req.body,
    });
    res.json(producto);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "No encontrado" });
    }
    next(err);
  }
};

exports.eliminar = async (req, res, next) => {
  try {
    await prisma.producto.delete({
      where: { id: Number(req.params.id) },
    });
    res.status(204).end();
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "No encontrado" });
    }
    next(err);
  }
};

