import React, { useState, useCallback } from 'react';
import { Hero } from './components/Hero';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultsDisplay } from './components/ResultsDisplay';
import { analyzeWineLabel } from './services/aiService';
import { AnalysisResult, AnalysisStatus } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleImageSelect = useCallback(async (file: File) => {
    setStatus(AnalysisStatus.ANALYZING);
    setErrorMessage(null);

    // Convert to Base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = async () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1]; // Remove data:image/jpeg;base64, prefix for API if needed, but SDK handles raw usually. 
      // Actually @google/genai inlineData expects pure base64. 
      
      try {
        const text = await analyzeWineLabel(base64Data);
        setResult({
          rawText: text,
          imagePreview: base64String
        });
        setStatus(AnalysisStatus.SUCCESS);
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : "Error desconocido");
        setStatus(AnalysisStatus.ERROR);
      }
    };

    reader.onerror = () => {
      setErrorMessage("Error al leer la imagen.");
      setStatus(AnalysisStatus.ERROR);
    };
  }, []);

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      
      {/* Top Bar / Logo for non-Hero screens */}
      {status !== AnalysisStatus.IDLE && (
        <header className="p-4 flex justify-center border-b border-stone-200 bg-white/50 backdrop-blur-sm sticky top-0 z-40">
           <h1 className="text-xl font-bold serif tracking-tight">
            VinoMadrid <span className="text-rose-700">Expert</span>
          </h1>
        </header>
      )}

      <main className="mx-auto w-full">
        {status === AnalysisStatus.IDLE && (
          <Hero onImageSelect={handleImageSelect} />
        )}

        {status === AnalysisStatus.ANALYZING && (
          <LoadingScreen />
        )}

        {status === AnalysisStatus.SUCCESS && result && (
          <ResultsDisplay result={result} onReset={handleReset} />
        )}

        {status === AnalysisStatus.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
            <div className="bg-red-50 p-4 rounded-full mb-4">
              <AlertCircle className="w-10 h-10 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Ops, algo salió mal</h3>
            <p className="text-stone-600 mb-8">{errorMessage}</p>
            <button 
              onClick={handleReset}
              className="px-6 py-3 bg-stone-900 text-white rounded-xl font-medium shadow-md active:scale-95 transition-transform"
            >
              Intentar de nuevo
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;