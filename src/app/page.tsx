"use client";
import MuseumScene from "../components/MuseumScene";
import { useMuseumStore } from "../hooks/useMuseumStore";
import { generateText } from "../lib/huggingface";
import { useState } from "react";

export default function Home() {
  const selectedArtwork = useMuseumStore((s) => s.selectedArtwork);
  const setSelectedArtwork = useMuseumStore((s) => s.setSelectedArtwork);
  const [aiText, setAiText] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    let prompt = "Describe a modern art museum in Seoul.";
    if (selectedArtwork) {
      prompt = `Describe animal '${selectedArtwork}' in detail.`; //the artwork
    }
    const result = await generateText(prompt);
    setAiText(result.generated_text || "");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-4">3D Art Museum Demo</h1>
      <MuseumScene />
      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "AI 생성 중..." : "AI로 미술관 설명 생성"}
        </button>
        {aiText && (
          <div className="bg-white p-4 rounded shadow w-full max-w-xl text-gray-800">
            <strong>AI 설명:</strong>
            <p>{aiText}</p>
          </div>
        )}
      </div>
      <div className="mt-8">
        <span className="font-mono">
          선택된 작품: {selectedArtwork || "없음"}
        </span>
      </div>
    </div>
  );
}
