import mongoose from "mongoose";
export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI: string | undefined = process.env.MONGO_URI;
    const conn = await mongoose.connect(mongoURI!);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};
