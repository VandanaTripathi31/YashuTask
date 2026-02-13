import express from "express";
import multer from "multer";
import { handleUpload } from "../controller/uploadcontroller.js";
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

router.post("/file", upload.single("file"), handleUpload);

export default router;
