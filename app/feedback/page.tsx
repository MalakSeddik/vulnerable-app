"use client";
import { useState } from "react";

export default function Feedback() {
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState<string[]>([]);

  function handleSubmit() {
    if (comment.trim()) {
      setSubmitted([...submitted, comment]);
      setComment("");
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-8">
      <div className="bg-gray-800 p-10 rounded-lg shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold text-white mb-6">Leave Feedback</h2>
        <textarea
          className="w-full bg-gray-700 text-white p-3 rounded mb-4 h-32"
          placeholder="Write your feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded mb-8"
        >
          Submit
        </button>

        {submitted.length > 0 && (
          <div>
            <h3 className="text-white font-bold mb-4">User Feedback:</h3>
            {submitted.map((s, i) => (
              <div
                key={i}
                className="bg-gray-700 p-3 rounded mb-2 text-gray-300"
                dangerouslySetInnerHTML={{ __html: s }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}