import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connectInstance = await mongoose.connect(`Connected ${process.env.MONGOOSE_URI}`);
    }
    catch(error){
        console.log("MongoDB connection failed: ", error);
    }

}

// export the connectDB function to be used in other files
export default connectDB;