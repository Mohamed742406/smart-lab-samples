import { useState, useEffect } from 'react';
import { Beaker, FileText, X, Camera, FileText as FileTextIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImageUpload } from './ImageUpload';
import type { Sample, MaterialType, SampleImage } from '@/types';

interface EditSampleDialogProps {
  sample: Sample | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (sample: Sample) => void;
  userName: string;
  t: (key: string) => string;
}

export const EditSampleDialog = ({ 
  sample, 
  open, 
  onOpenChange, 
  onSave, 
  userName,
  t 
}: EditSampleDialogProps) => {
  const [name, setName] = useState('');
  const [material, setMaterial] = useState<MaterialType>('soil');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<SampleImage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const language = document.documentElement.lang as 'en' | 'ar';

  const materials: MaterialType[] = ['soil', 'concrete', 'asphalt', 'steel', 'aggregate', 'water'];

  useEffect(() => {
    if (sample) {
      setName(sample.name);
      setMaterial(sample.material);
      setDescription(sample.description || '');
      setImages(sample.images || []);
    }
  }, [sample]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sample) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    onSave({
      ...sample,
      name,
      material,
      description,
      images,
    });
    
    setIsSubmitting(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-navy-800 dark:text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-navy-100 dark:bg-navy-800 flex items-center justify-center">
              <Beaker className="w-5 h-5 text-navy-600 dark:text-navy-300" />
            </div>
            {language === 'ar' ? 'تعديل العينة' : 'Edit Sample'}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details" className="gap-2">
              <FileTextIcon className="w-4 h-4" />
              {language === 'ar' ? 'التفاصيل' : 'Details'}
            </TabsTrigger>
            <TabsTrigger value="images" className="gap-2">
              <Camera className="w-4 h-4" />
              {language === 'ar' ? 'الصور' : 'Images'}
              {images.length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-navy-600 text-white rounded-full">
                  {images.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit}>
            <TabsContent value="details" className="space-y-5 mt-4">
              {/* Sample ID (Read-only) */}
              <div className="space-y-2">
                <Label className="text-navy-800 dark:text-gray-200 font-medium">
                  {t('sampleId')}
                </Label>
                <Input
                  type="text"
                  value={sample?.id || ''}
                  disabled
                  className="w-full py-3 h-12 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 rounded-lg cursor-not-allowed font-mono"
                />
              </div>

              {/* Sample Name */}
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-navy-500" />
                  {t('sampleName')}
                </Label>
                <Input
                  id="edit-name"
                  type="text"
                  placeholder={t('enterSampleName')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full py-3 h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg"
                  required
                />
              </div>

              {/* Material Selection */}
              <div className="space-y-2">
                <Label htmlFor="edit-material" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <Beaker className="w-4 h-4 text-navy-500" />
                  {t('material')}
                </Label>
                <Select value={material} onValueChange={(value) => setMaterial(value as MaterialType)}>
                  <SelectTrigger className="w-full py-3 h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg">
                    <SelectValue placeholder={t('selectMaterial')} />
                  </SelectTrigger>
                  <SelectContent>
                    {materials.map((mat) => (
                      <SelectItem key={mat} value={mat} className="py-2">
                        {t(mat)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="edit-description" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-navy-500" />
                  {t('description')}
                </Label>
                <Textarea
                  id="edit-description"
                  placeholder={t('enterDescription')}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full min-h-[100px] border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg resize-none"
                  rows={3}
                />
              </div>

              {/* Action Buttons */}
              <DialogFooter className="gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  {t('cancel')}
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-navy-600 hover:bg-navy-700 text-white font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {language === 'ar' ? 'جاري الحفظ...' : 'Saving...'}
                    </span>
                  ) : (
                    t('save')
                  )}
                </Button>
              </DialogFooter>
            </TabsContent>

            <TabsContent value="images" className="space-y-5 mt-4">
              <ImageUpload
                images={images}
                onImagesChange={setImages}
                userName={userName}
              />

              <DialogFooter className="gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="flex-1 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  {t('cancel')}
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-navy-600 hover:bg-navy-700 text-white font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {language === 'ar' ? 'جاري الحفظ...' : 'Saving...'}
                    </span>
                  ) : (
                    t('save')
                  )}
                </Button>
              </DialogFooter>
            </TabsContent>
          </form>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default EditSampleDialog;
