'use client';

import React, { useState } from 'react';

export default function MagicStudioPage() {
  const [prompt, setPrompt] = useState('');
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-[#1a0a4b]">Magic Studio</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Enter prompt..."
          className="w-full h-40 border rounded p-2"
        />
        <button className="mt-4 bg-[#22d3ee] text-white px-4 py-2 rounded">
          Generate
        </button>
      </div>
    </div>
  );
}
