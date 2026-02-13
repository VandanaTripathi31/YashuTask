import {
  downloadCleanDataExcel,
  hcodereport,
  listData,
  Ycodereport,
} from "../controller/routecontroller.js";
import express from "express";
const router = express.Router();

router.get("/list", listData);
router.get("/report/y-code", Ycodereport);
router.get("/report/h-code", hcodereport);
router.get("/download", downloadCleanDataExcel);

export default router;
