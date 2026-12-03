require("dotenv/config");
const prisma = require("./src/lib/prisma");

const productos = [
    { nombre: "MichiLaptop Gamer", precio: 1500.00, stock: 10 },
    { nombre: "LaptopXP Gamer", precio: 1200.00, stock: 5 },
    { nombre: "MichiMouse Gamer", precio: 50.00, stock: 20 },
    { nombre: "Monitor LG Gamer", precio: 300.00, stock: 3 },
    { nombre: "MousePadMiu Gamer", precio: 25.00, stock: 50 },
];

async function actualizarPreciosYStock() {
    const resultados = await prisma.$transaction(async (tx) => {
        const existentes = await tx.producto.findMany({
            where: { nombre: { in: productos.map(({ nombre }) => nombre) } },
            select: { nombre: true },
        });
        const nombresExistentes = new Set(existentes.map(({ nombre }) => nombre));
        const faltantes = productos
            .filter(({ nombre }) => !nombresExistentes.has(nombre))
            .map(({ nombre }) => nombre);

        if (faltantes.length > 0) {
            throw new Error(`No se encontraron estos productos: ${faltantes.join(", ")}`);
        }

        const actualizados = [];
        for (const producto of productos) {
            const resultado = await tx.producto.updateMany({
                where: { nombre: producto.nombre },
                data: { precio: producto.precio, stock: producto.stock },
            });
            actualizados.push({ nombre: producto.nombre, cantidad: resultado.count });
        }

        return actualizados;
    });

    for (const resultado of resultados) {
        console.log(`${resultado.nombre}: actualizadas ${resultado.cantidad} fila(s)`);
    }
}

async function main() {
    await actualizarPreciosYStock();
}

main()
    .catch((e) => {
        console.error(e);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());