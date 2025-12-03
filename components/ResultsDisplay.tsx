import React, { useMemo } from 'react';
import { MapPin, Utensils, RotateCcw, TrainFront, Grape, Info } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ResultsDisplayProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result, onReset }) => {
  // Parser to split the AI text into the two requested sections
  const parsedContent = useMemo(() => {
    const text = result.rawText;
    const regionHeader = "REGIÓN Y ACCESO";
    const grapesHeader = "UVAS Y MARIDAJES";

    const regionIndex = text.indexOf(regionHeader);
    const grapesIndex = text.indexOf(grapesHeader);

    let regionContent = "";
    let grapesContent = "";

    if (regionIndex !== -1 && grapesIndex !== -1) {
      regionContent = text.substring(regionIndex + regionHeader.length, grapesIndex).trim();
      grapesContent = text.substring(grapesIndex + grapesHeader.length).trim();
    } else {
      // Fallback if headers aren't exact, just show everything in first block
      regionContent = text;
    }

    // Helper to standardise list items but KEEP markdown bolding (**)
    const clean = (str: string) => str.replace(/^- /gm, '• ');

    return {
      region: clean(regionContent),
      grapes: clean(grapesContent)
    };
  }, [result.rawText]);

  // Helper to render text with Bold support (**text**)
  const parseBoldText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="font-bold text-stone-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const renderSectionContent = (text: string, accentColor: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-3" />;

      // Detect Numbered Subsections (e.g. "1. Contexto...")
      // Regex looks for a number followed by a dot at start of line
      if (/^\d+\./.test(trimmed)) {
        // Remove the number for a cleaner look, or keep it. Let's keep the text but style it as a header.
        const titleContent = trimmed.replace(/^\d+\.\s*/, '').replace(/\*\*/g, ''); 
        return (
          <h3 key={i} className={`text-lg font-bold ${accentColor} mt-6 mb-3 border-b border-stone-100 pb-1 uppercase tracking-wide text-xs`}>
            {titleContent}
          </h3>
        );
      }

      // Detect bullet points
      if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
         return (
           <div key={i} className="flex items-start ml-1 mb-2">
             <span className={`mr-3 mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 ${accentColor === 'text-rose-800' ? 'bg-rose-400' : 'bg-amber-400'}`}></span>
             <p className="text-stone-700 leading-relaxed text-[15px]">
               {parseBoldText(trimmed.replace(/^[•-]\s*/, ''))}
             </p>
           </div>
         );
      }

      // Normal paragraph
      // Check if it's a "Label: Value" line which we might want to bold slightly
      if (trimmed.includes(':') && trimmed.length < 80 && !trimmed.includes('.')) {
         const [label, ...rest] = trimmed.split(':');
         return (
            <p key={i} className="mb-2 text-stone-700 leading-relaxed">
              <span className="font-semibold text-stone-900">{label}:</span> {parseBoldText(rest.join(':'))}
            </p>
         )
      }

      return <p key={i} className="mb-2 text-stone-700 leading-relaxed text-[15px]">{parseBoldText(trimmed)}</p>;
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto pb-28 animate-fade-in bg-stone-50 min-h-screen">
      
      {/* Header Image Display */}
      <div className="relative w-full h-72 bg-stone-900 overflow-hidden shadow-xl">
        <img
          src={result.imagePreview}
          alt="Wine Label Background"
          className="absolute inset-0 w-full h-full object-cover blur-sm opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-black/30"></div>
        
        <div className="absolute inset-0 flex items-center justify-center p-6 pb-12">
            <img
                src={result.imagePreview}
                alt="Wine Label Focused"
                className="max-h-full w-auto object-contain shadow-2xl rounded-lg border-2 border-white/20"
            />
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-10 space-y-6">
        
        {/* CARD 1: REGION & ACCESS */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100">
            <div className="flex items-center space-x-3 mb-6 border-b border-stone-100 pb-4">
              <div className="bg-rose-50 p-3 rounded-xl text-rose-700">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-stone-900 serif">Región y Acceso</h2>
                <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Contexto Geográfico</p>
              </div>
            </div>
            
            <div className="prose-none">
                {renderSectionContent(parsedContent.region, 'text-rose-800')}
            </div>

            <div className="mt-6 bg-stone-50 p-4 rounded-xl border border-stone-100 flex gap-3">
                <TrainFront className="w-5 h-5 text-stone-400 mt-0.5 shrink-0" />
                <div className="text-xs text-stone-500">
                    <span className="font-bold block text-stone-700 mb-1">Nota de transporte</span>
                    Basado en conexiones generales desde Madrid. Verifica horarios en Renfe/Alsa.
                </div>
            </div>
        </div>

        {/* CARD 2: GRAPES & PAIRING */}
        {parsedContent.grapes && (
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100">
                <div className="flex items-center space-x-3 mb-6 border-b border-stone-100 pb-4">
                    <div className="bg-amber-50 p-3 rounded-xl text-amber-700">
                        <Utensils className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-stone-900 serif">Uvas y Maridajes</h2>
                        <p className="text-xs text-stone-500 font-medium uppercase tracking-wider">Experiencia Gastronómica</p>
                    </div>
                </div>
                
                <div className="prose-none">
                   {renderSectionContent(parsedContent.grapes, 'text-amber-800')}
                </div>
                
                 <div className="mt-6 flex items-center justify-center gap-2 text-amber-700/60 text-xs font-semibold uppercase tracking-widest">
                    <Grape className="w-4 h-4" />
                    <span>Disfruta con moderación</span>
                 </div>
            </div>
        )}

      </div>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-stone-200 z-50">
        <button
          onClick={onReset}
          className="w-full max-w-md mx-auto flex items-center justify-center bg-stone-900 text-white py-3.5 rounded-xl font-semibold shadow-lg active:scale-95 transition-all hover:bg-stone-800"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Analizar otro vino
        </button>
      </div>
    </div>
  );
};