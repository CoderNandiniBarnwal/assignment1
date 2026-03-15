import express from "express";
console.log("Content routes loaded");
import {
  publicContent,
  userContent,
  adminContent,
} from "../controller/contentController.js";

import { userMiddleware } from "../middleware/userMiddleware.js";
import { roleMiddleware } from "../middleware/roleMiddleware.js";

const contentRouter = express.Router();

contentRouter.get("/public", publicContent);

contentRouter.get("/user", userMiddleware, userContent);

contentRouter.get(
  "/admin",
  userMiddleware,
  roleMiddleware("admin"),
  adminContent,
);

export default contentRouter;
