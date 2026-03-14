import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongoose Successfully connected")

    } catch (error){
          console.error(`Error: ${error.message}`)
        process.exit(1)
    }
}

export{connectDB}