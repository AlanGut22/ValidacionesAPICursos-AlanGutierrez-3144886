import { z } from "zod";
import { Request, Response, NextFunction } from "express";

export const validateCourse = (req: Request, res: Response, next: NextFunction) => {
	const courseValidator = z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		capacity: z.number().positive()
	});

	const result = courseValidator.safeParse(req.body);

	if (!result.success) {
		return res.status(400).json(result.error.issues);
	}

	req.body = result.data;
	next();
}