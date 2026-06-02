import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";
import chatRoutes from "./routes/chatRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();
// DATABASE
connectDB();

// RATE LIMIT
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,

  message: {
    success: false,
    message: "Too many requests, try again later.",
  },
});

// MIDDLEWARE
app.use(cors());

app.use(express.json({ limit: "10kb" }));

app.use(helmet());

app.use(morgan("dev"));

app.use(limiter);

// ROUTES
app.use("/api/chat", chatRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

// NOT FOUND ROUTE
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// GLOBAL ERROR HANDLER
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});