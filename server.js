import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { errorHandler } from "./data/assets.js";
import { connectDB } from "./config/db.js";
dotenv.config();

const app = express();
app.use(cors({origin:process.env.CLINT_URL, credentials:true}));
app.use(cookieParser());
app.use(express.json());
app.use(errorHandler)

connectDB(); // Connect to MongoDB

app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
