import express from "express";
import type { Request, Response } from "express";
import AuthRoutes from "./routes/auth.routes.js"
import BookRoutes from './routes/books.routes.js'
import cookieParser from 'cookie-parser';

const app = express()
const port = process.env.PORT || 3000;

app.use(express.json())
app.use(cookieParser())

app.get("/", (req: Request,res: Response) => {
    res.send("Hello Typescript is here")
})

app.use("/",AuthRoutes);
app.use("/",BookRoutes);

export default app;