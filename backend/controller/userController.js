//userController.js

import jwt from "jsonwebtoken";
import userSchema from "../model/userSchema.js";
import bcrypt from "bcrypt";
import sessionSchema from "../model/sessionSchema.js";

export const register = async (req, res) => {
  try {
    const { userName, email, password, role } = req.body;

    if (req.file) {
      const allowTypes = ["image/jpeg", "image/png", "image/svg+xml"];
      if (!allowTypes.includes(req.file.mimetype)) {
        return res.status(400).json({
          success: false,
          message: "Type missmatch",
        });
      }
    }
    const imgUrl = `http://localhost:8001/user/${req.file.filename}`;

    const existingEmail = await userSchema.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already existing",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await userSchema.create({
      userName,
      email,
      password: hashPassword,
      role,
      picture: imgUrl,
    });

    const token = jwt.sign({ id: user._id }, process.env.secretKey, {
      expiresIn: "30m",
    });

    user.token = token;
    await user.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userSchema.findOne({ email: email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Unauthorised user",
      });
    }

    const passwordCheck = await bcrypt.compare(password, user.password);
    if (!passwordCheck) {
      return res.status(400).json({
        success: false,
        message: "password missmatch",
      });
    }

    if (passwordCheck) {
      await sessionSchema.findOneAndDelete({ userId: user._id });
      await sessionSchema.create({ userId: user._id });

      const accessToken = jwt.sign(
        { id: user._id, role: user.role },
        process.env.secretKey,
        {
          expiresIn: "30days",
        },
      );
      const refreshToken = jwt.sign(
        { id: user._id, role: user.role },
        process.env.secretKey,
        {
          expiresIn: "10days",
        },
      );
      user.isLogin = true;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "User login successfully",
        data: user,
        accessToken: accessToken,
        refreshToken: refreshToken,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Complete verification first then login",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const logout = async (req, res) => {
  console.log(req.userId);
  try {
    const existing = await sessionSchema.findOne({ userId: req.userId });
    const user = await userSchema.findById(req.userId);

    if (existing) {
      await sessionSchema.findOneAndDelete({ userId: req.userId });

      user.isLogin = false;
      await user.save();

      return res.status(200).json({
        success: true,
        message: "User Logout",
        data: user,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "User has no session",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
