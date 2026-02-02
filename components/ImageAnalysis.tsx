import React, { useState } from 'react';
import { Upload, Camera, AlertCircle, RefreshCw } from 'lucide-react';
import { analyzePatientImage, hasApiKey } from '../services/geminiService';

export const ImageAnalysis: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Keep the data URL for display, but strip metadata for sending to API if needed
        setImage(base64String);
        setAnalysis(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image || !hasApiKey()) return;
    
    setLoading(true);
    setError(null);

    try {
      // Extract base64 data part
      const base64Data = image.split(',')[1];
      const result = await analyzePatientImage(base64Data, mimeType);
      setAnalysis(result);
    } catch (err) {
      setError("Ocorreu um erro ao analisar a imagem. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (!hasApiKey()) {
    return (
       <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 bg-white rounded-xl shadow-sm">
        <Camera size={48} className="text-slate-300 mb-4" />
        <h3 className="text-xl font-bold text-slate-800 mb-2">IA não configurada</h3>
        <p className="text-slate-500">Configure a chave da API para usar o recurso de visão.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Upload Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Análise Facial IA</h2>
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center min-h-[400px] flex flex-col justify-center items-center">
          {image ? (
            <div className="relative w-full h-full max-h-[500px] flex items-center justify-center bg-slate-900 rounded-lg overflow-hidden group">
              <img src={image} alt="Patient" className="max-w-full max-h-[400px] object-contain" />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <label className="cursor-pointer bg-white text-slate-800 px-4 py-2 rounded-lg font-medium shadow-lg transform hover:scale-105 transition-transform">
                  Trocar Imagem
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              </div>
            </div>
          ) : (
            <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl hover:border-rose-400 hover:bg-rose-50 transition-all p-12">
              <div className="p-4 bg-rose-100 rounded-full text-rose-500 mb-4">
                <Upload size={32} />
              </div>
              <span className="text-lg font-medium text-slate-600">Clique para fazer upload da foto</span>
              <span className="text-sm text-slate-400 mt-2">JPG ou PNG</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          )}

          {image && !loading && !analysis && (
            <button
              onClick={handleAnalyze}
              className="mt-6 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <Camera size={20} />
              <span>Analisar Agora</span>
            </button>
          )}
        </div>
      </div>

      {/* Analysis Result Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Resultado da Análise</h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-full min-h-[400px] p-8 overflow-y-auto">
          {loading ? (
             <div className="h-full flex flex-col items-center justify-center text-slate-400">
               <RefreshCw size={40} className="animate-spin text-rose-500 mb-4" />
               <p>A IA está analisando a imagem...</p>
               <p className="text-xs mt-2">Isso pode levar alguns segundos.</p>
             </div>
          ) : error ? (
            <div className="h-full flex flex-col items-center justify-center text-red-500">
              <AlertCircle size={40} className="mb-4" />
              <p>{error}</p>
            </div>
          ) : analysis ? (
            <div className="prose prose-slate max-w-none">
              <div className="flex items-center space-x-2 mb-6 text-rose-500">
                <Camera size={24} />
                <span className="font-bold text-lg">Relatório de IA</span>
              </div>
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-justify">
                {analysis}
              </div>
              <div className="mt-8 pt-4 border-t border-slate-100 text-xs text-slate-400 italic">
                * Aviso: Esta análise é gerada por Inteligência Artificial e serve apenas como auxílio. O diagnóstico clínico deve ser realizado por um profissional qualificado.
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              <Camera size={40} className="mb-4 opacity-20" />
              <p>Faça upload de uma imagem para ver a análise aqui.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
