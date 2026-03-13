import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import translateRoute from "./routes/translate.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", translateRoute);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
