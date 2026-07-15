import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import type { CustomTokenPayload } from "../types/express.js"


const requireAuth = (req:Request,res:Response,next:NextFunction) => {
    const token = req.cookies.token 
    const secret = process.env.JWT_SECRET || 'default'

    if(!secret) {
        console.error("Critical: JWT_SECRET is missing from environment variables.")
        return res.status(500).json({message:"Internal Server Error"});
    }


    if(!token) {
        return res.status(401).json({error:"Access denied. Please log in"})
    }

    try {
        const decoded = jwt.verify(token,secret) as CustomTokenPayload

        req.user = decoded

        next();
    } catch (error) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}

export default requireAuth