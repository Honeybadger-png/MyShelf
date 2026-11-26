import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../../../generated/prisma/client.js";
import bcrypt from "bcrypt"
import pg from "pg";

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new pg.Pool({connectionString});

const adapter = new PrismaPg(pool);
const baseClient = new PrismaClient({adapter})

export const prisma = baseClient.$extends({
    model:{
        user:{
            async verifyPassword(password:string,hash:string){
                return bcrypt.compare(password,hash);
            }
        }
    }
})

export type ExtendedPrismaClient = typeof prisma;
export default prisma;

