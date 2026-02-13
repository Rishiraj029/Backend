import { Router } from "express";
import { addComment, getVideoComment, updateComment, deleteComment } from "../controllers/comment.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

// Add a comment to a video
router.post("/add", verifyJWT, addComment);

// Get comments for a video
router.get("/video/:videoId", getVideoComment);

// Update a comment
router.patch("/:commentId", verifyJWT, updateComment);

// Delete a comment
router.delete("/:commentId", verifyJWT, deleteComment);

export default router;
