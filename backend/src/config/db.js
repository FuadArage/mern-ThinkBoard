import mongoose from "mongoose";
import dotenv from "dotenv"
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
  //  await mongoose.connect("mongodb+srv://fuadarage101_db_user:g9YVjXKwJfHtNFt4@cluster0.1vmkzql.mongodb.net/?appName=Cluster0")
   console.log("mongodb connected successfully!");
  } catch (error) {
    console.error("Error connecting to mongodb:", error);
    process.exit(1);
  }
};
