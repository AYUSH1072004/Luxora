import mongoose from "mongoose";

const URL = "mongodb://localhost:27017/radhesyam";

const connectDB = async () => {
    try {
        await mongoose.connect(URL, { useNewUrlParser: true });
        console.log("MongoDB connected");
    } catch (error) {
        console.log("Error:", error.message);
    }
}

export default connectDB;