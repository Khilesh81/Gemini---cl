import React, { useState } from "react";
import axios from "axios";
import { assets } from "../../assets/assets";

const GeminiFileUpload = ({ setResultFile, setLoadingFile }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const GEMINI_API_KEY = "AIzaSyAi-Y_bvX7UMTFUfu3kZo2IoGJq_mRFVHo";
  const MODEL = "gemini-2.5-flash";
  const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

  // ✅ Convert Gemini-like text to formatted HTML
  const formatResponse = (text) => {
    if (!text) return "No response available.";

    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Bold
      .replace(/\*(.*?)\*/g, "<li>$1</li>") // List items
      .replace(/\n\s*\n/g, "<br/><br/>") // Paragraph breaks
      .replace(/([0-9]+)\.\s/g, "<br/><strong>$1.</strong> ") // Numbered list
      .replace(/(^|\n)#+\s?(.*)/g, "<h3>$2</h3>") // Headings (#)
      .replace(/\n/g, "<br/>"); // Line breaks
  };

  // 🧾 Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    setError("");
    setResultFile(""); // Clear previous result
  };

  // 🚀 Upload & Analyze file
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoadingFile(true);
    setError("");
    setResultFile("");

    try {
      let promptText = "";

      if (file.type.startsWith("text") || file.name.endsWith(".txt")) {
        let fileText = await file.text();
        if (fileText.length > 8000) fileText = fileText.slice(0, 8000);
        promptText = `Analyze this text and explain its meaning in a structured, easy-to-read way:\n\n${fileText}`;
      } else {
        promptText = `
Given the file name "${file.name}" and its type "${file.type}", 
describe in a neat, well-formatted way what this file might contain, 
its typical purpose, and any potential security risks. 
Use bullet points, bold text for key terms, and short paragraphs.
`;
      }

      const response = await axios.post(
        API_URL,
        {
          contents: [{ parts: [{ text: promptText }] }],
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": GEMINI_API_KEY,
          },
        }
      );

      const textResponse =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response from Gemini.";

      // ✅ Format and display result beautifully
      setResultFile(formatResponse(textResponse));

      // 🧹 Clear file after upload
      setFile(null);
      document.getElementById("file-upload").value = "";
    } catch (err) {
      console.error("❌ Gemini API error:", err);
      setError("Error contacting Gemini API. Please verify your API key or try again later.");
    } finally {
      setLoadingFile(false);
    }
  };

  return (
    <div className="file-upload-container flex flex-col items-center text-center">
      {/* Upload icon */}
      <label htmlFor="file-upload" className="cursor-pointer mb-3">
        <img
          src={assets.gallery_icon}
          alt="Upload"
          className="upload-icon w-12 h-12 opacity-80 hover:opacity-100 hover:scale-110 transition-transform"
        />
      </label>

      {/* Hidden input */}
      <input
        id="file-upload"
        type="file"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* File Info */}
      {file && (
        <p className="text-gray-400 text-sm mb-2">
          <strong>📄 File:</strong> {file.name}
        </p>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file}
        className={`upload-btn px-5 py-2 rounded-lg font-medium transition-all ${
          file
            ? "bg-cyan-600 text-white hover:bg-cyan-500"
            : "bg-gray-500 text-gray-300 cursor-not-allowed"
        }`}
      >
        Upload & Analyze
      </button>

      {/* Error Message */}
      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
    </div>
  );
};

export default GeminiFileUpload;
