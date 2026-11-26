import { Request, Response } from "express";
import {prisma} from "../lib/prisma.js";

export const getCustomers = async (req: Request , response: Response): Promise<void> => {
    try {
        const customers = await prisma.customers.findMany()
    } catch (error) {
        
    }
};