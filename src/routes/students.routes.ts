import { Router } from "express";
import {
    createStudent,
    deleteStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
} from "../controllers/students.controller";
import { validateStudent } from "../middlewares/validate-student.middleware";

const router = Router();

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", validateStudent, createStudent);
router.put("/:id", validateStudent, updateStudent);
router.delete("/:id", deleteStudent);

export default router;
