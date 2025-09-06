"use client";

import { useState } from "react";

export default function FeedbackPage() {
  const [story, setStory] = useState("");
  const [response, setResponse] = useState<{
    ethical_feedback: string;
    consequences: string;
    alternative_action: string;
  } | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!story.trim()) return alert("Please enter your story.");

    try {
      const res = await fetch("karmaveda-production.up.railway.app", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ story }),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data = await res.json();

      setResponse(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError(
        "Cannot reach backend at http://127.0.0.1:8000. Make sure FastAPI is running."
      );
      setResponse(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Share Your Story</h1>

      <textarea
        className="w-full max-w-lg p-3 border rounded-md mb-4 resize-none"
        rows={6}
        placeholder="Write your story here..."
        value={story}
        onChange={(e) => setStory(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 mb-4"
      >
        Submit
      </button>

      {error && (
        <div className="w-full max-w-lg p-4 bg-red-100 text-red-700 border border-red-300 rounded-md mb-4 text-center">
          {error}
        </div>
      )}

      {response && (
        <div className="w-full max-w-lg p-6 bg-white border rounded-md shadow space-y-4">
          <div>
            <h2 className="font-semibold text-lg mb-1">Ethical Feedback:</h2>
            <p>{response.ethical_feedback}</p>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1">Consequences:</h2>
            <p>{response.consequences}</p>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1">Alternative Action:</h2>
            <p>{response.alternative_action}</p>
          </div>
        </div>
      )}
    </div>
  );
}
