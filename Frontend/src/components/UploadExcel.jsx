import { useState } from "react";
import { uploadExcel } from "../service/apiservice";

export default function UploadExcel({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an Excel file");
      return;
    }

    setLoading(true);
    const response = await uploadExcel(file);
    setLoading(false);

    alert(response.message || "Upload successful");
    onUploadSuccess();
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Upload Excel File</h2>

      <div className="flex flex-col md:flex-row gap-4">
        <label
          className=" flex-1 cursor-pointer rounded-xl 
    border border-dashed border-slate-700 
    bg-slate-800/40 
    p-6 text-center 
    transition-all duration-300
    hover:border-indigo-500
    hover:bg-slate-800/70
    hover:scale-[1.01]"
        >
          <input
            type="file"
            accept=".xlsx,.xls"
            className="hidden"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <span className="text-gray-600">
            {file ? file.name : "Click to select Excel file"}
          </span>
        </label>

        <button
          onClick={handleUpload}
          disabled={loading}
          className="
    px-6 py-4 rounded-xl 
    bg-indigo-600 
    font-semibold 
    transition-all duration-300
    hover:bg-indigo-700
    hover:shadow-indigo-500/30 hover:shadow-lg
    active:scale-95
  "
        >
          Upload
        </button>
      </div>
    </div>
  );
}
