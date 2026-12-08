import express from "express";
import {
    getEducations,
    getEducation,
    createEducation,
    updateEducation,
    deleteEducation,
    deleteAllEducations
} from "../controllers/educationController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getEducations);
router.get("/:id", getEducation);

router.use(adminMiddleware);

router.post("/", createEducation);
router.put("/:id", updateEducation);
router.delete("/:id", deleteEducation);
router.delete("/", deleteAllEducations);

export default router;