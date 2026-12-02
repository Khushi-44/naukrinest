import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import {connectDB} from "./config/db.js";
import authRoutes from "./routes/auth.route.js";
import applicationRoutes from "./routes/application.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;


app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/api/health", (req,res) => {
    res.status(200).json({status: "ok", app: "NaukriNest"});
});

app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});