"use client";

import { useState } from "react";

const PRICE_TIERS = ["Budget ($15-25)", "Mid-market ($25-50)", "Premium ($50-100)", "Luxury ($100+)"];
const FREQUENCIES = ["Weekly", "Bi-weekly", "Monthly", "Quarterly"];

export default function SubscriptionBoxPage() {
  const [form, setForm] = useState({
    niche: "",
    priceTier: PRICE_TIERS[1],
    frequency: FREQUENCIES[2],
    boxSize: "",
    targetCustomer: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.niche || !form.targetCustomer) {
      setError("Please fill in niche and target customer.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent mb-2">
            Subscription Box Product Curation Generator
          </h1>
          <p className="text-gray-400">Generate comprehensive subscription box curation strategies</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Box Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Niche/Category *</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
                placeholder="e.g., Korean beauty products, craft snacks, pet toys"
                value={form.niche}
                onChange={(e) => setForm({ ...form, niche: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Customer *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 resize-none"
                rows={2}
                placeholder="e.g., Women 22-35, beauty enthusiasts, urban, Instagram users..."
                value={form.targetCustomer}
                onChange={(e) => setForm({ ...form, targetCustomer: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Price Tier</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
                  value={form.priceTier}
                  onChange={(e) => setForm({ ...form, priceTier: e.target.value })}
                >
                  {PRICE_TIERS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Frequency</label>
                <select
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
                  value={form.frequency}
                  onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                >
                  {FREQUENCIES.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Box Size</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
                placeholder="e.g., 5-7 items, fits in a shoebox"
                value={form.boxSize}
                onChange={(e) => setForm({ ...form, boxSize: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Strategy"}
            </button>
          </div>

          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Strategy</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated strategy will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
