import mongoose from "mongoose";
import { ENV } from "./ENV.js";

export async function connectToDatabase(): Promise<void> {
  await mongoose.connect(ENV.MONGODB_URI);
}
