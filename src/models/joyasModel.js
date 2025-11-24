import pool from '../../db/config.js'
import format from 'pg-format'

const obtenerJoyas = async ({ limits = 10, page = 1, order_by = "id_ASC" }) => {
    const [campo, direccion] = order_by.split("_")

    const offset = (page - 1) * limits

    const querySQL = format('SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s', campo, direccion, limits, offset)

    const { rows: joyas } = await pool.query(querySQL)
    return joyas
};

const obtenerJoyasPorFiltros = async ({ precio_max, precio_min, categoria, metal }) => {
    let filtros = []
    let values = []


    const agregarFiltro = (campo, comparador, valor) => {
        values.push(valor)
        const posicion = values.length
        filtros.push(`${campo} ${comparador} $${posicion}`)
    }

    if (precio_max) agregarFiltro('precio', '<=', precio_max)
    if (precio_min) agregarFiltro('precio', '>=', precio_min)
    if (categoria) agregarFiltro('categoria', '=', categoria)
    if (metal) agregarFiltro('metal', '=', metal)

    let querySQL = "SELECT * FROM inventario"


    if (filtros.length > 0) {
        filtros = filtros.join(" AND ")
        querySQL += ` WHERE ${filtros}`
    }


    const { rows: joyas } = await pool.query(querySQL, values)
    return joyas
}

export { obtenerJoyas, obtenerJoyasPorFiltros }