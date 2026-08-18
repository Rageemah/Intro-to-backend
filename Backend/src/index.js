import dotenv from "dotenv";
import app from "./app.js"
import  connectDB  from "./config/database.js"

// loads environment variables from .env file
dotenv.config({
    path: "./.env"
});

const startServer = async ()=>{

    try{
        await connectDB(); //connects to the database
        app.on("Error",(error) =>{
            console.log("Error", error);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        });
    }
    catch(error){
        console.error("Error starting server:", error);
    }
}

startServer();