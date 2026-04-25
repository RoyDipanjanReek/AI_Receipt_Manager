"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { FileImage, FileText, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type UploadBoxProps = {
  onUploadComplete: (url: string, mimeType: string) => void;
};

export function UploadBox({ onUploadComplete }: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const acceptTypes = "image/png,image/jpeg,image/webp,application/pdf";

  const isPdf = useMemo(() => selectedFile?.type === "application/pdf", [selectedFile]);

  async function uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    setIsUploading(true);
    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Upload failed.");
      }

      onUploadComplete(result.url, result.mimeType);
      toast.success("Upload successful.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Upload failed.";
      toast.error(message);
    } finally {
      setIsUploading(false);
    }
  }

  function handleFile(file: File | null) {
    if (!file) return;

    const isValidType = ["image/png", "image/jpeg", "image/webp", "application/pdf"].includes(file.type);
    if (!isValidType) {
      toast.error("Please upload PNG, JPG, WEBP, or PDF.");
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    uploadFile(file);
  }

  return (
    <Card className="rounded-3xl border-slate-200 bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-slate-900">1. Upload Your Receipt</CardTitle>
        <CardDescription className="text-slate-600">Drag-and-drop or click to upload image/PDF. Files are stored locally for this MVP.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            handleFile(event.dataTransfer.files?.[0] ?? null);
          }}
          className="flex min-h-72 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-emerald-300 bg-emerald-50/35 p-10 text-center transition-all duration-200 ease-out hover:border-emerald-400 hover:bg-emerald-50/55"
        >
          <UploadCloud className="mb-4 h-10 w-10 text-emerald-700" aria-hidden="true" />
          <p className="text-base font-semibold text-slate-900">Drop receipt here or click to browse</p>
          <p className="mt-2 text-sm text-slate-600">PNG, JPG, WEBP, PDF (max 5MB)</p>
        </button>

        <input
          ref={inputRef}
          className="hidden"
          type="file"
          accept={acceptTypes}
          onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
        />

        {selectedFile && previewUrl && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-800">
                {isPdf ? <FileText className="h-4 w-4" aria-hidden="true" /> : <FileImage className="h-4 w-4" aria-hidden="true" />}
                <span className="max-w-[260px] truncate">{selectedFile.name}</span>
              </div>
              <button
                type="button"
                aria-label="Remove selected file"
                onClick={() => {
                  setSelectedFile(null);
                  setPreviewUrl(null);
                }}
                className="text-slate-500 hover:text-slate-800"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!isPdf ? (
              <Image
                src={previewUrl}
                alt="Receipt preview"
                width={900}
                height={500}
                unoptimized
                className="max-h-72 w-full rounded-md object-contain"
              />
            ) : (
              <iframe title="PDF preview" src={previewUrl} className="h-72 w-full rounded-md" />
            )}
          </div>
        )}

        <p className="text-sm text-slate-500">{isUploading ? "Uploading file..." : "File upload ready."}</p>
      </CardContent>
    </Card>
  );
}
