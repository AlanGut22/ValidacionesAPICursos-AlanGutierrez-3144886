import { z } from "zod";
import { Request, Response, NextFunction } from "express";

export const validateEnrollement = (req: Request, res: Response, next: NextFunction) => {
	const enrollementValidator = z.object({
		studentId: z.string().min(1),
		courseId: z.string().min(1)
	});

	const result = enrollementValidator.safeParse(req.body);

	if (!result.success) {
		return res.status(400).json(result.error.issues);
	}

	req.body = result.data;
	next();
}