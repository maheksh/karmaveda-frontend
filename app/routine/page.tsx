"use client";

import { useState } from "react";

export default function RoutinePage() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [problem, setProblem] = useState("");
  const [preferences, setPreferences] = useState("");
  const [response, setResponse] = useState<{
    bmi: number;
    bmi_category: string;
    routine_advice: string;
  } | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!weight || !height || !age || !problem) {
      return alert("Please fill in all required fields.");
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/routine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight_in_kg: parseFloat(weight),
          height_in_meter: parseFloat(height),
          age_in_years: parseInt(age),
          problem,
          preferences,
        }),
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
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">Routine & BMI Advice</h1>

      <div className="w-full max-w-lg space-y-3">
        <input
          type="number"
          placeholder="Weight (kg)"
          className="w-full p-2 border rounded-md"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Height (m)"
          className="w-full p-2 border rounded-md"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          className="w-full p-2 border rounded-md"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Problem"
          className="w-full p-2 border rounded-md"
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
        />
        <input
          type="text"
          placeholder="Preferences (optional)"
          className="w-full p-2 border rounded-md"
          value={preferences}
          onChange={(e) => setPreferences(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Get Routine
      </button>

      {/* Error message */}
      {error && (
        <div className="w-full max-w-lg p-4 bg-red-100 text-red-700 border border-red-300 rounded-md mt-4 text-center">
          {error}
        </div>
      )}

      {/* Routine display */}
      {response && (
        <div className="w-full max-w-lg p-6 bg-white border rounded-md shadow mt-6 space-y-4">
          <div>
            <h2 className="font-semibold text-lg mb-1">BMI:</h2>
            <p>
              {response.bmi} ({response.bmi_category})
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-lg mb-1">Routine Advice:</h2>
            <pre className="whitespace-pre-wrap">{response.routine_advice}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
