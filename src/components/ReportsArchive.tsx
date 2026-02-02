import { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  User, 
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Archive,
  CheckCircle,
  Clock,
  X,
  Printer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { EngineerReport } from '@/types';

interface ReportsArchiveProps {
  reports: EngineerReport[];
  t: (key: string) => string;
  onViewReport: (report: EngineerReport) => void;
}

export const ReportsArchive = ({ reports, t, onViewReport }: ReportsArchiveProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'draft' | 'final' | 'archived'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [viewReport, setViewReport] = useState<EngineerReport | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const language = document.documentElement.lang as 'en' | 'ar';

  // Filter reports
  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesSearch = 
        report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.sampleName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.engineerName.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
      
      const matchesDate = !dateFilter || report.createdAt.includes(dateFilter);
      
      return matchesSearch && matchesStatus && matchesDate;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [reports, searchTerm, statusFilter, dateFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredReports.length / itemsPerPage);
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: {
        class: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
        icon: Clock,
        label: language === 'ar' ? 'مسودة' : 'Draft',
      },
      final: {
        class: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800',
        icon: CheckCircle,
        label: language === 'ar' ? 'نهائي' : 'Final',
      },
      archived: {
        class: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
        icon: Archive,
        label: language === 'ar' ? 'مؤرشف' : 'Archived',
      },
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    const Icon = config.icon;

    return (
      <Badge variant="outline" className={`${config.class} font-medium flex items-center gap-1 w-fit`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </Badge>
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder={language === 'ar' ? 'البحث في التقارير...' : 'Search reports...'}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value as any);
                  setCurrentPage(1);
                }}
                className="border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2 text-sm focus:border-navy-500 focus:ring-2 focus:ring-navy-200 outline-none"
              >
                <option value="all">{language === 'ar' ? 'جميع الحالات' : 'All Statuses'}</option>
                <option value="draft">{language === 'ar' ? 'مسودات' : 'Drafts'}</option>
                <option value="final">{language === 'ar' ? 'نهائية' : 'Final'}</option>
                <option value="archived">{language === 'ar' ? 'مؤرشفة' : 'Archived'}</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <Input
                type="date"
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-40 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {language === 'ar' 
              ? `إجمالي التقارير: ${filteredReports.length}` 
              : `Total Reports: ${filteredReports.length}`}
          </p>
          {(searchTerm || statusFilter !== 'all' || dateFilter) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setDateFilter('');
                setCurrentPage(1);
              }}
              className="text-navy-600 hover:text-navy-700"
            >
              <X className="w-4 h-4 mr-1" />
              {language === 'ar' ? 'مسح الفلاتر' : 'Clear Filters'}
            </Button>
          )}
        </div>
      </div>

      {/* Reports Grid */}
      {paginatedReports.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-navy-50 dark:bg-navy-900/50 flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-navy-400" />
          </div>
          <h3 className="text-xl font-semibold text-navy-800 dark:text-white mb-2">
            {language === 'ar' ? 'لا توجد تقارير' : 'No Reports Found'}
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {language === 'ar' 
              ? 'لم يتم العثور على تقارير مطابقة لمعايير البحث' 
              : 'No reports match your search criteria'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedReports.map((report, index) => (
            <div
              key={report.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => {
                setViewReport(report);
                onViewReport(report);
              }}
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-navy-50 to-navy-100 dark:from-navy-900/50 dark:to-navy-800/50 px-4 py-3 border-b border-navy-100 dark:border-navy-800">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-navy-600 dark:text-navy-400" />
                    <span className="text-sm font-mono text-navy-600 dark:text-navy-400">{report.sampleId}</span>
                  </div>
                  {getStatusBadge(report.status)}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-4">
                <h4 className="font-semibold text-navy-800 dark:text-white mb-2 line-clamp-2 group-hover:text-navy-600 transition-colors">
                  {report.title}
                </h4>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {report.sampleName}
                </p>

                <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <User className="w-3 h-3" />
                    <span>{report.engineerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    <span>{report.createdAt}</span>
                  </div>
                </div>

                {report.attachments.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {language === 'ar' 
                        ? `${report.attachments.length} مرفق` 
                        : `${report.attachments.length} attachment${report.attachments.length > 1 ? 's' : ''}`}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Actions */}
              <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setViewReport(report);
                    onViewReport(report);
                  }}
                  className="text-navy-600 hover:text-navy-700"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  {language === 'ar' ? 'عرض' : 'View'}
                </Button>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-500 hover:text-navy-600"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-500 hover:text-navy-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrint();
                    }}
                  >
                    <Printer className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 px-6 py-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {language === 'ar' 
              ? `صفحة ${currentPage} من ${totalPages}`
              : `Page ${currentPage} of ${totalPages}`}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="dark:border-gray-600 dark:text-gray-300"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-gray-600 dark:text-gray-400 px-2">
              {currentPage} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="dark:border-gray-600 dark:text-gray-300"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* View Report Dialog */}
      <Dialog open={!!viewReport} onOpenChange={() => setViewReport(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto dark:bg-gray-900 dark:border-gray-700">
          {viewReport && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="text-xl font-bold text-navy-800 dark:text-white">
                      {viewReport.title}
                    </DialogTitle>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {viewReport.sampleId} - {viewReport.sampleName}
                    </p>
                  </div>
                  {getStatusBadge(viewReport.status)}
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Report Info */}
                <div className="grid grid-cols-2 gap-4 bg-navy-50 dark:bg-navy-900/30 p-4 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{language === 'ar' ? 'المهندس' : 'Engineer'}</p>
                    <p className="font-medium text-navy-800 dark:text-navy-200">{viewReport.engineerName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{language === 'ar' ? 'تاريخ الإنشاء' : 'Created Date'}</p>
                    <p className="font-medium text-navy-800 dark:text-navy-200">{viewReport.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('material')}</p>
                    <p className="font-medium text-navy-800 dark:text-navy-200">{t(viewReport.material)}</p>
                  </div>
                  {viewReport.updatedAt && (
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{language === 'ar' ? 'آخر تحديث' : 'Last Updated'}</p>
                      <p className="font-medium text-navy-800 dark:text-navy-200">{viewReport.updatedAt}</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div>
                  <h4 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">
                    {language === 'ar' ? 'محتوى التقرير' : 'Report Content'}
                  </h4>
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {viewReport.content}
                    </p>
                  </div>
                </div>

                {/* Conclusion */}
                <div>
                  <h4 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">
                    {language === 'ar' ? 'الخلاصة' : 'Conclusion'}
                  </h4>
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg">
                    <p className="text-sm text-emerald-800 dark:text-emerald-300">
                      {viewReport.conclusion}
                    </p>
                  </div>
                </div>

                {/* Recommendations */}
                {viewReport.recommendations && (
                  <div>
                    <h4 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">
                      {language === 'ar' ? 'التوصيات' : 'Recommendations'}
                    </h4>
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-lg">
                      <p className="text-sm text-amber-800 dark:text-amber-300">
                        {viewReport.recommendations}
                      </p>
                    </div>
                  </div>
                )}

                {/* Attachments */}
                {viewReport.attachments.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-navy-800 dark:text-white mb-2">
                      {language === 'ar' ? 'المرفقات' : 'Attachments'}
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      {viewReport.attachments.map((img) => (
                        <div key={img.id} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                          <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    variant="outline"
                    className="flex-1 dark:border-gray-600 dark:text-gray-300"
                    onClick={handlePrint}
                  >
                    <Printer className="w-4 h-4 mr-2" />
                    {language === 'ar' ? 'طباعة' : 'Print'}
                  </Button>
                  <Button
                    className="flex-1 bg-navy-600 hover:bg-navy-700"
                    onClick={() => {}}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {language === 'ar' ? 'تحميل PDF' : 'Download PDF'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReportsArchive;
