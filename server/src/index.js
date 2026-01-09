import  dotenv from "dotenv";
import express from "express";
import authRouter from "./routes/auth.route.js";
import notesRouter from "./routes/notes.route.js";
import { connectDB } from "./utils/db.js";
import cookieParser from 'cookie-parser'
import cors from 'cors';
 
dotenv.config()

const PORT = process.env.PORT || 3000
const app = express();

// Middleware
app.use(express.json());

app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use('/api/user/', authRouter)
app.use('/api/notes/', notesRouter)



// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  connectDB()
});