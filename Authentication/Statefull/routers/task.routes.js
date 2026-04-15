import { Router } from 'express'
import { validateSession } from '../middleware/session.middleware.js';
import { addTask, fetchTask, deleteTask } from '../controllers/task.controller.js'

const router = Router();

router.post('/', validateSession, addTask);
router.get('/', validateSession, fetchTask);
router.delete('/:taskID', validateSession, deleteTask)

export default router;