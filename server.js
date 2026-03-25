import express from "express";
import connectDB from "./database/db.js";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
    credentials: true,
  }),
);

app.use("/api/auth", userRoute);

app.listen(5000, () => {
  connectDB();
  console.log("Server started on port 5000");
});
