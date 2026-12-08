import "dotenv/config";
import mongoose from "mongoose";
import app from "./server/express.js";
import express from "express";
import path from "path";

import contactRoutes from "./server/routes/contactRoutes.js";
import projectRoutes from "./server/routes/projectRoutes.js";
import educationRoutes from "./server/routes/educationRoutes.js";
import userRoutes from "./server/routes/userRoutes.js";
import authRoutes from "./server/routes/authRoutes.js";

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((error) => console.log("MongoDB connection failed:", error.message));

app.use(express.json());

app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", educationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

app.use("/api", (req, res) => {
    res.status(404).json({ message: "API route not found" });
});

app.use(express.static(path.resolve("client/build")));

app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve("client/build/index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server running on port " + PORT);
});