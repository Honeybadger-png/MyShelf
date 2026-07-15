import type { Request,Response, NextFunction} from 'express';
import { jest, describe, beforeEach, it, expect } from '@jest/globals';
import requireAuth from '../../src/middlewares/require-auth.middleware.js';
jest.mock("jsonwebtoken");

describe("require Auth middleware", () => {
    let mockRequest: Partial<Request>;
    let mockResponse: Response;
    let nextFunction: NextFunction = jest.fn();

    beforeEach(()=> {
        mockRequest = {
            cookies:{}
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        }
        mockResponse = res as unknown as Response;
        jest.clearAllMocks();
    })

    it("should return 401 if no jwt cookie is present", ()=>{
        requireAuth(mockRequest as Request, mockResponse as Response, nextFunction);

        expect(mockResponse.status).toHaveBeenCalledWith(401);
        expect(mockResponse.json).toHaveBeenCalledWith({
            error: "Access denied. Please log in"
        })
        expect(nextFunction).not.toHaveBeenCalled();
    })
})