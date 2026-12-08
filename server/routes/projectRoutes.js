import express from "express";
import {
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject,
    deleteAllProjects
} from "../controllers/projectController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getProjects);
router.get("/:id", getProject);

router.use(adminMiddleware);

router.post("/", createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);
router.delete("/", deleteAllProjects);

export default router;