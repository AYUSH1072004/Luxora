import express from "express";
import auth_con from "../controller/auth_con.js";
import authMiddleware from "../middleware/mid.js";

const router = express.Router();

router.post("/register", auth_con.register);
router.post("/login", auth_con.login);
router.get("/checkAuth", auth_con.check_auth);
router.get('/users', authMiddleware, auth_con.user);

export default router;