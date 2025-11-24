import { obtenerJoyas, obtenerJoyasPorFiltros } from '../models/joyasModel.js'

const prepararHATEOAS = (joyas) => {
    const results = joyas.map((j) => {
        return {
            name: j.nombre,
            href: `/joyas/joya/${j.id}`,
        }
    })


    const totalJoyas = joyas.length
    const stockTotal = joyas.reduce((acumulador, valorActual) => acumulador + valorActual.stock, 0)

    return {
        totalJoyas,
        stockTotal,
        results,
    }
}

const getJoyas = async (req, res) => {
    try {
        const queryStrings = req.query
        const joyas = await obtenerJoyas(queryStrings)
        
        
        const HATEOAS = prepararHATEOAS(joyas)
        res.json(HATEOAS)

    } catch (error) {
        console.error("Error al obtener joyas:", error)
        res.status(500).json({ error: "Error interno del servidor" })
    }
}

const getJoyasFiltros = async (req, res) => {
    try {
        const queryStrings = req.query
        const joyas = await obtenerJoyasPorFiltros(queryStrings)
        res.json(joyas)

    } catch (error) {
        console.error("Error al filtrar joyas:", error)
        res.status(500).json({ error: "Error interno del servidor al filtrar" })
    }
}

export { getJoyas, getJoyasFiltros }