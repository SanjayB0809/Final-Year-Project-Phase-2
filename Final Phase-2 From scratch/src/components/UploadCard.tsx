import { useCallback, useRef, useState } from "react";
import { Upload, Sparkles, Loader2, X } from "lucide-react";

interface UploadCardProps {
  onDetect: (file: File) => void;
  isLoading: boolean;
  imagePreview: string | null;
  onClear: () => void;
}

export function UploadCard({ onDetect, isLoading, imagePreview, onClear }: UploadCardProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.match(/image\/(png|jpeg|webp)/)) return;
    setSelectedFile(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleClear = () => {
    setSelectedFile(null);
    onClear();
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="rounded-[20px] bg-chef-card-dark p-6">
      {!imagePreview && !selectedFile ? (
        <div
          className={`rounded-2xl bg-chef-dropzone p-10 text-center cursor-pointer transition-all border-2 border-transparent ${isDragOver ? "dropzone-active" : ""}`}
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
          <Upload className="mx-auto mb-3 text-chef-text-mid" size={24} />
          <p className="text-[15px] text-chef-text-mid">Drop your ingredient photo here</p>
          <p className="text-[13px] text-chef-text-light mt-1">or click to browse · PNG, JPG, WEBP</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <img
              src={imagePreview || (selectedFile ? URL.createObjectURL(selectedFile) : "")}
              alt="Uploaded ingredients"
              className="w-full max-h-[500px] object-contain rounded-xl bg-chef-dropzone"
            />
            <button
              onClick={handleClear}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-chef-text-light/70 flex items-center justify-center hover:bg-chef-text-light transition-colors"
            >
              <X size={14} className="text-chef-card-white" />
            </button>
          </div>
          <button
            onClick={() => selectedFile && onDetect(selectedFile)}
            disabled={isLoading || !selectedFile}
            className="w-full h-12 rounded-[10px] bg-chef-green hover:bg-chef-green-dark disabled:opacity-70 disabled:cursor-not-allowed text-chef-card-white font-bold text-[15px] flex items-center justify-center gap-2 transition-colors"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin-slow" />
                Detecting ingredients & generating recipes...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Detect Ingredients & Generate Recipes
              </>
            )}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
        </div>
      )}
    </div>
  );
}
