import { useState } from "react";
import UploadExcel from "./components/UploadExcel";
import DataTable from "./components/DataTable";
import YCodeReport from "./components/YcodeReport";
import HCodeReport from "./components/HcodeReport";
import DownloadButton from "./components/DownloadExcel";

function Card({ children, className = "" }) {
  return (
    <div
      className={`
        rounded-2xl 
        bg-slate-900/70 
        border border-slate-800 
        backdrop-blur-xl 
        shadow-lg 
        p-6
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-2xl
        hover:border-slate-700
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br 
                    from-slate-950 via-slate-900 to-slate-950 
                    text-slate-200 p-6">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Data Analytics Dashboard
          </h1>
          <p className="text-slate-400 text-sm">
            Excel ingestion • Clean data • Reports
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto space-y-8">
        <Card>
          <UploadExcel onUploadSuccess={() => setRefresh(!refresh)} />
        </Card>

        <Card>
          <DataTable refresh={refresh} />
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <YCodeReport />
          </Card>
          <Card>
            <HCodeReport />
          </Card>
        </div>

        <Card className="flex justify-end">
          <DownloadButton />
        </Card>
      </div>
    </div>
  );
}
