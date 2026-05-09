import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/utils/cn";

interface ImageUploaderProps {
  onImageSelected: (file: File, previewUrl: string) => void;
  currentImage?: string | null;
  className?: string;
}

export default function ImageUploader({ onImageSelected, currentImage, className }: ImageUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    onImageSelected(file, url);
  }, [onImageSelected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className={cn("relative", className)}>
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={cn(
          "relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 overflow-hidden",
          dragOver
            ? "border-neon-cyan bg-neon-cyan/5 shadow-[0_0_50px_rgba(0,229,255,0.15)]"
            : "border-white/10 glass-light hover:border-neon-cyan/40 hover:bg-neon-cyan/5"
        )}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <AnimatePresence mode="wait">
          {currentImage ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative"
            >
              <img
                src={currentImage}
                alt="Aperçu"
                className="max-h-80 mx-auto rounded-xl object-contain"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <p className="mt-4 text-sm text-white/50">Cliquez pour changer l'image</p>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full glass-light border border-white/10 flex items-center justify-center">
                <svg className="w-10 h-10 text-neon-cyan/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              </div>
              <p className="text-lg font-medium text-white/70 mb-2">
                Glissez-déposez une image ici
              </p>
              <p className="text-sm text-white/35">
                ou cliquez pour parcourir • PNG, JPG, WEBP
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </motion.div>
    </div>
  );
}
