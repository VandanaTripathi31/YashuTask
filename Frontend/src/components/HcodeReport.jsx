import { useEffect, useState } from "react";
import { fetchHCodeReport } from "../service/apiservice";

export default function HCodeReport() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchHCodeReport().then((response) => setData(response.data));
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold  mb-4">H-Code Wise Quantity</h2>

      <div className="space-y-3">
        {data.length > 0 ? (
          data.map((row, index) => (
            <div
              key={index}
              className="flex justify-between items-center 
                bg-slate-800/50 
                border border-slate-700 
                rounded-xl px-4 py-3"
            >
              <span className="font-medium"> {row.h_code}</span>
              <span className="text-indigo-400 font-bold">{row.total_qty}</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">
            No H-Code report data available
          </p>
        )}
      </div>
    </div>
  );
}
