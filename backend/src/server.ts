import http from "http";
import express, { Response } from "express";
import { Request } from "express";
import { Server } from "socket.io";
import cookieParser from "cookie-parser";
import "dotenv/config";

import { connectDB } from "../utils/db";
import app from "./app";
import redis from "./config/redis";

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT;
const httpServer = http.createServer(app);

app.use("/api/health", (req: Request, res: Response) => {
  return res.json({
    status: "success",
    message: "Server is running",
  });
});

//socket

const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true,
  },
});

//http server
const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    await redis.connect();
    console.log("Redis connected successfully.");
    httpServer.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exitCode = 1;
  }
};

void startServer();
