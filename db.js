import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config();
console.log(process.env.MONGODB_URI);
const myConnection = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected : ${conn.connection.host}`);
    }
    catch(err){
        console.log("Error occured",err.message);
    }
}

export default myConnection;