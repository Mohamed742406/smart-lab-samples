import { useState, useMemo } from 'react';
import { 
  Edit2, 
  CheckCircle, 
  Lock, 
  Unlock, 
  Eye, 
  Trash2,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  Printer,
  FileText,
  Image as ImageIcon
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Sample, UserRole, SampleStatus } from '@/types';

type SortField = 'id' | 'name' | 'material' | 'status' | 'dateAdded';
type SortDirection = 'asc' | 'desc';

interface SampleTableProps {
  samples: Sample[];
  userRole: UserRole;
  t: (key: string) => string;
  onEdit: (sample: Sample) => void;
  onApprove: (sampleId: string) => void;
  onLock: (sampleId: string) => void;
  onUnlock: (sampleId: string) => void;
  onDelete: (sampleId: string) => void;
  onCreateReport?: (sample: Sample) => void;
  onViewReport?: (sample: Sample) => void;
}

export const SampleTable = ({ 
  samples, 
  userRole, 
  t, 
  onEdit, 
  onApprove, 
  onLock, 
  onUnlock, 
  onDelete,
  onCreateReport,
  onViewReport
}: SampleTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<SampleStatus | 'all'>('all');
  const [viewSample, setViewSample] = useState<Sample | null>(null);
  const [deleteSampleId, setDeleteSampleId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>('dateAdded');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [viewImages, setViewImages] = useState<Sample | null>(null);
  const itemsPerPage = 5;
  const language = document.documentElement.lang as 'en' | 'ar';

  // Sort handler
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Filter and sort samples
  const filteredAndSortedSamples = useMemo(() => {
    let filtered = samples.filter((sample) => {
      const matchesSearch = 
        sample.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sample.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sample.material.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || sample.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortField) {
        case 'id':
          comparison = a.id.localeCompare(b.id);
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'material':
          comparison = a.material.localeCompare(b.material);
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
        case 'dateAdded':
          comparison = new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
          break;
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [samples, searchTerm, statusFilter, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedSamples.length / itemsPerPage);
  const paginatedSamples = filteredAndSortedSamples.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Export to Excel (CSV)
  const exportToExcel = () => {
    const headers = [
      t('sampleId'),
      t('sampleName'),
      t('material'),
      t('status'),
      t('dateAdded'),
      language === 'ar' ? 'أضيفت بواسطة' : 'Added By'
    ];

    const rows = filteredAndSortedSamples.map(sample => [
      sample.id,
      sample.name,
      t(sample.material),
      t(sample.status),
      sample.dateAdded,
      sample.addedBy
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `samples_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  // Export to PDF
  const exportToPDF = () => {
    window.print();
  };

  // Print
  const handlePrint = () => {
    window.print();
  };

  const getStatusBadge = (status: SampleStatus) => {
    const statusClasses = {
      pending: 'bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
      approved: 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800',
      locked: 'bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-100 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800',
      rejected: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
    };

    const statusLabels: Record<SampleStatus, string> = {
      pending: t('pending'),
      approved: t('approved'),
      locked: t('locked'),
      rejected: t('rejected'),
    };

    return (
      <Badge variant="outline" className={`${statusClasses[status]} font-medium`}>
        {statusLabels[status]}
      </Badge>
    );
  };

  const canEdit = (sample: Sample) => {
    return userRole === 'technician' && sample.status === 'pending';
  };

  const canApprove = (sample: Sample) => {
    return userRole === 'engineer' && sample.status === 'pending';
  };

  const canLock = (sample: Sample) => {
    return userRole === 'engineer' && sample.status === 'approved';
  };

  const canUnlock = (sample: Sample) => {
    return userRole === 'engineer' && sample.status === 'locked';
  };

  const canDelete = (sample: Sample) => {
    return userRole === 'technician' && sample.status === 'pending';
  };

  const canCreateReport = (sample: Sample) => {
    return userRole === 'engineer' && (sample.status === 'approved' || sample.status === 'locked');
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-4 h-4 text-navy-600" /> 
      : <ArrowDown className="w-4 h-4 text-navy-600" />;
  };

  const SortableHeader = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <th 
      className="px-6 py-4 text-left text-sm font-semibold text-navy-800 dark:text-gray-200 uppercase tracking-wider cursor-pointer hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors"
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center gap-2">
        {children}
        <SortIcon field={field} />
      </div>
    </th>
  );

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder={language === 'ar' ? 'البحث في العينات...' : 'Search samples...'}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
            />
          </div>
          
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as SampleStatus | 'all');
                setCurrentPage(1);
              }}
              className="border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg px-3 py-2 text-sm focus:border-navy-500 focus:ring-2 focus:ring-navy-200 outline-none"
            >
              <option value="all">{language === 'ar' ? 'جميع الحالات' : 'All Statuses'}</option>
              <option value="pending">{t('pending')}</option>
              <option value="approved">{t('approved')}</option>
              <option value="locked">{t('locked')}</option>
              <option value="rejected">{t('rejected')}</option>
            </select>
          </div>
        </div>

        {/* Export Actions */}
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 dark:border-gray-600 dark:text-gray-300">
                <Download className="w-4 h-4" />
                {language === 'ar' ? 'تصدير' : 'Export'}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
              <DropdownMenuItem 
                onClick={exportToExcel}
                className="dark:text-gray-200 dark:focus:bg-navy-800 cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2" />
                Excel
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={exportToPDF}
                className="dark:text-gray-200 dark:focus:bg-navy-800 cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2" />
                PDF
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={handlePrint}
                className="dark:text-gray-200 dark:focus:bg-navy-800 cursor-pointer"
              >
                <Printer className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'طباعة' : 'Print'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-navy-50 dark:bg-navy-900 border-b border-navy-100 dark:border-navy-800">
                <SortableHeader field="id">{t('sampleId')}</SortableHeader>
                <SortableHeader field="name">{t('sampleName')}</SortableHeader>
                <SortableHeader field="material">{t('material')}</SortableHeader>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-800 dark:text-gray-200 uppercase tracking-wider">
                  {language === 'ar' ? 'الصور' : 'Images'}
                </th>
                <SortableHeader field="status">{t('status')}</SortableHeader>
                <SortableHeader field="dateAdded">{t('dateAdded')}</SortableHeader>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-800 dark:text-gray-200 uppercase tracking-wider">
                  {t('actions')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {paginatedSamples.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                        <Search className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 dark:text-gray-400">
                        {language === 'ar' ? 'لا توجد عينات مطابقة' : 'No matching samples found'}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedSamples.map((sample, index) => (
                  <tr 
                    key={sample.id} 
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-navy-700 dark:text-navy-300 font-mono">{sample.id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900 dark:text-gray-100 font-medium">{sample.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{t(sample.material)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {sample.images && sample.images.length > 0 ? (
                        <button
                          onClick={() => setViewImages(sample)}
                          className="flex items-center gap-2 text-navy-600 hover:text-navy-800 dark:text-navy-400 dark:hover:text-navy-300"
                        >
                          <div className="flex -space-x-2">
                            {sample.images.slice(0, 3).map((img) => (
                              <div key={img.id} className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800 overflow-hidden">
                                <img src={img.url} alt="" className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                          {sample.images.length > 3 && (
                            <span className="text-xs text-gray-500">+{sample.images.length - 3}</span>
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(sample.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{sample.dateAdded}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        {/* View Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setViewSample(sample)}
                          className="text-navy-600 hover:text-navy-800 hover:bg-navy-50 dark:text-navy-400 dark:hover:text-navy-200 dark:hover:bg-navy-900/50 h-8 w-8"
                          title={t('view')}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>

                        {/* Edit Button */}
                        {canEdit(sample) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onEdit(sample)}
                            className="text-amber-600 hover:text-amber-800 hover:bg-amber-50 dark:text-amber-400 dark:hover:text-amber-200 dark:hover:bg-amber-900/50 h-8 w-8"
                            title={t('edit')}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        )}

                        {/* Create Report Button - Engineer only */}
                        {canCreateReport(sample) && onCreateReport && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onCreateReport(sample)}
                            className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-200 dark:hover:bg-blue-900/50 h-8 w-8"
                            title={language === 'ar' ? 'إنشاء تقرير' : 'Create Report'}
                          >
                            <FileText className="w-4 h-4" />
                          </Button>
                        )}

                        {/* View Report Button */}
                        {sample.hasDraftReport && onViewReport && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onViewReport(sample)}
                            className="text-purple-600 hover:text-purple-800 hover:bg-purple-50 dark:text-purple-400 dark:hover:text-purple-200 dark:hover:bg-purple-900/50 h-8 w-8"
                            title={language === 'ar' ? 'عرض التقرير' : 'View Report'}
                          >
                            <FileText className="w-4 h-4" />
                          </Button>
                        )}

                        {/* Approve Button */}
                        {canApprove(sample) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onApprove(sample.id)}
                            className="text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:text-emerald-200 dark:hover:bg-emerald-900/50 h-8 w-8"
                            title={t('approve')}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        )}

                        {/* Lock Button */}
                        {canLock(sample) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onLock(sample.id)}
                            className="text-rose-600 hover:text-rose-800 hover:bg-rose-50 dark:text-rose-400 dark:hover:text-rose-200 dark:hover:bg-rose-900/50 h-8 w-8"
                            title={t('lock')}
                          >
                            <Lock className="w-4 h-4" />
                          </Button>
                        )}

                        {/* Unlock Button */}
                        {canUnlock(sample) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onUnlock(sample.id)}
                            className="text-navy-600 hover:text-navy-800 hover:bg-navy-50 dark:text-navy-400 dark:hover:text-navy-200 dark:hover:bg-navy-900/50 h-8 w-8"
                            title={t('unlock')}
                          >
                            <Unlock className="w-4 h-4" />
                          </Button>
                        )}

                        {/* Delete Button */}
                        {canDelete(sample) && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteSampleId(sample.id)}
                            className="text-red-600 hover:text-red-800 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-200 dark:hover:bg-red-900/50 h-8 w-8"
                            title={t('delete')}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'ar' 
                ? `عرض ${(currentPage - 1) * itemsPerPage + 1} إلى ${Math.min(currentPage * itemsPerPage, filteredAndSortedSamples.length)} من ${filteredAndSortedSamples.length} عينة`
                : `Showing ${(currentPage - 1) * itemsPerPage + 1} to ${Math.min(currentPage * itemsPerPage, filteredAndSortedSamples.length)} of ${filteredAndSortedSamples.length} samples`
              }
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
      </div>

      {/* View Sample Dialog */}
      <Dialog open={!!viewSample} onOpenChange={() => setViewSample(null)}>
        <DialogContent className="max-w-md dark:bg-gray-900 dark:border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-navy-800 dark:text-white">{t('sampleDetails')}</DialogTitle>
          </DialogHeader>
          {viewSample && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('sampleId')}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200 font-mono">{viewSample.id}</p>
                </div>
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('sampleName')}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200">{viewSample.name}</p>
                </div>
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('material')}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200">{t(viewSample.material)}</p>
                </div>
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('status')}</p>
                  <div className="mt-1">{getStatusBadge(viewSample.status)}</div>
                </div>
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{t('dateAdded')}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200">{viewSample.dateAdded}</p>
                </div>
                <div className="bg-navy-50 dark:bg-navy-900/30 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{language === 'ar' ? 'أضيفت بواسطة' : 'Added By'}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200">{viewSample.addedBy}</p>
                </div>
              </div>

              {/* Images */}
              {viewSample.images && viewSample.images.length > 0 && (
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-2">{language === 'ar' ? 'الصور المرفقة' : 'Attached Images'}</p>
                  <div className="grid grid-cols-4 gap-2">
                    {viewSample.images.map((img) => (
                      <div key={img.id} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {viewSample.description && (
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-2">{t('description')}</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{viewSample.description}</p>
                </div>
              )}
              {viewSample.approvedBy && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{language === 'ar' ? 'معتمدة بواسطة' : 'Approved By'}</p>
                  <p className="font-medium text-navy-800 dark:text-navy-200">{viewSample.approvedBy}</p>
                  {viewSample.approvedDate && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{viewSample.approvedDate}</p>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* View Images Dialog */}
      <Dialog open={!!viewImages} onOpenChange={() => setViewImages(null)}>
        <DialogContent className="max-w-2xl dark:bg-gray-900 dark:border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-navy-800 dark:text-white flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              {language === 'ar' ? `صور ${viewImages?.name}` : `${viewImages?.name} Images`}
            </DialogTitle>
          </DialogHeader>
          {viewImages && viewImages.images && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
              {viewImages.images.map((img) => (
                <div key={img.id} className="aspect-square rounded-xl overflow-hidden bg-gray-100 group">
                  <img 
                    src={img.url} 
                    alt={img.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteSampleId} onOpenChange={() => setDeleteSampleId(null)}>
        <AlertDialogContent className="dark:bg-gray-900 dark:border-gray-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-navy-800 dark:text-white">
              {language === 'ar' ? 'تأكيد الحذف' : 'Confirm Delete'}
            </AlertDialogTitle>
            <AlertDialogDescription className="dark:text-gray-400">
              {t('confirmDelete')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600">
              {t('cancel')}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteSampleId) {
                  onDelete(deleteSampleId);
                  setDeleteSampleId(null);
                }
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              {t('delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SampleTable;
