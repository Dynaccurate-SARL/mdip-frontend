"use client";

import { Upload } from "lucide-react";
import React, { useState } from "react";

type InputType = Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange">;

interface DropFileInputProps extends InputType {
  accept: string;
  formError: boolean;
  onChange: (data: File) => void;
  onInvalidFile: () => void;
}

function isFileValid(accept: string, file: File): boolean {
  if (
    accept
      .replaceAll(" ", "")
      .split(",")
      .includes(`.${file.name.split(".").pop()}`)
  )
    return true;
  return false;
}

export default function DropFileInput({
  accept,
  formError,
  onChange,
  onInvalidFile,
  ...props
}: DropFileInputProps) {
  const [filePreview, setFilePreview] = useState<string | null>(null);

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    onChange: (file: File) => void
  ) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (!isFileValid(accept, file)) {
        onInvalidFile();
        return;
      }
      onChange(file);
      setFilePreview(file.name);
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (file: File) => void
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!isFileValid(accept, file)) {
        onInvalidFile();
        return;
      }
      onChange(file);
      setFilePreview(file.name);
    }
  };

  return (
    <div
      className={`border-2 border-dashed ${
        formError ? "border-red-500" : ""
      } rounded-md p-8 flex flex-col items-center justify-center cursor-pointer`}
      onDrop={(e) => handleDrop(e, onChange)}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => document.getElementById("file-upload")?.click()}
    >
      <input
        {...props}
        id="file-upload"
        type="file"
        className="hidden"
        accept={accept}
        onChange={(e) => handleFileChange(e, onChange)}
      />
      <div className="w-16 h-16 mb-4 text-gray-500 flex items-center justify-center border-2 rounded-md">
        <Upload className="h-8 w-8" />
      </div>
      <p className="text-sm text-gray-700 mb-1">
        Drag the file here or click to select
      </p>

      <p className="text-xs text-gray-500">(accepted types: {accept})</p>

      {filePreview && (
        <p className="mt-2 text-sm font-medium text-indigo-800">
          {filePreview}
        </p>
      )}
    </div>
  );
}
