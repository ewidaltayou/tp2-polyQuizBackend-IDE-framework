import express from "express";
import { updateScore, leaderboard } from "../controllers/userController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/score", authMiddleware, updateScore);
router.get("/leaderboard", leaderboard);

export default router;