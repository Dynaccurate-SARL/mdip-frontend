"use client";
import { useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { FolderUp } from "lucide-react";

const MAXSIZE = 7 * 1024 * 1024;

interface DocumentUploadProps {
  onChange: (data: File) => void;
  helper?: string;
}

export default function DocumentUpload({ onChange, helper }: DocumentUploadProps) {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone({
    maxSize: MAXSIZE,
    multiple: false,
    accept: {
        "application/json": [".json"],
        "text/csv": [".csv"],
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
        "text/plain": [".txt"],
        "application/xml": [".xml"],
        "text/xml": [".xml"] 
    },
  });
  const errorHighlight = helper ? "ring-red-600 border-red-600" : "";

  useEffect(() => {
    if (acceptedFiles.length > 0) {
      onChange(acceptedFiles[0]);
    }
  }, [acceptedFiles, onChange]);

  return (
    <>
      <div>
        <label
          className="block text-base leading-4 font-medium text-gray-900 pb-2"
        >
          File*
        </label>
        <div className="flex flex-col justify-center text-center gap-4">
          <input id="fileInput" {...getInputProps()} />
          <section className="w-full">
            <div
              {...getRootProps({
                className:
                  "flex flex-col items-center w-full transition-all duration-300 bg-indigo-50 border-2 border-dashed rounded-md border-indigo-200 hover:border-indigo-500",
              })}
            >
              <FolderUp className="m-2" size={120} opacity={0.7} strokeWidth={1} fill="#FFF" />
              <p className="h3">Drag the file here or click to select</p>
              <p className="text-sm mt-2">
                (accepted types: json, csv, xlsx, txt, xml)
              </p>

              <div className="my-3 flex justify-center items-center text-sm">
                {acceptedFiles.length > 0 ? (
                <div className="flex text-sm bg-indigo-100 rounded-md px-3 py-2">
                    Selected file:
                    <div className="underline mx-2">
                    {acceptedFiles[0].name} (
                    {(acceptedFiles[0].size / 1024).toFixed(2)} KB)
                    </div>
                </div>
                ) : (
                <></>
                )}
              </div>

            </div>
          </section>
        </div>
        {helper?.trim() && (
          <p
            className={"text-sm mt-1 font-medium text-red-500"}
          >
            {helper.trim()}
          </p>
          )}
      </div>


    </>
  );
}
