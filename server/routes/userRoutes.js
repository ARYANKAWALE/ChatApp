import express from "express";
import { signup,login,updateProfile } from "../controllers/UserController.js";
import { protectRoute, checkAuth } from "../middleware/auth.js";
const userRouter = express.Router();

userRouter.post("/signup",signup);
userRouter.post("/login",login);
userRouter.put("/updateProfile",protectRoute,updateProfile);
userRouter.get("/checkAuth",protectRoute,checkAuth);

export default userRouter;