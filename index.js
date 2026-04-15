import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoute.js";
import cors from "cors";

dotenv.config({ path: "./.env" }); // load env from server folder

const app = express();
app.use(express.json()); // built-in body parser
app.use(
  cors({
    origin: [
      "https://fullstack-frontend-kappa-eight.vercel.app",
      "https://fullstack-frontend-o0etiiehx-surajkadukar777-5661s-projects.vercel.app",
      "http://localhost:5173",
    ],
  }),
);

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

console.log("MONGO_URL:", MONGOURL); // debug

mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("DB Connected successfully.");
    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  })
  .catch((error) => console.log(error));

app.use("/api", userRoutes);
