import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-stone-50/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6">
      <div className="relative">
        <div className="absolute inset-0 bg-rose-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 className="w-16 h-16 text-rose-800 animate-spin relative z-10" />
      </div>
      <h2 className="mt-8 text-2xl font-bold text-stone-800 serif">Analizando etiqueta...</h2>
      <p className="mt-3 text-stone-600 text-center animate-pulse">
        Identificando región, uvas y buscando rutas desde Madrid.
      </p>
    </div>
  );
};
