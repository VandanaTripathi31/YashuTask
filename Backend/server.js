import express from "express";
import dotenv from "dotenv";
import { testDBConnection } from "./db.js";
import upload from "./routes/upload.js";
import router from "./routes/routes.js";
import cors from "cors"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/upload", upload);
app.use("/data", router);
app.listen(PORT, () => {
  console.log(`App running at ${PORT}`);
});

testDBConnection();
