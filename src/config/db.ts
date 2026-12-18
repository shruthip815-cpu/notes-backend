import mongoose from "mongoose";
import ENV from "./env.js";

export async function connectToDB():Promise<void|never>{
    try {
        await mongoose.connect(ENV.MONGO_URI)
        console.log("Conneted to DB")
    } catch (error) {
        console.error("failed to connect")
        process.exit(1)
    }
} 