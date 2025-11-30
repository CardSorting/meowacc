import { useState, useRef } from 'react';
import { playUpload } from '../services/audio';

export const useFileUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      playUpload();
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const resetFile = () => {
    setFile(null);
    setPreview(null);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return {
    file,
    preview,
    fileInputRef,
    handleFileChange,
    resetFile,
    triggerFileInput,
  };
};

