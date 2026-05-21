import express from "express";
import { createServer } from "node:http";
import cors from "cors";
import mongoose from "mongoose";

import userRoutes from "./routes/users.routes.js";
import connectToSocket from "./controllers/socketManager.js";

const app = express();

// ================= PORT =================
app.set("port", process.env.PORT || 8000);

// ================= MIDDLEWARE =================
app.use(cors());

app.use(express.json({ limit: "40kb" }));

app.use(
  express.urlencoded({
    limit: "40kb",
    extended: true,
  })
);

// ================= ROUTES =================
app.use("/api/v1/users", userRoutes);

app.get("/home", (req, res) => {
  res.json({
    message: "Hello",
    name: "Prahlad",
  });
});

// ================= HTTP SERVER =================
const server = createServer(app);

// ================= SOCKET.IO =================
connectToSocket(server);

// ================= MONGODB CONNECTION =================
mongoose
  .connect(
    "mongodb+srv://prahladku39:Laptop%4062032@zoomclonecluster0.t8uphxp.mongodb.net/zoomclone?retryWrites=true&w=majority&appName=ZoomCloneCluster0"
  )
  .then(() => {
    console.log("MongoDB Connected");

    server.listen(app.get("port"), () => {
      console.log(
        `Server is running on port ${app.get("port")}`
      );
    });
  })
  .catch((err) => {
    console.log("MongoDB Error:", err);
  });