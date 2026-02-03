import express from "express";
import cors from "cors";
const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "DSA Instructor Bot Backend is running 🚀" });
});
export default app;
