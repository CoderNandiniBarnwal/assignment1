//userMiddleware.js

import jwt from "jsonwebtoken";
import userSchema from "../model/userSchema.js";
import sessionSchema from "../model/sessionSchema.js";

export const userMiddleware = async (req, res, next) => {
  try {
    const userHeader = req.headers.userorization;
    if (!userHeader || !userHeader.startsWith("Bearer")) {
      return res.status(400).json({
        success: false,
        message: "Token expired or invalid",
      });
    } else {
      const token = userHeader.split(" ")[1];
      jwt.verify(token, process.env.secretKey, async (err, decoded) => {
        if (err) {
          if (err.name === "TokenExpiredError") {
            return res.status(400).json({
              success: false,
              message: "Token expired",
            });
          }
          return res.status(400).json({
            success: false,
            message: "Token invalid",
          });
        } else {
          const { id } = decoded;
          const user = await userSchema.findById(id);

          if (!user) {
            return res.status(404).json({
              success: false,
              message: "User not found",
            });
          }

          const existing = await sessionSchema.findOne({ userId: req.userId });

          if (existing) {
            await sessionSchema.findOneAndDelete({ userId: req.userId });
          }

          user.isLogin = false; // ye hamesha update ho
          await user.save();

          return res.status(200).json({
            success: true,
            message: "User Logout",
          });
        }
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
