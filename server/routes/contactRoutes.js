import express from "express";
import {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact,
    deleteAllContacts
} from "../controllers/contactController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getContacts);
router.get("/:id", getContact);

router.use(adminMiddleware);

router.post("/", createContact);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);
router.delete("/", deleteAllContacts);

export default router;