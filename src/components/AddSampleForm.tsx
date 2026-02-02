import { useState } from 'react';
import { Beaker, FileText, Calendar, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ImageUpload } from './ImageUpload';
import type { MaterialType, SampleImage } from '@/types';

interface AddSampleFormProps {
  t: (key: string) => string;
  userName: string;
  onSubmit: (sample: {
    name: string;
    material: MaterialType;
    description: string;
    images: SampleImage[];
  }) => void;
}

export const AddSampleForm = ({ t, userName, onSubmit }: AddSampleFormProps) => {
  const [name, setName] = useState('');
  const [material, setMaterial] = useState<MaterialType>('soil');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<SampleImage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const language = document.documentElement.lang as 'en' | 'ar';

  const materials: MaterialType[] = ['soil', 'concrete', 'asphalt', 'steel', 'aggregate', 'water'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    onSubmit({
      name,
      material,
      description,
      images,
    });
    
    setIsSubmitting(false);
    
    // Reset form
    setName('');
    setMaterial('soil');
    setDescription('');
    setImages([]);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-navy-50 dark:bg-navy-900/50 px-6 py-4 border-b border-navy-100 dark:border-navy-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-navy-600 flex items-center justify-center">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 dark:text-white">{t('addNewSample')}</h2>
              <p className="text-sm text-navy-600 dark:text-navy-300">
                {language === 'ar' 
                  ? 'أدخل تفاصيل العينة الجديدة والصور المرفقة' 
                  : 'Enter details and attach images for the new sample'}
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="px-6 pt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="details" className="gap-2">
                <FileText className="w-4 h-4" />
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
          </div>

          <form onSubmit={handleSubmit}>
            <TabsContent value="details" className="p-6 space-y-6 mt-0">
              {/* Sample Name */}
              <div className="space-y-2">
                <Label htmlFor="sampleName" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-navy-500" />
                  {t('sampleName')}
                </Label>
                <Input
                  id="sampleName"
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
                <Label htmlFor="material" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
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
                <Label htmlFor="description" className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4 text-navy-500" />
                  {t('description')}
                </Label>
                <Textarea
                  id="description"
                  placeholder={t('enterDescription')}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full min-h-[120px] border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg resize-none"
                  rows={4}
                />
              </div>

              {/* Date (Auto-generated, read-only) */}
              <div className="space-y-2">
                <Label className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-navy-500" />
                  {t('dateAdded')}
                </Label>
                <Input
                  type="text"
                  value={new Date().toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                  disabled
                  className="w-full py-3 h-12 bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-gray-700 rounded-lg cursor-not-allowed"
                />
              </div>

              {/* Next Button */}
              <div className="flex justify-end">
                <Button
                  type="button"
                  onClick={() => setActiveTab('images')}
                  className="bg-navy-600 hover:bg-navy-700 text-white"
                >
                  {language === 'ar' ? 'التالي: إضافة الصور' : 'Next: Add Images'}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="images" className="p-6 space-y-6 mt-0">
              <ImageUpload
                images={images}
                onImagesChange={setImages}
                userName={userName}
              />

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveTab('details')}
                  className="flex-1 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  {language === 'ar' ? 'السابق' : 'Back'}
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting || !name}
                  className="flex-1 bg-navy-600 hover:bg-navy-700 text-white font-semibold py-3 h-12 rounded-lg transition-all duration-200"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      {language === 'ar' ? 'جاري الإرسال...' : 'Submitting...'}
                    </span>
                  ) : (
                    t('submit')
                  )}
                </Button>
              </div>
            </TabsContent>
          </form>
        </Tabs>
      </div>
    </div>
  );
};

export default AddSampleForm;
