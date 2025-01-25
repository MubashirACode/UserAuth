import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { UserModel } from "../models/user.models.js";
import validator from "validator"
import transport from "../config/nodemalir.js";
import { EMAIL_VERIFY_TEMPLATE, PASSWORD_RESET_TEMPLATE } from "../config/emailTemplates.js";


const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Missing details" });
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Enter a valid email" });
        }

        // Check if the user already exists
        const existingUser = await UserModel.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create the user
        const data = {
            name,
            email,
            password: hashedPassword,
        };

        const newUser = new UserModel(data);
        const user = await newUser.save();

        // Generate a JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "2d" });

        // Set the cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        // Send the welcome email
        const mailOptions = {
            from: process.env.SENDER_EMAIL, // Ensure this is set in your environment variables
            to: email,
            subject: "Welcome to XD_Coding",
            text: `Welcome to XD_Coding! Your account has been created with the email ID ${email}.`,
        };

        await transport.sendMail(mailOptions);

        // Respond with success
        res.status(201).json({ success: true, message: "User registered successfully" });
    } catch (error) {
        console.error("Registration error:", error.message);
        res.status(500).json({ success: false, message: "Registration failed", error: error.message });
    }
};







const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({ success: false, message: "Email and password are required" });
        }

        // Ensure await here for asynchronous operation
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "Invalid email" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.json({ success: false, message: "Invalid password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '2d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
        });

        res.json({ success: true, message: "Login successful" });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Login failed" });
    }
};

const LogOut = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
        });

        return res.json({ success: true, message: "Logged Out" });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Logout failed" });
    }
};





const sendVerifyOPT = async (req, res) => {
    try {


        const { userId } = req.body


        const user = await UserModel.findById(userId);

        if (user.isAccountVerified) {
            return res.json({ success: false, message: "Acount Already verified" })
        }


        const opt = String(Math.floor(100000 + Math.random() * 900000))

        user.verifyotp = opt;
        user.verifyoptExprieAT = Date.now() + 24 * 60 * 60 * 1000


        await user.save()


        const mailoption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: 'Account Verifecation OTP',
            // text: `your OPT is ${opt} . Verfiy your account using this OTP`,
            html:EMAIL_VERIFY_TEMPLATE.replace("{{otp}}" , otp).replace("{{email}}" , user.email)
        }
        await transport.sendMail(mailoption);
        res.json({ success: true, message: 'Verification OTP Sent on Email ' })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }

}




const verifyEmail = async (req, res) => {
    try {
        const { userId, otp } = req.body;

        // Check for missing details
        if (!userId || !otp) {
            return res.status(400).json({ success: false, message: "Missing user ID or OTP" });
        }

        // Find user by ID
        const user = await UserModel.findById(userId);

        // Check if the user exists
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Check if OTP matches
        if (!user.verifyotp || user.verifyotp !== otp) {
            return res.status(400).json({ success: false, message: "Invalid OTP please " });
        }

        // Check if OTP has expired
        if (user.verifyoptExprieAT < Date.now()) {
            return res.status(400).json({ success: false, message: "OTP has expired" });
        }

        // Verify user account
        user.isAccountVerified = true;
        user.verifyotp = true; // Clear the OTP
        user.verifyoptExprieAT = null; // Clear expiry time

        await user.save();

        return res.status(200).json({ success: true, message: "Email verified successfully" });
    } catch (error) {
        console.error("Email verification error:", error.message);
        return res.status(500).json({ success: false, message: "Failed to verify email" });
    }
};





const isAuthenticated = async (req, res) => {
    try {

        return res.json({ success: true })


    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}





const sendResetOtp = async (req, res) => {
    try {
        const { email } = req.body;

        // Validate email input
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        // Check if the user exists
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        // Generate a 6-digit OTP
        const otp = String(Math.floor(100000 + Math.random() * 900000));

        // Set OTP and expiration time
        user.resetOtp = otp;
        user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000; // Expires in 15 minutes

        await user.save();

        // Prepare the email options
        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Password Reset OTP",
            // text: `Your OTP for resetting your password is ${otp}. It is valid for 15 minutes.`,
            html:PASSWORD_RESET_TEMPLATE.replace("{{otp}}" , otp).replace("{{email}}" , user.email)
        };

        // Send the email
        await transport.sendMail(mailOption);

        // Respond to the client
        return res.status(200).json({ success: true, message: "OTP sent to your email" });
    } catch (error) {
        console.error("Error in sendResetOtp:", error.message); // Log the actual error
        return res.status(500).json({ success: false, message: "An error occurred while sending the OTP", error: error.message });
    }
};




const resetPassword = async (req, res) => {
    try {
        const { email, otp, newpassword } = req.body;

        // Validate input
        if (!email || !otp || !newpassword) {
            return res.status(400).json({ success: false, message: 'Email, OTP, and new password are required' });
        }

        // Find the user by email
        const user = await UserModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Validate OTP
        if (!user.resetOtp || user.resetOtp !== otp.trim()) {
            return res.status(400).json({ success: false, message: 'Invalid OTP' });
        }

        // Check if OTP has expired
        if (user.resetOtpExpireAt < Date.now()) {
            return res.status(400).json({ success: false, message: 'OTP has expired' });
        }

        // Hash the new password
        const hashedPassword = await bcrypt.hash(newpassword, 10);

        // Update user's password and reset OTP fields
        user.password = hashedPassword;
        user.resetOtp = ''; // Clear OTP
        user.resetOtpExpireAt = null; // Clear expiration

        // Save the updated user
        await user.save();

        return res.status(200).json({ success: true, message: 'Password reset successfully' });
    } catch (error) {
        console.error("Error in resetPassword:", error.message); // Log the actual error
        return res.status(500).json({ success: false, message: 'An error occurred while resetting the password', error: error.message });
    }
};











export { Register, Login, LogOut, sendVerifyOPT, verifyEmail, isAuthenticated, sendResetOtp  ,resetPassword};
