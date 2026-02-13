import { downloadCleanDataExcel } from "../service/apiservice";

export default function DownloadButton() {
  return (
    <div className="flex justify-end">
      <button
        onClick={downloadCleanDataExcel}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg 
                   bg-green-600 text-white font-semibold 
                   hover:bg-green-700 active:bg-green-800
                   transition duration-200 shadow-sm"
      >
        {/* Download Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"
          />
        </svg>

        Download Clean Data (Excel)
      </button>
    </div>
  );
}
