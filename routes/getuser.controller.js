import express from "express";
import UserAuth from "../middlerwares/userauth.middlerwares.js";
import { getUserData } from "../controllers/getuser.controllers.js";



const GetuserRouter = express.Router();

GetuserRouter.get('/data', UserAuth, getUserData)



export default GetuserRouter;