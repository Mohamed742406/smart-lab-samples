import { useState } from 'react';
import { Bell, Search, Beaker, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { toast } from 'sonner';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import { Sidebar } from './Sidebar';
import { SampleTable } from './SampleTable';
import { AddSampleForm } from './AddSampleForm';
import { StatsCharts } from './StatsCharts';
import { EditSampleDialog } from './EditSampleDialog';
import { EngineerReportForm } from './EngineerReportForm';
import { ReportsArchive } from './ReportsArchive';
import type { Sample, UserRole, MaterialType, EngineerReport } from '@/types';
import type { Language } from '@/i18n/translations';

type Theme = 'light' | 'dark' | 'system';

interface DashboardProps {
  userRole: UserRole;
  userName: string;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  isDark: boolean;
  onLogout: () => void;
  t: (key: string) => string;
}

// Mock data for samples with images
const generateMockSamples = (): Sample[] => [
  {
    id: 'SMP-2026-001',
    name: 'Soil Sample A-12',
    material: 'soil',
    status: 'pending',
    dateAdded: '2026-02-01',
    description: 'Soil sample from construction site A, sector 12',
    addedBy: 'Ahmed Hassan',
    images: [
      { id: 'IMG-1', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200&h=200&fit=crop', name: 'soil-1.jpg', uploadedAt: '2026-02-01', uploadedBy: 'Ahmed Hassan' },
      { id: 'IMG-2', url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=200&h=200&fit=crop', name: 'soil-2.jpg', uploadedAt: '2026-02-01', uploadedBy: 'Ahmed Hassan' },
    ],
    hasDraftReport: false,
  },
  {
    id: 'SMP-2026-002',
    name: 'Concrete Mix B-05',
    material: 'concrete',
    status: 'approved',
    dateAdded: '2026-01-28',
    description: 'Concrete mix for foundation testing',
    addedBy: 'Mohamed Ali',
    approvedBy: 'Eng. Sarah Khan',
    approvedDate: '2026-01-30',
    images: [
      { id: 'IMG-3', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=200&h=200&fit=crop', name: 'concrete-1.jpg', uploadedAt: '2026-01-28', uploadedBy: 'Mohamed Ali' },
    ],
    hasDraftReport: true,
    draftReportDate: '2026-01-30',
  },
  {
    id: 'SMP-2026-003',
    name: 'Asphalt Core C-08',
    material: 'asphalt',
    status: 'locked',
    dateAdded: '2026-01-25',
    description: 'Asphalt core sample from highway project',
    addedBy: 'Khaled Omar',
    approvedBy: 'Eng. Sarah Khan',
    approvedDate: '2026-01-27',
    images: [
      { id: 'IMG-4', url: 'https://images.unsplash.com/photo-1518005068251-37900150dfca?w=200&h=200&fit=crop', name: 'asphalt-1.jpg', uploadedAt: '2026-01-25', uploadedBy: 'Khaled Omar' },
      { id: 'IMG-5', url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=200&h=200&fit=crop', name: 'asphalt-2.jpg', uploadedAt: '2026-01-25', uploadedBy: 'Khaled Omar' },
      { id: 'IMG-6', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=200&fit=crop', name: 'asphalt-3.jpg', uploadedAt: '2026-01-25', uploadedBy: 'Khaled Omar' },
    ],
    hasDraftReport: true,
    draftReportDate: '2026-01-28',
  },
  {
    id: 'SMP-2026-004',
    name: 'Steel Reinforcement D-03',
    material: 'steel',
    status: 'pending',
    dateAdded: '2026-02-02',
    description: 'Steel reinforcement bars quality check',
    addedBy: 'Ahmed Hassan',
    images: [],
    hasDraftReport: false,
  },
  {
    id: 'SMP-2026-005',
    name: 'Aggregate Mix E-15',
    material: 'aggregate',
    status: 'approved',
    dateAdded: '2026-01-20',
    description: 'Aggregate mix for concrete production',
    addedBy: 'Mohamed Ali',
    approvedBy: 'Eng. Sarah Khan',
    approvedDate: '2026-01-22',
    images: [
      { id: 'IMG-7', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=200&fit=crop', name: 'aggregate-1.jpg', uploadedAt: '2026-01-20', uploadedBy: 'Mohamed Ali' },
    ],
    hasDraftReport: false,
  },
  {
    id: 'SMP-2026-006',
    name: 'Water Quality F-01',
    material: 'water',
    status: 'rejected',
    dateAdded: '2026-01-15',
    description: 'Water sample for quality analysis',
    addedBy: 'Khaled Omar',
    images: [
      { id: 'IMG-8', url: 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=200&h=200&fit=crop', name: 'water-1.jpg', uploadedAt: '2026-01-15', uploadedBy: 'Khaled Omar' },
    ],
    hasDraftReport: false,
  },
  {
    id: 'SMP-2026-007',
    name: 'Soil Sample G-22',
    material: 'soil',
    status: 'pending',
    dateAdded: '2026-02-02',
    description: 'Soil sample from new project site',
    addedBy: 'Ahmed Hassan',
    images: [
      { id: 'IMG-9', url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop', name: 'soil-3.jpg', uploadedAt: '2026-02-02', uploadedBy: 'Ahmed Hassan' },
      { id: 'IMG-10', url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200&h=200&fit=crop', name: 'soil-4.jpg', uploadedAt: '2026-02-02', uploadedBy: 'Ahmed Hassan' },
    ],
    hasDraftReport: false,
  },
  {
    id: 'SMP-2026-008',
    name: 'Concrete Core H-09',
    material: 'concrete',
    status: 'locked',
    dateAdded: '2026-01-10',
    description: 'Concrete core for strength testing',
    addedBy: 'Mohamed Ali',
    approvedBy: 'Eng. Sarah Khan',
    approvedDate: '2026-01-12',
    images: [
      { id: 'IMG-11', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=200&h=200&fit=crop', name: 'concrete-2.jpg', uploadedAt: '2026-01-10', uploadedBy: 'Mohamed Ali' },
    ],
    hasDraftReport: true,
    draftReportDate: '2026-01-14',
  },
];

// Mock reports archive
const generateMockReports = (): EngineerReport[] => [
  {
    id: 'RPT-2026-001',
    sampleId: 'SMP-2026-002',
    sampleName: 'Concrete Mix B-05',
    material: 'concrete',
    title: 'Concrete Mix Analysis Report',
    content: 'Comprehensive analysis of concrete mix B-05 shows compressive strength of 35 MPa at 28 days. The mix design meets all project specifications and industry standards. Slump test results indicate proper workability for intended application.',
    conclusion: 'The concrete mix B-05 is APPROVED for use in foundation works. All tested parameters meet or exceed project requirements.',
    recommendations: 'Monitor curing process for first 7 days. Maintain proper moisture levels during curing period.',
    engineerName: 'Eng. Sarah Khan',
    createdAt: '2026-01-30',
    updatedAt: '2026-01-30',
    status: 'final',
    attachments: [],
  },
  {
    id: 'RPT-2026-002',
    sampleId: 'SMP-2026-003',
    sampleName: 'Asphalt Core C-08',
    material: 'asphalt',
    title: 'Asphalt Core Density Test Report',
    content: 'Density testing of asphalt core C-08 indicates excellent compaction with 96% of theoretical maximum density. Extraction test shows 5.2% asphalt content, within specified range. Aggregate gradation analysis confirms compliance with project mix design.',
    conclusion: 'The asphalt core C-08 meets all quality control criteria. Material is APPROVED for highway construction.',
    recommendations: 'Continue with current paving procedures. Maintain rolling pattern for optimal compaction.',
    engineerName: 'Eng. Sarah Khan',
    createdAt: '2026-01-28',
    updatedAt: '2026-01-29',
    status: 'final',
    attachments: [
      { id: 'ATT-1', url: 'https://images.unsplash.com/photo-1518005068251-37900150dfca?w=200&h=200&fit=crop', name: 'test-result.jpg', uploadedAt: '2026-01-28', uploadedBy: 'Eng. Sarah Khan' },
    ],
  },
  {
    id: 'RPT-2026-003',
    sampleId: 'SMP-2026-008',
    sampleName: 'Concrete Core H-09',
    material: 'concrete',
    title: 'Concrete Core Strength Test - Draft',
    content: 'Initial testing of concrete core H-09 shows promising results. Core extraction performed according to ASTM C42. Preliminary compressive strength readings are being analyzed.',
    conclusion: 'Pending final analysis...',
    recommendations: '',
    engineerName: 'Eng. Sarah Khan',
    createdAt: '2026-01-14',
    updatedAt: '2026-01-14',
    status: 'draft',
    attachments: [],
  },
];

export const Dashboard = ({ 
  userRole, 
  userName, 
  language, 
  onLanguageChange, 
  theme,
  onThemeChange,
  isDark,
  onLogout, 
  t 
}: DashboardProps) => {
  const [activeView, setActiveView] = useState('view-samples');
  const [samples, setSamples] = useState<Sample[]>(generateMockSamples());
  const [reports, setReports] = useState<EngineerReport[]>(generateMockReports());
  const [editingSample, setEditingSample] = useState<Sample | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [reportSample, setReportSample] = useState<Sample | null>(null);
  const [existingReport, setExistingReport] = useState<EngineerReport | undefined>();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Stats
  const stats = {
    total: samples.length,
    pending: samples.filter((s) => s.status === 'pending').length,
    approved: samples.filter((s) => s.status === 'approved').length,
    locked: samples.filter((s) => s.status === 'locked').length,
  };

  const handleAddSample = (sampleData: { name: string; material: MaterialType; description: string; images: any[] }) => {
    const newSample: Sample = {
      id: `SMP-2026-${String(samples.length + 1).padStart(3, '0')}`,
      name: sampleData.name,
      material: sampleData.material,
      status: 'pending',
      dateAdded: new Date().toISOString().split('T')[0],
      description: sampleData.description,
      addedBy: userName,
      images: sampleData.images,
      hasDraftReport: false,
    };

    setSamples((prev) => [newSample, ...prev]);
    setActiveView('view-samples');
    
    toast.success(t('sampleAdded'), {
      description: `${sampleData.name} ${language === 'ar' ? 'تمت إضافتها بنجاح' : 'has been added successfully'}`,
    });
  };

  const handleEditClick = (sample: Sample) => {
    setEditingSample(sample);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = (updatedSample: Sample) => {
    setSamples((prev) =>
      prev.map((s) => (s.id === updatedSample.id ? updatedSample : s))
    );
    
    toast.success(t('sampleUpdated'), {
      description: `${updatedSample.name} ${language === 'ar' ? 'تم تحديثها بنجاح' : 'has been updated successfully'}`,
    });
  };

  const handleApproveSample = (sampleId: string) => {
    setSamples((prev) =>
      prev.map((s) =>
        s.id === sampleId
          ? { ...s, status: 'approved', approvedBy: userName, approvedDate: new Date().toISOString().split('T')[0] }
          : s
      )
    );
    
    toast.success(t('sampleApproved'), {
      description: language === 'ar' ? 'تم اعتماد العينة بنجاح' : 'Sample has been approved',
    });
  };

  const handleLockSample = (sampleId: string) => {
    setSamples((prev) =>
      prev.map((s) => (s.id === sampleId ? { ...s, status: 'locked' } : s))
    );
    
    toast.success(t('sampleLocked'), {
      description: language === 'ar' ? 'تم إغلاق العينة بنجاح' : 'Sample has been locked',
    });
  };

  const handleUnlockSample = (sampleId: string) => {
    setSamples((prev) =>
      prev.map((s) => (s.id === sampleId ? { ...s, status: 'approved' } : s))
    );
    
    toast.success(language === 'ar' ? 'تم فتح العينة' : 'Sample Unlocked', {
      description: language === 'ar' ? 'تم فتح العينة بنجاح' : 'Sample has been unlocked',
    });
  };

  const handleDeleteSample = (sampleId: string) => {
    setSamples((prev) => prev.filter((s) => s.id !== sampleId));
    
    toast.success(language === 'ar' ? 'تم الحذف' : 'Deleted', {
      description: language === 'ar' ? 'تم حذف العينة بنجاح' : 'Sample has been deleted',
    });
  };

  const handleCreateReport = (sample: Sample) => {
    setReportSample(sample);
    setExistingReport(undefined);
    setActiveView('create-report');
  };

  const handleViewReport = (sample: Sample) => {
    const report = reports.find(r => r.sampleId === sample.id);
    if (report) {
      setReportSample(sample);
      setExistingReport(report);
      setActiveView('create-report');
    }
  };

  const handleSaveReport = (report: EngineerReport) => {
    setReports(prev => {
      const existing = prev.findIndex(r => r.id === report.id);
      if (existing >= 0) {
        return prev.map(r => r.id === report.id ? report : r);
      }
      return [...prev, report];
    });
  };

  const handleSubmitReport = (report: EngineerReport) => {
    setReports(prev => {
      const existing = prev.findIndex(r => r.id === report.id);
      if (existing >= 0) {
        return prev.map(r => r.id === report.id ? report : r);
      }
      return [...prev, report];
    });
    
    // Update sample to indicate it has a report
    if (reportSample) {
      setSamples(prev =>
        prev.map(s =>
          s.id === reportSample.id
            ? { ...s, hasDraftReport: true, draftReportDate: report.createdAt }
            : s
        )
      );
    }
    
    setActiveView('reports-archive');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'add-sample':
        return (
          <AddSampleForm
            t={t}
            userName={userName}
            onSubmit={handleAddSample}
          />
        );
      
      case 'view-samples':
        return (
          <>
            <StatsCharts samples={samples} t={t} isDark={isDark} />
            <SampleTable
              samples={samples}
              userRole={userRole}
              t={t}
              onEdit={handleEditClick}
              onApprove={handleApproveSample}
              onLock={handleLockSample}
              onUnlock={handleUnlockSample}
              onDelete={handleDeleteSample}
              onCreateReport={userRole === 'engineer' ? handleCreateReport : undefined}
              onViewReport={handleViewReport}
            />
          </>
        );

      case 'create-report':
        return reportSample ? (
          <EngineerReportForm
            sample={reportSample}
            existingReport={existingReport}
            userName={userName}
            onSave={handleSaveReport}
            onSubmit={handleSubmitReport}
            onCancel={() => setActiveView('view-samples')}
            t={t}
          />
        ) : null;

      case 'reports-archive':
        return (
          <ReportsArchive
            reports={reports}
            t={t}
            onViewReport={(report) => {
              const sample = samples.find(s => s.id === report.sampleId);
              if (sample) {
                setReportSample(sample);
                setExistingReport(report);
                setActiveView('create-report');
              }
            }}
          />
        );
      
      case 'reports':
        return (
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-navy-50 dark:bg-navy-900/50 flex items-center justify-center mx-auto mb-4">
              <Beaker className="w-10 h-10 text-navy-400" />
            </div>
            <h3 className="text-xl font-semibold text-navy-800 dark:text-white mb-2">
              {language === 'ar' ? 'التقارير قريباً' : 'Reports Coming Soon'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {language === 'ar' 
                ? 'سيتوفر هذا القسم قريباً' 
                : 'This section will be available soon'}
            </p>
          </div>
        );
      
      case 'settings':
        return (
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-navy-50 dark:bg-navy-900/50 flex items-center justify-center mx-auto mb-4">
              <Beaker className="w-10 h-10 text-navy-400" />
            </div>
            <h3 className="text-xl font-semibold text-navy-800 dark:text-white mb-2">
              {language === 'ar' ? 'الإعدادات قريباً' : 'Settings Coming Soon'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {language === 'ar' 
                ? 'سيتوفر هذا القسم قريباً' 
                : 'This section will be available soon'}
            </p>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 overflow-hidden`}>
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          userRole={userRole}
          userName={userName}
          t={t}
          onLogout={onLogout}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Left Section */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:flex"
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              {/* Search */}
              <div className="relative hidden sm:block w-64 lg:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder={language === 'ar' ? 'البحث...' : 'Search...'}
                  className="pl-10 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <ThemeToggle theme={theme} onThemeChange={onThemeChange} t={t} />
              
              {/* Language Toggle */}
              <LanguageToggle
                language={language}
                onLanguageChange={onLanguageChange}
                t={t as (key: 'english' | 'arabic' | 'languageToggle') => string}
              />

              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>

              {/* User Profile */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-navy-600 text-white text-sm">
                    {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{userName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{userRole}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-6">
          {/* Welcome Section */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-navy-800 dark:text-white">{t('dashboardTitle')}</h1>
            <p className="text-gray-600 dark:text-gray-400">{t('welcomeMessage')}</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('totalSamples')}</p>
                  <p className="text-2xl font-bold text-navy-800 dark:text-white">{stats.total}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-navy-100 dark:bg-navy-900/50 flex items-center justify-center">
                  <Beaker className="w-6 h-6 text-navy-600 dark:text-navy-400" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('pending')}</p>
                  <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800">
                    {stats.pending}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('approved')}</p>
                  <p className="text-2xl font-bold text-emerald-600">{stats.approved}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800">
                    {stats.approved}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('locked')}</p>
                  <p className="text-2xl font-bold text-rose-600">{stats.locked}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                  <Badge variant="outline" className="bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800">
                    {stats.locked}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          {renderContent()}
        </div>
      </main>

      {/* Edit Sample Dialog */}
      <EditSampleDialog
        sample={editingSample}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSave={handleSaveEdit}
        userName={userName}
        t={t}
      />
    </div>
  );
};

export default Dashboard;
