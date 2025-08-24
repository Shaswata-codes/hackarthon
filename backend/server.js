import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import todoRouter from "./routes/todo.routes.js";
const app=express();
const port=process.env.PORT;
connectDB();
const allowedOrigins=["http://localhost:5173","http://localhost:8080"]
app.use(express.json());
app.use(cors({origin:allowedOrigins,credentials: true}));
app.use(cookieParser());
app.get("/",(req,res)=>{
    res.send("Welcome to the MERN Server!");
});
app.use("/api/auth",authRouter);
app.use("/api/todo",todoRouter);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "models/gemini-1.5-flash"
});

const chat = model.startChat();

app.post("/api/chat", async (req, res) => {
  try {
    const userMessage = req.body.userMessage;
    const result = await chat.sendMessage(userMessage);

    res.json({
      reply: result.response.text()
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})