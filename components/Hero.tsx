import React from 'react';
import { Wine, Camera, Sparkles } from 'lucide-react';

interface HeroProps {
  onImageSelect: (file: File) => void;
}

export const Hero: React.FC<HeroProps> = ({ onImageSelect }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center animate-fade-in-up">
      <div className="bg-rose-100 p-6 rounded-full mb-8 shadow-inner">
        <Wine className="w-16 h-16 text-rose-800" strokeWidth={1.5} />
      </div>

      <h1 className="text-4xl font-bold text-stone-900 mb-4 serif tracking-tight">
        VinoMadrid <span className="text-rose-700">Expert</span>
      </h1>

      <p className="text-stone-600 mb-10 max-w-xs text-lg leading-relaxed">
        Descubre el origen y maridaje de tu vino con una sola foto. Tu sumiller personal en Madrid.
      </p>

      <div className="w-full max-w-sm space-y-4">
        <label className="relative flex items-center justify-center w-full p-4 bg-rose-900 text-white rounded-2xl shadow-xl active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden group">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={handleFileChange}
          />
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Camera className="w-6 h-6 mr-3" />
          <span className="font-semibold text-lg">Escanear Etiqueta</span>
        </label>

        <label className="flex items-center justify-center w-full p-4 bg-white border border-rose-200 text-rose-900 rounded-2xl shadow-sm active:bg-rose-50 transition-all duration-300 cursor-pointer">
           <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <Sparkles className="w-5 h-5 mr-2" />
          <span className="font-medium">Subir desde Galería</span>
        </label>
      </div>

      <div className="mt-12 flex space-x-2">
         <div className="w-2 h-2 rounded-full bg-rose-300"></div>
         <div className="w-2 h-2 rounded-full bg-rose-300"></div>
         <div className="w-2 h-2 rounded-full bg-rose-900"></div>
      </div>
    </div>
  );
};
