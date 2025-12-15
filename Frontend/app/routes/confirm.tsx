import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

export default function ConfirmUpload() {
  const navigate = useNavigate();
  const location = useLocation();

  const file: File | undefined = location.state?.file;
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Guard: no file → go home
  useEffect(() => {
    if (!file) {
      navigate("/", { replace: true });
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file, navigate]);

  if (!file) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 text-center">
        <h1 className="text-2xl font-semibold mb-4">
          Confirm Upload
        </h1>

        {/* Thumbnail preview */}
        <div className="flex justify-center mb-4">
          <img
            src={previewUrl!}
            alt="Uploaded preview"
            className="max-h-64 rounded-lg border object-contain"
          />
        </div>

        <p className="text-sm text-gray-600 mb-6 break-all">
          {file.name}
        </p>

        <div className="flex justify-between gap-4">
          {/* Go back */}
          <button
            onClick={() => {
              // file is discarded automatically
              navigate("/", { replace: true });
            }}
            className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-100 cursor-pointer"
          >
            Go back
          </button>

          {/* Continue */}
          <button
            onClick={() => {
              navigate("/process", { state: { file } });
            }}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
