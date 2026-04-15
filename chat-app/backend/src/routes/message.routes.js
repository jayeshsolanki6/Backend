import {Router} from 'express'

import {protectedRoute} from '../middlewares/auth.middleware.js'


const router = new Router();

router.get("/users", protectedRoute, )
router.get("/:id", protectedRoute, )
router.get("/send/:id", protectedRoute, )

export default router;
