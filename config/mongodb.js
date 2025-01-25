import mongoose from "mongoose";
import { MONGODB_NAME } from "../utils/mongoname.js";


const connectDb = async () => {
    try {


        mongoose.connection.on('connected', () => {
            console.log("DB is connected")
        })

        await mongoose.connect(`${process.env.MONGODB_URI} /n ${MONGODB_NAME} `)



    } catch (error) {


        console.log(error, "DB is not connected")





    }
}


export default connectDb;