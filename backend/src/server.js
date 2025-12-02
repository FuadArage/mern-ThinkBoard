// const express = require("express")
import express from "express";
import cors from "cors";
import notesRoutes from "./routes/noteRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import ratelimiter from "./middleware/rateLimiter.js";
import path from "path";
dotenv.config();

const app = express();
const __dirname = path.resolve();
//middleware

app.use(cors());

app.use(express.json());
app.use(ratelimiter);

////
app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

const PORT = process.env.PORT || 5001;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("🚀 Server started on PORT:", PORT);
  });
});
