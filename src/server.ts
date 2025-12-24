import express, { Application, Request, Response } from "express";
import cors from "cors";
import cityRoutes from "./routes/cityRoutes";

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api", cityRoutes);

// Health check endpoint
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "City CRUD API is running!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
