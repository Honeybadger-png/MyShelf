import type {Request, Response} from "express"
import { CreateMyBookSchema, type CreateMyBookDto } from '@shelf/shared-schemas';
import jwt from 'jsonwebtoken'
import prisma from "../core/db/prisma-client.js"


export const AddBook = async(req: Request<{},{},CreateMyBookDto>,res: Response) => {
    const bookData : CreateMyBookDto = req.body
    const userID = req.user?.userId;


    try {


        res.status(201).json({message:"success"})
    } catch (error:any) {
        res.status(500).json({msg:"Internel Server Error",error:error.message})
    }
}