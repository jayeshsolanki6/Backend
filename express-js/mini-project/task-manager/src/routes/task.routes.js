import {Router} from 'express'
import { authMiddleware } from '../middleware/auth.middleware.js'
import {getAllTask , createTask} from '../controller/task.controller.js'

const router = Router()

router.get("/", authMiddleware, getAllTask)
router.post("/", authMiddleware, createTask)

export default router