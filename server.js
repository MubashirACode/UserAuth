import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDb from "./config/mongodb.js";
import UserRouter from "./routes/authRoutes.js";
import GetuserRouter from "./routes/getuser.controller.js";

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Connect to MongoDB
connectDb().catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1); // Exit process if the DB connection fails
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data
app.use(cookieParser());

const allowedorigen = ['http://localhost:5173']

app.use(cors({
    origin: allowedorigen, // Replace with your frontend URL in production, e.g., 'http://example.com'
    credentials: true,
}));

// Root Route
app.get("/", (req, res) => {
    res.json("Server Noor is running");
});

// Routes
app.use('/api/user', UserRouter);


app.use('/api/get', GetuserRouter)

// Start the server
app.listen(port, () => {
    console.log(`Server Noor is running on port ${port}`);
});
