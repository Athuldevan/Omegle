import "dotenv/config";
import express from "express";
import { connectDB } from "../config/db";

const app = express();
const PORT = process.env.PORT || 4000;
app.listen(4000, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();

});
