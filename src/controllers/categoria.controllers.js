const prisma = require('../lib/prisma');

exports.Listar = async (req, res) => {
  try {
    const categorias = await prisma.categoria.findMany();
    res.json(categorias);
  }
  catch (error) {
    res.status(500).json({ error: 'Error al obtener las categorías' });
  }
};

exports.obtenerCategoria = async (req, res) => {
  try {
    const categoria = await prisma.categoria.findUnique({
      where: { id: Number(req.params.id) },
      include: { productos: true },
    });
    if (!categoria) {
      return res.status(404).json({ error: "No encontrado" });
    }
    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la categoría' });
  }
};

//CREAR
//ELIMINAR
//ACTUALIZAR
