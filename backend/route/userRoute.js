import { login, logout, register } from "../controller/userController.js";
import express from "express";
import { upload } from "../middleware/upload.js";
import { userMiddleware } from "../middleware/userMiddleware.js";
import {
  userValidate,
  userValidationSchema,
} from "../validators/userValidation.js";

const userRoute = express.Router();
userRoute.post(
  "/register",
  upload.single("picture"),
  userValidate(userValidationSchema),
  register,
);
userRoute.post("/login", login);
userRoute.delete("/logout", userMiddleware, logout);

export default userRoute;
