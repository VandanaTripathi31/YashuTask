import xlsx from "xlsx";
import { insertData } from "../Models/datamodels.js";

export const handleUpload = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const workbook = xlsx.readFile(req.file.path);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

    const hCodes = data[0].slice(1);
    const cleanData = [];

    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const yCode = row[0];

      if (!yCode) continue;

      for (let j = 1; j <= hCodes.length; j++) {
        const cellValue = row[j];

        if (
          cellValue !== undefined &&
          cellValue !== null &&
          cellValue !== "" &&
          !isNaN(cellValue) &&
          Number(cellValue) > 0
        ) {
          cleanData.push({
            y_code: yCode,
            h_code: hCodes[j - 1],
            qty: Number(cellValue),
          });
        }
      }
    }

    if (cleanData.length === 0) {
      return res.status(400).json({ message: "No valid quantity found" });
    }

    await insertData(cleanData);

    res.status(200).json({
      message: "Upload successful",
      recordsInserted: cleanData.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Upload failed" });
  }
};
