import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const Fileupload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    e.target.value = null;
  };

  const navigate = useNavigate();
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await api.post("/auth/upload", formData);

      alert(res.data.message);
    } catch (err) {
      alert(err?.response?.data?.detail || err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 relative">
      <button
        onClick={() => navigate("/chat")}
        className="absolute top-5 left-5 flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition"
      >
        ← Back
      </button>

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <h1 className="text-3xl font-bold text-center text-slate-800">
          Upload File
        </h1>

        <p className="text-center text-slate-500 mt-2 mb-6">
          PDF upload for AI Chat
        </p>

        <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-indigo-400 rounded-2xl cursor-pointer bg-indigo-50 hover:bg-indigo-100 transition">
          <input type="file" className="hidden" onChange={handleFileChange} />

          <p className="text-lg font-medium text-slate-700">
            {file ? file.name : "Click to upload file"}
          </p>

          <p className="text-sm text-slate-500 mt-1">PDF only (Max 5MB)</p>
        </label>

        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload File"}
        </button>
      </div>
    </div>
  );
};

export default Fileupload;
