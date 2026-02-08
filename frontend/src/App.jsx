import { useState, useRef } from 'react';
import axios from 'axios';
import Mermaid from './components/Mermaid';
import ExampleProblems from './components/ExampleProblems';
import Legend from './components/Legend';

// API URL - uses environment variable in production, localhost in development
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [legendOpen, setLegendOpen] = useState(false);
  const diagramRef = useRef(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.post(`${API_URL}/api/generate-lld/`, {
        problem_statement: input
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleExampleSelect = (prompt) => {
    setInput(prompt);
    setResult(null);
    setError('');
  };

  const handleExport = async () => {
    if (!diagramRef.current) return;

    try {
      // Find the SVG element inside the diagram container
      const svgElement = diagramRef.current.querySelector('svg');
      if (!svgElement) {
        alert('No diagram to export!');
        return;
      }

      // Get SVG dimensions
      const bbox = svgElement.getBBox();
      const width = Math.max(svgElement.clientWidth || bbox.width, 800);
      const height = Math.max(svgElement.clientHeight || bbox.height, 600);

      // Clone and set explicit dimensions
      const svgClone = svgElement.cloneNode(true);
      svgClone.setAttribute('width', width);
      svgClone.setAttribute('height', height);
      svgClone.style.backgroundColor = '#ffffff';

      // Add white background rect
      const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      bgRect.setAttribute('width', '100%');
      bgRect.setAttribute('height', '100%');
      bgRect.setAttribute('fill', '#ffffff');
      svgClone.insertBefore(bgRect, svgClone.firstChild);

      // Serialize to string
      const svgData = new XMLSerializer().serializeToString(svgClone);

      // Convert to base64 data URL
      const base64 = btoa(unescape(encodeURIComponent(svgData)));
      const dataUrl = `data:image/svg+xml;base64,${base64}`;

      // Create image and canvas
      const img = new Image();
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      img.onload = () => {
        canvas.width = width;
        canvas.height = height;

        // White background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw image
        ctx.drawImage(img, 0, 0);

        // Download as PNG
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'lld-diagram.png';
        link.href = pngUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

      img.onerror = (e) => {
        console.error('Image load error:', e);
        // Fallback: download as SVG instead
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(svgBlob);
        const link = document.createElement('a');
        link.download = 'lld-diagram.svg';
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      };

      img.src = dataUrl;
    } catch (err) {
      console.error('Export failed:', err);
      alert('Export failed: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
              <span className="text-3xl">🏗️</span> LLD Generator
            </h1>
            <p className="text-sm text-gray-500 mt-1">Turn problem statements into class diagrams</p>
          </div>
          <button
            onClick={() => setLegendOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
          >
            <span>📖</span> Learn Symbols
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Example Problems */}
        <ExampleProblems onSelect={handleExampleSelect} />

        {/* Input Section */}
        <div className="bg-white p-6 rounded-xl shadow-md border mb-8">
          <label className="block text-gray-700 text-sm font-semibold mb-2">
            📝 Problem Statement
          </label>
          <textarea
            className="w-full h-32 p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="Describe your system design problem here... (e.g., Design a Parking Lot system)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <div className="mt-4 flex justify-between items-center">
            <p className="text-xs text-gray-400">
              Tip: Be specific about entities, actions, and relationships
            </p>
            <button
              onClick={handleSubmit}
              disabled={loading || !input.trim()}
              className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-all font-medium cursor-pointer shadow-sm hover:shadow-md"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating...
                </span>
              ) : (
                '✨ Generate Diagram'
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-lg" role="alert">
            <div className="flex items-center gap-2">
              <span className="text-red-500">⚠️</span>
              <p className="text-red-700 font-medium">Error</p>
            </div>
            <p className="text-red-600 mt-1">{error}</p>
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="space-y-6 animate-fade-in">
            {/* Diagram Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border">
              <div className="flex justify-between items-center mb-4 border-b pb-3">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <span>📊</span> Class Diagram
                </h2>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm bg-green-50 text-green-700 hover:bg-green-100 rounded-lg transition-colors cursor-pointer"
                >
                  <span>📥</span> Export PNG
                </button>
              </div>
              <div ref={diagramRef} className="py-4 overflow-x-auto bg-gray-50 rounded-lg p-4">
                <Mermaid chart={result.mermaid_code} />
              </div>
            </div>

            {/* Explanation Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2 mb-4 border-b pb-3">
                <span>💡</span> Explanation
              </h2>
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {result.explanation}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Legend Modal */}
      <Legend isOpen={legendOpen} onClose={() => setLegendOpen(false)} />
    </div>
  );
}

export default App;
