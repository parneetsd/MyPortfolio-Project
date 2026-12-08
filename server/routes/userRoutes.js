import express from "express";
import {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", createUser);

router.use(authMiddleware);

router.get("/profile", (req, res) => {
    req.params.id = req.user.id;
    return getUser(req, res);
});

router.put("/profile", (req, res) => {
    req.params.id = req.user.id;
    return updateUser(req, res);
});

router.use(adminMiddleware);

router.get("/", getUsers);
router.get("/:id", getUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;