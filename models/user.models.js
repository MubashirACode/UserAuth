import mongoose from "mongoose";



const UserSchema = new mongoose.Schema({

    name: {
        type: String, required: true
    },


    email: {
        type: String, required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    },

    verifyotp:{
        type:String,
        required:true,
        default:false

    },

    verifyoptExprieAT:{
        type:Number,
        default:0
    },

    isAccountVerified:{
        type:Boolean, default:false
    },


    resetOtp:{
        type:String , 
        default:''
    },

    resetOtpExprieAt:{
        type:Number,
        default:0
    }




}, { timestamps: true })



export const UserModel = mongoose.model("user", UserSchema);