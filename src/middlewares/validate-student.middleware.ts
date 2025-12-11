import { z } from "zod";
import { Request, Response, NextFunction } from "express";


export const validateStudent = (req: Request, res: Response, next: NextFunction) => {
	const studentValidator = z.object({
		firstName: z.string().min(1),
		lastName: z.string().min(1),
		email: z.string().email()
	});

	const result = studentValidator.safeParse(req.body);

	if (!result.success) {
		return res.status(400).json(result.error.issues);
	}

	req.body = result.data;
	next();
}