import { useState } from "react";

import "./App.css";
import Loader from "./Loader";

function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState();
  const [missingFields, setMissingFields] = useState([]);
  const [formData, setFormData] = useState({});
  const [copied, setCopied] = useState(false);

  const handleSubmit = async () => {
    console.log(message);
    try {
      setLoading(true);
      let body;
      let endpoint;
      if (missingFields?.length > 0) {
        body = {
          input: message,
          context: formData,
        };
        endpoint = "/final-summarize";
      } else {
        body = {
          query: message,
        };
        endpoint = "/summarize";
      }
      setResponse(null);
      setMissingFields([]);
      setFormData({});
      const res = await fetch("https://ai-writewise.onrender.com/" + endpoint, {
        //http://localhost:8000
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      console.log(data);
      if (data?.status === "complete") {
        console.log(response?.data?.score);
        setResponse(data); // assume already JSON
      } else {
        setMissingFields(data?.data?.missing_fields);
      }
    } catch (error) {
      console.log(error);
      setResponse(null);
      setMissingFields([]);
      // setError(error);
    } finally {
      setLoading(false);
    }
  };
  const handleChangeFormData = async (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  const buttonText =
    missingFields?.length > 0 ? "Generate with Details 🚀" : "Generate 🚀";
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          ⚡ WriteWise AI
        </h1>
        <p className="text-gray-600 mt-2">
          {" "}
          Turn rough messages into clear, confident communication ✨
        </p>
      </div>
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-lg p-6">
        <textarea
          value={message}
          placeholder="Paste your message here..."
          className={`w-full h-56 p-4 border rounded-xl outline-none focus:ring-2 focus:ring-blue-400 resize-none
               ${
                 error
                   ? "border-red-500 focus:ring-2 focus:ring-red-300"
                   : "border-gray-300 focus:ring-2 focus:ring-purple-400"
               }
              `}
          onChange={(e) => {
            setMessage(e.target.value);
            setError(false);
            // setFile(null);
            //  if (inputRef.current) inputRef.current.value = "";
          }}
        />
        <button
          className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:opacity-90 transition font-semibold disabled:opacity-50"
          disabled={!message}
          onClick={handleSubmit}
        >
          {buttonText}
        </button>
        {loading && <Loader info="Generating Result..." />}
        {missingFields?.length > 0 && (
          <div className="mb-4 mt-8">
            {/* 🧠 Helper Text */}
            <p className="text-gray-600 mb-6">
              Almost there! Just a few details needed to improve your message ✨{" "}
              <br />
              <span className="text-sm text-gray-400">
                (All fields are optional, but recommended)
              </span>
            </p>
            {missingFields.map((field) => (
              <div key={field} className="mb-4 mt-8">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </label>

                <input
                  type="text"
                  className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
                  placeholder={`Enter ${field
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}`}
                  value={formData[field] || ""}
                  onChange={(e) => handleChangeFormData(field, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}
        {copied && (
          <div className="fixed top-6 right-6 bg-black text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in-out">
            ✅ Copied to clipboard
          </div>
        )}
        {response?.status === "complete" && (
          <div className="w-full max-w-6xl mt-10 space-y-6">
            {/* 🧾 Main Message */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">✨ Generated Message</h2>
                <button
                  onClick={() => handleCopy(response?.data?.message)}
                  className="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200"
                >
                  📋 Copy
                </button>
              </div>

              <p className="text-gray-700 whitespace-pre-line">
                {response?.data?.message}
              </p>
            </div>

            {/* 📊 Score */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-4">📊 Message Score</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {Object.entries(response?.data?.score).map(([key, value]) => (
                  <div key={key} className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-sm text-gray-500 capitalize">{key}</p>
                    <p className="text-xl font-bold text-purple-600">
                      {value}/10
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ⚡ Suggestions */}
            {response?.data?.suggestions?.length > 0 && (
              <div className="bg-white p-6 rounded-2xl shadow">
                <h2 className="text-lg font-semibold mb-3">⚡ Suggestions</h2>
                <ul className="space-y-2 text-gray-600">
                  {response?.data?.suggestions.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 🎭 Tone Variants */}
            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-4">🎭 Tone Variants</h2>

              <div className="grid md:grid-cols-3 gap-4">
                {Object.entries(response?.data?.tone_variants).map(
                  ([tone, text]) => (
                    <div
                      key={tone}
                      className="bg-gray-100 p-4 rounded-xl relative"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <p className="font-semibold capitalize">{tone}</p>
                        <button
                          onClick={() => handleCopy(text)}
                          className="text-xs bg-white px-2 py-1 rounded hover:bg-gray-200"
                        >
                          Copy
                        </button>
                      </div>

                      <p className="text-sm text-gray-700 whitespace-pre-line">
                        {text}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
