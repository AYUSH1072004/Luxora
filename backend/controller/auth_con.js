import AuthModel from "../models/auth_schema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const userExists = await AuthModel.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashpassword = await bcrypt.hash(password, 10)

        const newUser = await AuthModel.create({ name, email, password: hashpassword });
        await newUser.save();

        const Token = newUser.generateToken();
        res.cookie("token", Token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days  
        });

        res.status(201).json({
            message: "User registered successfully",
            userId: newUser._id.toString(),
        });
    } catch (error) {
        console.error("not register", error);
        res.status(500).json({ message: "Server error" });
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userExists = await AuthModel.findOne({ email });

        if (!userExists) {
            return res.status(400).json({ message: "User not fond" });
        }
        const isMatch = await bcrypt.compare(password, userExists.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const Token = userExists.generateToken();

        res.cookie("token", Token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days  
        });

        res.status(201).json({
            message: "User login successfully",
            userId: userExists._id.toString(),
        });
    } catch (error) {
        console.error("not register", error);
        res.status(500).json({ message: "Server error" });
    }
}

const check_auth = async (req, res) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Not authorized" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        res.json({ user: decoded });
    } catch (error) {
        console.error("CheckAuth error:", error);
        res.status(401).json({ msg: "Invalid token" });
    }
}


const user = async (req, res) => {
    try {
        const userData = req.user;
        console.log(userData);
        return res.status(200).json({ msg: userData });
    } catch (error) {
        console.log(`error from the user route ${error}`);
    }
}

export default { register, login, check_auth, user };