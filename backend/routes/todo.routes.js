import express from "express";
import { createTodo, getTodos, deleteTodo } from "../controllers/todoController.js";
import authMiddleware from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/", authMiddleware, createTodo);
router.get("/", authMiddleware, getTodos);
router.delete("/:id", authMiddleware, deleteTodo);

export default router;
