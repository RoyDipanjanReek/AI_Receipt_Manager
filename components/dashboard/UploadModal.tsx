"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CloudUpload, FolderOpen, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FileItem } from "@/components/dashboard/FileItem";

type UploadModalProps = {
  open: boolean;
  onOpenChange: (next: boolean) => void;
};

type UploadEntry = {
  id: string;
  file: File;
  progress: number;
  status: "queued" | "uploading" | "uploaded" | "error";
  errorMessage?: string;
};

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

export function UploadModal({ open, onOpenChange }: UploadModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<UploadEntry[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = useMemo(() => items.length > 0 && !isSubmitting, [items.length, isSubmitting]);

  function appendFiles(files: FileList | null) {
    if (!files) return;

    const supported = ["image/jpeg", "image/png", "application/pdf"];
    const next: UploadEntry[] = [];
    Array.from(files).forEach((file) => {
      if (!supported.includes(file.type)) return;
      next.push({
        id: `${file.name}-${file.size}-${Date.now()}`,
        file,
        progress: 0,
        status: "queued",
      });
    });

    if (next.length === 0) {
      toast.error("Only JPG, PNG, and PDF files are supported.");
      return;
    }

    setItems((prev) => [...prev, ...next]);
  }

  async function runUploadFlow() {
    if (!canSubmit) return;
    setIsSubmitting(true);

    try {
      // Modal logic: queue files, upload one by one, then extract first successful file.
      const uploaded: Array<{ url: string; mimeType: string }> = [];

      for (const current of items) {
        setItems((prev) => prev.map((entry) => (entry.id === current.id ? { ...entry, status: "uploading", progress: 15 } : entry)));

        const progressTimer = setInterval(() => {
          setItems((prev) =>
            prev.map((entry) =>
              entry.id === current.id && entry.progress < 90 ? { ...entry, progress: entry.progress + 10 } : entry,
            ),
          );
        }, 120);

        try {
          const formData = new FormData();
          formData.append("file", current.file);
          const uploadResponse = await fetch("/api/upload", { method: "POST", body: formData });
          const uploadResult = await uploadResponse.json();
          if (!uploadResponse.ok) throw new Error(uploadResult.error || "Upload failed.");

          uploaded.push({ url: uploadResult.url, mimeType: uploadResult.mimeType });
          setItems((prev) =>
            prev.map((entry) => (entry.id === current.id ? { ...entry, status: "uploaded", progress: 100 } : entry)),
          );
        } catch (error) {
          const message = error instanceof Error ? error.message : "Upload failed.";
          setItems((prev) =>
            prev.map((entry) =>
              entry.id === current.id ? { ...entry, status: "error", progress: 100, errorMessage: message } : entry,
            ),
          );
        } finally {
          clearInterval(progressTimer);
        }
      }

      if (uploaded.length === 0) {
        toast.error("No files were uploaded.");
        return;
      }

      // Upload flow: extract first uploaded receipt and save directly to dashboard.
      const extractResponse = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploaded[0].url, mimeType: uploaded[0].mimeType }),
      });
      const extractResult = await extractResponse.json();
      if (!extractResponse.ok) {
        throw new Error(extractResult.error || "Extraction failed.");
      }

      const saveResponse = await fetch("/api/receipts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(extractResult.normalized),
      });
      const saveResult = await saveResponse.json();
      if (!saveResponse.ok) {
        throw new Error(saveResult.error || "Failed to save extracted receipt.");
      }

      toast.success("Upload, extraction, and save complete.");
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-sm animate-modal-fade" onClick={() => onOpenChange(false)}>
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl animate-modal-scale"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">Upload Receipts</h3>
            <p className="mt-1 text-sm text-slate-600">Upload receipt files and extract structured data with AI.</p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition-all duration-200 hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Layout decision: large dropzone stays first to keep the primary action obvious. */}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            appendFiles(event.dataTransfer.files);
          }}
          className={`mt-5 flex min-h-48 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 ${
            isDragging ? "border-emerald-500 bg-emerald-50" : "border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50/70"
          }`}
        >
          <CloudUpload className="h-9 w-9 text-emerald-700" aria-hidden="true" />
          <p className="mt-3 text-lg font-semibold text-slate-900">Drag & drop your receipts here</p>
          <p className="mt-1 text-sm text-slate-600">or click to browse</p>
          <p className="mt-2 text-xs text-slate-500">Supported formats: JPG, PNG, PDF</p>
        </button>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,application/pdf"
          className="hidden"
          onChange={(event) => appendFiles(event.target.files)}
        />

        <div className="mt-4 space-y-2">
          {items.map((item) => (
            <FileItem
              key={item.id}
              fileName={item.file.name}
              fileSize={formatFileSize(item.file.size)}
              progress={item.progress}
              status={item.status}
              errorMessage={item.errorMessage}
            />
          ))}
        </div>

        <Button variant="outline" className="mt-4 border-slate-300 bg-white text-slate-700 hover:bg-slate-100">
          <FolderOpen className="mr-2 h-4 w-4" aria-hidden="true" />
          Import from Google Drive
        </Button>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" className="border-slate-300 bg-white text-slate-700 hover:bg-slate-100" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={!canSubmit} className="bg-emerald-600 text-white hover:bg-emerald-500" onClick={runUploadFlow}>
            {isSubmitting ? "Uploading..." : "Upload & Extract"}
          </Button>
        </div>
      </div>
    </div>
  );
}
