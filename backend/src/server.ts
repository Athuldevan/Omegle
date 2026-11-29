import "dotenv/config";
import express, { Response } from "express";
import { Request } from "express";
import { connectDB } from "../utils/db";
import app from "./app";


app.use(express.json());
const PORT = process.env.PORT;

app.use("/api/health", (req: Request, res: Response) => {
  return res.json({
    status: "success",
    message: "Server is running",
  });
});

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exitCode = 1;
  }
};

void startServer();
