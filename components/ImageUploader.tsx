import React, { ChangeEvent } from 'react';

interface ImageUploaderProps {
  label: string;
  subLabel: string;
  imagePreview: string | null;
  onFileSelect: (file: File) => void;
  id: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  label, 
  subLabel, 
  imagePreview, 
  onFileSelect,
  id 
}) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-lg font-semibold mb-2 text-stone-800">{label}</h3>
      <p className="text-sm text-stone-500 mb-4">{subLabel}</p>
      
      <div className="relative flex-grow min-h-[300px] border-2 border-dashed border-stone-300 rounded-xl bg-stone-100 overflow-hidden hover:border-stone-400 transition-colors group">
        <input
          type="file"
          id={id}
          accept="image/*"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        
        {imagePreview ? (
          <img 
            src={imagePreview} 
            alt={label} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-400 group-hover:text-stone-500">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            <span className="font-medium">Click to upload</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;