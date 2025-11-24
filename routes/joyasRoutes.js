import express from 'express'
import { getJoyas, getJoyasFiltros } from '../src/controllers/joyasController.js'
import reportarConsulta from '../middlewares/logger.js'

const router = express.Router()

router.get('/', reportarConsulta, getJoyas)
router.get('/filtros', reportarConsulta, getJoyasFiltros)

export default router