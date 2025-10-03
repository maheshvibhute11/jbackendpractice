import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// Route import
import userRouter from "./routes/user.routes.js";

const app = express();

// Middlewares
app.use(cors()); // allow all origins for testing
app.use(express.json()); // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse URL-encoded bodies
app.use(cookieParser());
app.use(express.static("public"));

// Routes
app.use("/api/v1/users", userRouter);

export { app };
