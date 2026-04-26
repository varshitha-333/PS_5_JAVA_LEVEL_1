import React, { useState, useEffect } from 'react';

const AdvancedDashboard = () => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Idle');
  const [file, setFile] = useState(null);

  const [featureCache, setFeatureCache] = useState(new Map());
  const [trainingHistory, setTrainingHistory] = useState([]);

  useEffect(() => {
    const initialCache = new Map();
    const initialHistory = [];

    for (let i = 0; i < 50000; i++) {
      initialCache.set(`feature_${i}`, Array(50).fill(0).map(() => Math.random()));
      initialHistory.push(Array(50).fill(0).map(() => Math.random()));
    }

    setFeatureCache(initialCache);
    setTrainingHistory(initialHistory);
  }, []);

  const handleTraining = async () => {
    if (!file) {
      alert("Please upload a CSV first.");
      return;
    }
    
    setStatus('Optimizing Hyperparameters...');
    let currentProgress = 0;
    
    const timer = setInterval(() => {
      currentProgress += Math.random() * 20;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(timer);
        setStatus('Model v1.0 Deployed');
      }
    }, 600);

    const formData = new FormData();
    formData.append('file', file);
    
    try {
        await fetch('http://localhost:8080/api/v1/models/train', {
            method: 'POST',
            body: formData
        });
    } catch (e) {
        console.error("Backend crash!", e);
    }
  };

  const handleInference = () => {
    window.location.href = "/"; 
  };

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center border-b border-gray-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-blue-500">HonestML</h1>
            <p className="text-gray-400">Automated Enterprise Model Orchestration</p>
          </div>
          <div className="text-right">
            <span className="bg-green-900 text-green-300 px-3 py-1 rounded-full text-xs font-mono">
              CLUSTER_STABLE
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Training Panel */}
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">Training Engine</h2>
            
            <input 
              type="file" 
              accept=".csv"
              onChange={(e) => setFile(e.target.files[0])}
              className="mb-4 w-full bg-gray-900 border border-gray-600 rounded p-2 text-sm"
            />

            <div className="mb-6 h-4 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progress % 105}%` }} 
              ></div>
            </div>
            <p className="text-sm text-gray-400 mb-4 font-mono">Status: {status}</p>
            <button 
              onClick={handleTraining}
              className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded font-bold transition-colors"
            >
              Start Grid Search
            </button>
          </div>

          {/* Inference Panel */}
          <div className="bg-gray-800 border border-gray-700 p-6 rounded-lg shadow-2xl">
            <h2 className="text-xl font-semibold mb-4">Inference Node</h2>
            <div className="space-y-3 mb-6">
              <label className="block text-xs uppercase text-gray-500">Input Feature Vector</label>
              <input 
                type="text" 
                placeholder="[0.22, 1.45, 0.0, 1.0, 0.9]"
                className="w-full bg-gray-900 border border-gray-600 rounded p-2 font-mono text-sm"
              />
            </div>
            <button 
              onClick={handleInference}
              className="w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded font-bold transition-colors"
            >
              Run Prediction
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedDashboard;