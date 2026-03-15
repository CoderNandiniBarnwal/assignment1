//server.js

import express from "express";
import dotenv from "dotenv/config";
import cors from "cors";
import { dbConnect } from "./config/dbConnect.js";
import userRoute from "./route/userRoute.js";
import contentRouter from "./route/contentRoute.js";

const port = process.env.port;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/user", userRoute);
app.use("/content", contentRouter);
app.use("/upload", express.static("upload"));

app.get("/test", (req, res) => {
  res.send("Server is working!");
});
dbConnect();

app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
