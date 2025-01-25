import express from "express";
import { isAuthenticated, Login, LogOut, Register, resetPassword, sendResetOtp, sendVerifyOPT, verifyEmail } from "../controllers/user.controllers.js";
import UserAuth from "../middlerwares/userauth.middlerwares.js";



const UserRouter = express.Router();



UserRouter.post('/register', Register);
UserRouter.post('/login', Login);
UserRouter.post('/logout', LogOut);



UserRouter.post('/send-verify-otp', UserAuth, sendVerifyOPT)
UserRouter.post('/verify-account', UserAuth, verifyEmail)
UserRouter.get('/is-auth', UserAuth, isAuthenticated)



UserRouter.post('/send-reset-otp', sendResetOtp)
UserRouter.post('/reset-password', resetPassword)



export default UserRouter;