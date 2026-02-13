import { useEffect, useState } from "react";
import { fetchCleanData } from "../service/apiservice";

export default function DataTable({ refresh }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchCleanData().then((response) => setData(response.data));
  }, [refresh]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Clean Uploaded Data</h2>

      <div className="overflow-x-auto  border-gray-600 rounded-lg">
        <table className="min-w-full border text-bold">
          <thead className="bg-slate-800/70 text-slate-400 font-bold">
            <tr
              className="transition-all duration-200 hover:bg-slate-800/50 hover:scale-[1.005]"
            >
              <th className="px-4 py-3">Y Code</th>
              <th className="px-4 py-3">H Code</th>
              <th className="px-4 py-3 ">Qty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {data.map((row, i) => (
              <tr
                key={i}
                className="hover:bg-slate-800/40 transition text-center"
              >
                <td className="px-4 py-2 font-medium">{row.y_code}</td>
                <td className="px-4 py-2 ">{row.h_code}</td>
                <td className="px-4 py-2  font-semibold text-indigo-400">
                  {row.qty}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
