import { Router } from "express";
import requireAuth from "../middlewares/require-auth.middleware.js";
import { AddBook } from "../controllers/book.controller.js";

const router:Router = Router()

router.post("/api/book",requireAuth,AddBook)

export default router