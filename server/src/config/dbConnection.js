import mongoose from 'mongoose';
import { runUSGSIngestion } from "../services/usgsIngestion.js";


const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        const result = await runUSGSIngestion();
        console.log(`MongoDB connected`);
    }
    catch (error){
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};

export default connectDB;