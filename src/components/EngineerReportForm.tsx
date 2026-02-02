import { useState } from 'react';
import { FileText, Save, X, Camera, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ImageUpload } from './ImageUpload';
import type { Sample, SampleImage, EngineerReport } from '@/types';

interface EngineerReportFormProps {
  sample: Sample;
  existingReport?: EngineerReport;
  userName: string;
  onSave: (report: EngineerReport) => void;
  onSubmit: (report: EngineerReport) => void;
  onCancel: () => void;
  t: (key: string) => string;
}

export const EngineerReportForm = ({ 
  sample, 
  existingReport, 
  userName, 
  onSave, 
  onSubmit, 
  onCancel,
  t 
}: EngineerReportFormProps) => {
  const [title, setTitle] = useState(existingReport?.title || '');
  const [content, setContent] = useState(existingReport?.content || '');
  const [conclusion, setConclusion] = useState(existingReport?.conclusion || '');
  const [recommendations, setRecommendations] = useState(existingReport?.recommendations || '');
  const [attachments, setAttachments] = useState<SampleImage[]>(existingReport?.attachments || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const language = document.documentElement.lang as 'en' | 'ar';

  const createReportObject = (status: 'draft' | 'final'): EngineerReport => {
    return {
      id: existingReport?.id || `RPT-${Date.now()}`,
      sampleId: sample.id,
      sampleName: sample.name,
      material: sample.material,
      title: title || `${language === 'ar' ? 'تقرير' : 'Report'} - ${sample.name}`,
      content,
      conclusion,
      recommendations,
      engineerName: userName,
      createdAt: existingReport?.createdAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      status,
      attachments,
    };
  };

  const handleSaveDraft = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const report = createReportObject('draft');
    onSave(report);
    
    toast.success(language === 'ar' ? 'تم حفظ المسودة' : 'Draft saved', {
      description: language === 'ar' ? 'تم حفظ التقرير كمسودة' : 'Report saved as draft',
    });
    setIsSubmitting(false);
  };

  const handleSubmitFinal = async () => {
    if (!title || !content || !conclusion) {
      toast.error(language === 'ar' ? 'الرجاء ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const report = createReportObject('final');
    onSubmit(report);
    
    toast.success(language === 'ar' ? 'تم اعتماد التقرير' : 'Report finalized', {
      description: language === 'ar' ? 'تم اعتماد التقرير بنجاح' : 'Report has been finalized successfully',
    });
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-navy-600 to-navy-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {language === 'ar' ? 'تقرير المهندس' : 'Engineer Report'}
                </h2>
                <p className="text-navy-200 text-sm">
                  {sample.id} - {sample.name}
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-white/10 text-white border-white/30">
              {t(sample.material)}
            </Badge>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Report Title */}
          <div className="space-y-2">
            <Label htmlFor="report-title" className="text-navy-800 dark:text-gray-200 font-medium">
              {language === 'ar' ? 'عنوان التقرير *' : 'Report Title *'}
            </Label>
            <Input
              id="report-title"
              type="text"
              placeholder={language === 'ar' ? 'أدخل عنوان التقرير' : 'Enter report title'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full py-3 h-12 border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg"
            />
          </div>

          {/* Sample Images Reference */}
          {sample.images && sample.images.length > 0 && (
            <div className="bg-navy-50 dark:bg-navy-900/30 rounded-lg p-4">
              <h4 className="text-sm font-medium text-navy-800 dark:text-navy-300 mb-3 flex items-center gap-2">
                <Camera className="w-4 h-4" />
                {language === 'ar' ? 'صور العينة المرجعية:' : 'Sample Reference Images:'}
              </h4>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {sample.images.map((img) => (
                  <div key={img.id} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Report Content */}
          <div className="space-y-2">
            <Label htmlFor="report-content" className="text-navy-800 dark:text-gray-200 font-medium">
              {language === 'ar' ? 'محتوى التقرير *' : 'Report Content *'}
            </Label>
            <Textarea
              id="report-content"
              placeholder={language === 'ar' 
                ? 'أدخل تفاصيل التحليل والاختبارات المنجزة...' 
                : 'Enter analysis details and completed tests...'}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[200px] border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg resize-none"
              rows={8}
            />
          </div>

          {/* Conclusion */}
          <div className="space-y-2">
            <Label htmlFor="report-conclusion" className="text-navy-800 dark:text-gray-200 font-medium">
              {language === 'ar' ? 'الخلاصة *' : 'Conclusion *'}
            </Label>
            <Textarea
              id="report-conclusion"
              placeholder={language === 'ar' ? 'أدخل خلاصة التقرير...' : 'Enter report conclusion...'}
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              className="w-full min-h-[100px] border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg resize-none"
              rows={4}
            />
          </div>

          {/* Recommendations */}
          <div className="space-y-2">
            <Label htmlFor="report-recommendations" className="text-navy-800 dark:text-gray-200 font-medium">
              {language === 'ar' ? 'التوصيات (اختياري)' : 'Recommendations (Optional)'}
            </Label>
            <Textarea
              id="report-recommendations"
              placeholder={language === 'ar' ? 'أدخل التوصيات...' : 'Enter recommendations...'}
              value={recommendations}
              onChange={(e) => setRecommendations(e.target.value)}
              className="w-full min-h-[80px] border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:border-navy-500 focus:ring-navy-200 rounded-lg resize-none"
              rows={3}
            />
          </div>

          {/* Attachments */}
          <div className="space-y-3">
            <Label className="text-navy-800 dark:text-gray-200 font-medium flex items-center gap-2">
              <Camera className="w-4 h-4" />
              {language === 'ar' ? 'المرفقات الإضافية' : 'Additional Attachments'}
            </Label>
            <ImageUpload
              images={attachments}
              onImagesChange={setAttachments}
              userName={userName}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold py-3 h-12 rounded-lg transition-all duration-200"
            >
              <X className="w-4 h-4 mr-2" />
              {t('cancel')}
            </Button>
            
            <Button
              type="button"
              variant="secondary"
              onClick={handleSaveDraft}
              disabled={isSubmitting}
              className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold py-3 h-12 rounded-lg transition-all duration-200"
            >
              <Save className="w-4 h-4 mr-2" />
              {language === 'ar' ? 'حفظ مسودة' : 'Save Draft'}
            </Button>
            
            <Button
              type="button"
              onClick={handleSubmitFinal}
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
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {language === 'ar' ? 'اعتماد التقرير' : 'Finalize Report'}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineerReportForm;
