import jwt from "jsonwebtoken"


const UserAuth = async (req, res, next) => {

    try {


        const { token } = req.cookies;



        if (!token) {

            return res.json({ success: false, message: "Not Authorized Login Agin" })





        }


        const token_decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (token_decoded.id) {


            req.body.userId = token_decoded.id

        } else {
            return res.json({ success: false, message: "not authorized login again" })
        }


        next();


    } catch (error) {
        res.json({ success: false, message: error.message });
    }



}


export default UserAuth;