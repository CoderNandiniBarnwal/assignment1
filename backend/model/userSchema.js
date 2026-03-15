import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
    isLogin: {
      type: Boolean,
      default: false,
    },

    token: {
      type: String,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("aUser", userSchema);
