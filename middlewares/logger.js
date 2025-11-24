const reportarConsulta = (req, res, next) => {
  const url = req.url
  const metodo = req.method
  console.log(`📝 Consulta recibida: Ruta [${url}] - Método [${metodo}]`)
  next()
}

export default reportarConsulta