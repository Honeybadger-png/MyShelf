import type {Request, Response} from "express"
import jwt from 'jsonwebtoken'
import prisma from "../core/db/prisma-client.js"
import type { CreateMyBookDto } from "../interfaces/book.interface.js";


export const AddBook = async(req: Request<{},{},CreateMyBookDto>,res: Response) => {


    try {
        return res.status(201).json({ message: "success",  });
    } catch (error:any) {
        res.status(500).json({msg:"Internel Server Error",error:error.message})
    }
}