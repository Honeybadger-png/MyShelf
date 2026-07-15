import { JwtPayload } from "jsonwebtoken";

export interface CustomTokenPayload extends JwtPayload{
    userId: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: CustomTokenPayload
        }
    }
}