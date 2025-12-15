import type { Route } from "./+types/home";
import { FaCamera } from "react-icons/fa";
import { ImUpload } from "react-icons/im";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Caleir" },
    {
      name: "description",
      content: "Upload or capture a JPG timetable",
    },
  ];
}

export default function Home() {
  const navigate = useNavigate();

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateAndProceed = (file: File) => {
    if (file.type !== "image/jpeg") {
      setError("We only support JPG files.");
      return;
    }

    navigate("/confirm", { state: { file } });
  };

  useEffect(() => {
    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      setError(null);

      const file = e.dataTransfer?.files?.[0];
      if (file) validateAndProceed(file);
    };

    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragOver = (e: DragEvent) => e.preventDefault();

    const handleDragLeave = (e: DragEvent) => {
      if (e.target === document.documentElement) {
        setIsDragging(false);
      }
    };

    window.addEventListener("drop", handleDrop);
    window.addEventListener("dragenter", handleDragEnter);
    window.addEventListener("dragover", handleDragOver);
    window.addEventListener("dragleave", handleDragLeave);

    return () => {
      window.removeEventListener("drop", handleDrop);
      window.removeEventListener("dragenter", handleDragEnter);
      window.removeEventListener("dragover", handleDragOver);
      window.removeEventListener("dragleave", handleDragLeave);
    };
  }, []);

  return (
    <>
      {/* Drag overlay */}
      {isDragging && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-white border-4 border-dashed border-blue-500 rounded-2xl px-16 py-12 text-center">
            <h2 className="text-2xl font-semibold">Drop JPG file here</h2>
            <p className="text-gray-500 mt-2">Only one file allowed</p>
          </div>
        </div>
      )}

      <h3 className="text-center my-10">
        We support only <strong>JPG</strong> files
      </h3>

      {error && (
        <div className="text-center text-red-600 mb-6 font-medium">{error}</div>
      )}

      <div className="flex justify-center">
        <div className="px-20 py-16 bg-gray-200 border-dashed border-4 rounded-2xl text-center">
          <h1 className="text-xl font-medium">Drag & Drop Here</h1>
        </div>
      </div>

      <div className="flex flex-col space-y-3 justify-center items-center mt-12">
        {/* Take picture */}
        <button
          onClick={() => cameraInputRef.current?.click()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg w-64 flex justify-center items-center hover:bg-blue-600"
        >
          Take a picture
          <FaCamera className="ml-2" />
        </button>

        {/* Upload */}
        
          <button
          onClick={() => uploadInputRef.current?.click()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg w-64 flex justify-center items-center hover:bg-blue-600"
          
        >
          Upload
          
          <ImUpload className="ml-2" />
        </button>
      
        

        {/* Hidden camera input */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/jpeg"
          capture="environment"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) validateAndProceed(file);
            e.target.value = "";
          }}
        />

        {/* Hidden upload input */}
        <input
          ref={uploadInputRef}
          type="file"
          accept=".jpg,.jpeg"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) validateAndProceed(file);
            e.target.value = "";
          }}
        />
      </div>
    </>
  );
}
