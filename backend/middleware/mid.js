import jwt from "jsonwebtoken";
import AuthModel from "../models/auth_schema.js";

const authMiddleware = async (req, res, next) => {
    const authHeader = req.header("Authorization");
    if (!authHeader) {
        return res.status(401).json({ message: "Authorization header missing" });
    }

    let token = authHeader;

    if (authHeader.startsWith("Bearer ")) {
        token = authHeader.replace("Bearer ", "").trim();
    }

    else if (authHeader.startsWith("token ")) {
        token = authHeader.replace("token ", "").trim();
    }

    try {
        const isVarify = jwt.verify(token, process.env.JWT_SECRET);
        const userData = await AuthModel.findOne({ email: isVarify.email }).select({
            password: 0,
        });
        console.log("verify user", userData);
        req.user = userData;
        req.token = authHeader;
        req.userId = userData._id;
        next();
    } catch (error) {
        console.error("Auth middleware error:", error);
        return res.status(401).json({ message: "Unauthorized, invalid token" });
    }

}

export default authMiddleware;