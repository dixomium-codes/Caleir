import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { FaSpinner, FaCheckCircle, FaFileImage } from "react-icons/fa";

type Status = "processing" | "done" | "error";

export default function Process() {
  const navigate = useNavigate();
  const location = useLocation();

  const file: File | undefined = location.state?.file;

  const [status, setStatus] = useState<Status>("processing");
  const [message, setMessage] = useState("Processing...");
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (!file) {
      navigate("/", { replace: true });
      return;
    }

    processFile(file);
  }, [file]);

  const processFile = async (file: File) => {
    try {
      setStatus("processing");

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_id", import.meta.env.VITE_API_ID);

      const response = await fetch(import.meta.env.VITE_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Processing failed");
      }

      const data = await response.json();
      setResult(data);
      setStatus("done");
      setMessage("Done!");
    } catch (err) {
      setStatus("error");
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          {status === "processing" && (
            <FaSpinner className="text-blue-500 text-5xl animate-spin" />
          )}

          {status === "done" && (
            <FaCheckCircle className="text-green-500 text-5xl" />
          )}
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold mb-2">
          {status === "processing" ? "Processing..." : "Done!"}
        </h1>

        {/* File preview */}
        <div className="flex justify-center my-4">
          <div className="flex items-center gap-2 text-gray-600">
            <FaFileImage />
            <span className="text-sm break-all">{file?.name}</span>
          </div>
        </div>

        {/* Status message */}
        <p className="text-gray-500 mb-6">
          {status === "processing"
            ? "Please wait while we extract your timetable"
            : "Your file has been processed successfully"}
        </p>

        {/* Action */}
        {status === "done" && (
          <button
            onClick={() => {
              // Example: navigate to result page
              navigate("/result", { state: { result } });
            }}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Continue
          </button>
        )}

        {status === "error" && (
          <button
            onClick={() => navigate("/", { replace: true })}
            className="w-full px-4 py-2 border rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            Start Over
          </button>
        )}
      </div>
    </div>
  );
}
