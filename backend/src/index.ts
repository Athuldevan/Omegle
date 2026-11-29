import "dotenv/config";
import express, { Response } from "express";
import { Request } from "express";
import { connectDB } from "../utils/db";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 4000;

app.use("/api/health", (req: Request, res: Response) => {
  return res.json({
    status: "success",
    message: "Server is running",
  });
});
app.listen(4000, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
