const prisma = require('../lib/prisma');

exports.listar = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, nombre, categoriaId } = req.query;
    const take = Number(limit);
    const skip = (Number(page) - 1) * take;

    const where = {
      ...(nombre && { nombre: { contains: nombre, mode: "insensitive" } }),
      ...(categoriaId && { categoriaId: Number(categoriaId) }),
    };

    const [data, total] = await Promise.all([
      prisma.producto.findMany({
        where,
        skip,
        take,
        orderBy: { id: "asc" },
        include: { categoria: true },
      }),
      prisma.producto.count({ where }),
    ]);

    res.json({ data, total, page: Number(page), totalPages: Math.ceil(total / take) });
  } catch (err) { next(err); }
};

exports.obtener = async (req, res, next) => {
  try {
    const producto = await prisma.producto.findUnique({
      where: { id: Number(req.params.id) },
      include: { categoria: true },
    });
    if (!producto) {
      return res.status(404).json({ error: "No encontrado" });
    }
    res.json(producto);
  } catch (err) { next(err); }
};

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

