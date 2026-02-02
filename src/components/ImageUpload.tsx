import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, FileImage, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { SampleImage } from '@/types';

interface ImageUploadProps {
  images: SampleImage[];
  onImagesChange: (images: SampleImage[]) => void;
  userName: string;
  readOnly?: boolean;
}

export const ImageUpload = ({ images, onImagesChange, userName, readOnly = false }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const language = document.documentElement.lang as 'en' | 'ar';

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!readOnly) setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (readOnly) return;

    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(file => file.type.startsWith('image/'));
    handleFiles(files);
  };

  const handleFiles = async (files: File[]) => {
    if (files.length === 0) return;

    for (const file of files) {
      const uploadId = Math.random().toString(36).substr(2, 9);
      setUploading(uploadId);

      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create object URL for the image
      const imageUrl = URL.createObjectURL(file);

      const newImage: SampleImage = {
        id: `IMG-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        url: imageUrl,
        name: file.name,
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: userName,
      };

      onImagesChange([...images, newImage]);
      setUploading(null);

      toast.success(language === 'ar' ? 'تم رفع الصورة بنجاح' : 'Image uploaded successfully', {
        description: file.name,
      });
    }
  };

  const handleRemoveImage = (imageId: string) => {
    if (readOnly) return;
    onImagesChange(images.filter(img => img.id !== imageId));
    toast.success(language === 'ar' ? 'تم حذف الصورة' : 'Image removed');
  };

  const formatFileSize = (_fileName: string) => {
    // Simulate file size for demo
    const size = Math.floor(Math.random() * 2000) + 500;
    return size > 1024 ? `${(size / 1024).toFixed(1)} MB` : `${size} KB`;
  };

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      {!readOnly && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
            transition-all duration-300
            ${isDragging 
              ? 'border-navy-500 bg-navy-50 dark:bg-navy-900/30' 
              : 'border-gray-300 dark:border-gray-600 hover:border-navy-400 hover:bg-gray-50 dark:hover:bg-gray-800/50'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          
          <div className="flex flex-col items-center gap-3">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
              isDragging ? 'bg-navy-100 dark:bg-navy-800' : 'bg-gray-100 dark:bg-gray-800'
            }`}>
              {uploading ? (
                <Loader2 className="w-8 h-8 text-navy-600 dark:text-navy-400 animate-spin" />
              ) : (
                <Upload className={`w-8 h-8 transition-colors ${
                  isDragging ? 'text-navy-600 dark:text-navy-400' : 'text-gray-400'
                }`} />
              )}
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {language === 'ar' ? 'اسحب الصور هنا أو انقر للاختيار' : 'Drag images here or click to browse'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {language === 'ar' ? 'PNG, JPG, GIF حتى 10 ميجا' : 'PNG, JPG, GIF up to 10MB'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Images Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={image.id}
              className="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-300 animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Preview */}
              <div className="aspect-square relative overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img
                  src={image.url}
                  alt={image.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(image.url, '_blank');
                    }}
                    className="bg-white/90 hover:bg-white"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </Button>
                  
                  {!readOnly && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveImage(image.id);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Image Info */}
              <div className="p-3">
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate" title={image.name}>
                  {image.name}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatFileSize(image.name)}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {image.uploadedAt}
                  </span>
                </div>
              </div>

              {/* Success indicator */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {images.length === 0 && readOnly && (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
          <FileImage className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {language === 'ar' ? 'لا توجد صور مرفقة' : 'No images attached'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
