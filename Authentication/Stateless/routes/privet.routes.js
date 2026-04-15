import { Router } from "express";

import { authenticationToken } from "../middleware/auth.middleware.js";

const router = Router()

router.get("/", authenticationToken, (req, res)=>{
    res.status(200).send({
            success : false,
            message : "You ARe in PRIvet rouTE..!!@@",
            user : req.user
        })
})

export default router;