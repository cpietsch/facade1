import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import ImageComparison from './components/ImageComparison';
import { DETAILING_CATEGORIES } from './constants';
import { generateRetrofitImage } from './services/geminiService';
import { GeneratedResult } from './types';

const App: React.FC = () => {
  const [imageA, setImageA] = useState<File | null>(null);
  const [imageAPreview, setImageAPreview] = useState<string | null>(null);
  
  const [imageB, setImageB] = useState<File | null>(null);
  const [imageBPreview, setImageBPreview] = useState<string | null>(null);

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  const handleImageSelect = (type: 'A' | 'B', file: File) => {
    const previewUrl = URL.createObjectURL(file);
    if (type === 'A') {
      setImageA(file);
      setImageAPreview(previewUrl);
    } else {
      setImageB(file);
      setImageBPreview(previewUrl);
    }
  };

  const toggleOption = (id: string) => {
    setSelectedOptions(prev => 
      prev.includes(id) ? prev.filter(o => o !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (!imageA) {
      setError("Please upload the existing building image.");
      return;
    }

    setIsProcessing(true);
    setError(null);
    setResult(null);

    // Flatten options to find prompt text for selected IDs
    const allOptions = DETAILING_CATEGORIES.flatMap(c => c.options);
    const detailingText = selectedOptions
      .map(id => allOptions.find(opt => opt.id === id)?.promptText)
      .filter(Boolean)
      .join('\n');

    try {
      const data = await generateRetrofitImage(imageA, imageB, detailingText);
      setResult(data);
    } catch (err) {
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight">Facade Banana</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-stone-900 sm:text-4xl">Facade Retrofit Pipeline</h2>
          <p className="mt-4 text-lg text-stone-500">
            Upload an existing building and optional material reference to generate high-fidelity architectural visualizations.
          </p>
        </div>

        {/* Input Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <ImageUploader 
            id="upload-a"
            label="1. Existing Building (Required)" 
            subLabel="The target geometry to receive the retrofit."
            imagePreview={imageAPreview}
            onFileSelect={(f) => handleImageSelect('A', f)}
          />
          <ImageUploader 
            id="upload-b"
            label="2. Material Reference (Optional)" 
            subLabel="The texture source. If skipped, select materials below."
            imagePreview={imageBPreview}
            onFileSelect={(f) => handleImageSelect('B', f)}
          />
        </div>

        {/* Options Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-stone-900">3. Architectural Detailing</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {DETAILING_CATEGORIES.map((category) => (
              <div key={category.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm flex flex-col">
                <h4 className="text-md font-semibold text-stone-800 mb-4 pb-2 border-b border-stone-100 flex items-center">
                  {category.label}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category.options.map((option) => (
                    <label 
                      key={option.id} 
                      className={`
                        relative flex items-start p-3 cursor-pointer rounded-lg border transition-all h-full
                        ${selectedOptions.includes(option.id) 
                          ? 'border-yellow-500 bg-yellow-50 ring-1 ring-yellow-500' 
                          : 'border-stone-200 hover:border-stone-300 bg-stone-50'}
                      `}
                    >
                      <div className="flex h-5 items-center mt-0.5">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-stone-300 text-yellow-600 focus:ring-yellow-500"
                          checked={selectedOptions.includes(option.id)}
                          onChange={() => toggleOption(option.id)}
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <span className={`font-medium leading-tight ${selectedOptions.includes(option.id) ? 'text-stone-900' : 'text-stone-700'}`}>
                          {option.label}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col items-center gap-4 sticky bottom-6 z-20">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium shadow-sm animate-fade-in">
              {error}
            </div>
          )}
          
          <button
            onClick={handleGenerate}
            disabled={isProcessing || !imageA}
            className={`
              group relative flex items-center justify-center px-8 py-4 text-lg font-bold text-white rounded-full shadow-lg transition-all
              ${isProcessing || !imageA 
                ? 'bg-stone-400 cursor-not-allowed' 
                : 'bg-stone-900 hover:bg-stone-800 hover:scale-105 hover:shadow-xl active:scale-95'}
            `}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              'Generate Design'
            )}
          </button>
        </div>

        {/* Results Section */}
        {result && (
          <div className="scroll-mt-24 space-y-6 animate-fade-in-up" id="result">
            <div className="border-t border-stone-200 pt-12">
               <div className="flex items-center justify-center gap-4 mb-8">
                 <h2 className="text-2xl font-bold text-stone-900">Result Analysis</h2>
                 {result.imageUrl && (
                   <div className="bg-stone-100 p-1 rounded-lg flex text-xs font-semibold">
                      <button 
                        onClick={() => setViewMode('slider')}
                        className={`px-3 py-1.5 rounded-md transition-all ${viewMode === 'slider' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                      >
                        Slider
                      </button>
                      <button 
                        onClick={() => setViewMode('side-by-side')}
                        className={`px-3 py-1.5 rounded-md transition-all ${viewMode === 'side-by-side' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
                      >
                        Side-by-Side
                      </button>
                   </div>
                 )}
               </div>
               
               <div className="bg-white p-4 rounded-3xl shadow-xl border border-stone-100">
                 {result.imageUrl && imageAPreview ? (
                   <>
                    {viewMode === 'slider' ? (
                      <ImageComparison 
                        beforeImage={imageAPreview} 
                        afterImage={result.imageUrl}
                        beforeLabel="Original Building"
                        afterLabel="Retrofitted Design" 
                      />
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="relative rounded-xl overflow-hidden group">
                          <img src={imageAPreview} alt="Original" className="w-full h-full object-cover" />
                          <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md">Original</div>
                        </div>
                        <div className="relative rounded-xl overflow-hidden group">
                          <img src={result.imageUrl} alt="Retrofit" className="w-full h-full object-cover" />
                          <div className="absolute top-4 right-4 bg-yellow-400 text-stone-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">Retrofit</div>
                        </div>
                      </div>
                    )}
                   </>
                 ) : result.imageUrl ? (
                   <img 
                    src={result.imageUrl} 
                    alt="AI Generated Retrofit" 
                    className="w-full h-auto rounded-xl"
                   />
                 ) : (
                   <div className="h-64 flex items-center justify-center text-stone-400 bg-stone-50 rounded-xl">
                     No image data returned. The model might have output only text.
                   </div>
                 )}
               </div>

               {result.text && (
                 <div className="mt-6 bg-stone-100 p-6 rounded-xl border border-stone-200">
                    <h4 className="text-sm font-bold text-stone-500 uppercase tracking-wide mb-2">Model Reasoning</h4>
                    <p className="text-stone-800 whitespace-pre-wrap leading-relaxed">{result.text}</p>
                 </div>
               )}

               {result.imageUrl && (
                 <div className="flex justify-center mt-8">
                   <a 
                    href={result.imageUrl} 
                    download="retrofit-render.png"
                    className="inline-flex items-center px-6 py-3 border border-stone-300 shadow-sm text-sm font-medium rounded-lg text-stone-700 bg-white hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                   >
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                     Download Render
                   </a>
                 </div>
               )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;