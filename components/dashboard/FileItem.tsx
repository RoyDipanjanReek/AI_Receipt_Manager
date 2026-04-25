import { FileText } from "lucide-react";

type FileItemProps = {
  fileName: string;
  fileSize: string;
  progress: number;
  status: "queued" | "uploading" | "uploaded" | "error";
  errorMessage?: string;
};

export function FileItem({ fileName, fileSize, progress, status, errorMessage }: FileItemProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 truncate text-sm font-medium text-slate-800">
          <FileText className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span className="truncate">{fileName}</span>
        </p>
        <span className="text-xs text-slate-500">{fileSize}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-slate-200">
        <div className="h-2 rounded-full bg-emerald-600 transition-all duration-200" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {status === "error" && errorMessage ? errorMessage : status === "uploaded" ? "Uploaded" : status === "uploading" ? "Uploading..." : "Queued"}
      </p>
    </div>
  );
}
