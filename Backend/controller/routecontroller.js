import {
  getAllcleanData,
  getHCodeReport,
  getycodereport,
} from "../Models/datamodels.js";
import xlsx from "xlsx";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const listData = async (req, res) => {
  try {
    const data = await getAllcleanData();
    res.status(200).json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: "Failed to fetch data" });
  }
};

export const Ycodereport = async (req, res) => {
  try {
    const data = await getycodereport();
    res.status(200).json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: " Failed to fetch y code data" });
  }
};

export const hcodereport = async (req, res) => {
  try {
    const data = await getHCodeReport();
    res.status(200).json(data);
  } catch (error) {
    console.error("Fetch error:", error);
    res.status(500).json({ message: "Failed to fetch h code data" });
  }
};


export const downloadCleanDataExcel = async (req, res) => {
  try {
    const data = await getAllcleanData();

    if (data.length === 0) {
      return res.status(400).json({ message: "No data to export" });
    }

    const worksheet = xlsx.utils.json_to_sheet(data);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, "CleanData");

    const filePath = path.join(__dirname, "..", "uploads", "clean_data.xlsx");

    xlsx.writeFile(workbook, filePath);

    res.download(filePath, "clean_data.xlsx", (err) => {
      if (err) console.error(err);
      fs.unlinkSync(filePath);
    });
  } catch (error) {
    console.error("Download Excel error:", error);
    res.status(500).json({ message: "Failed to download Excel" });
  }
};