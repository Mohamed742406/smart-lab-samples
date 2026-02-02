export type Language = 'en' | 'ar';

export interface Translations {
  // Language & Theme
  languageToggle: string;
  english: string;
  arabic: string;
  light: string;
  dark: string;
  system: string;
  
  // Login Screen
  loginTitle: string;
  loginSubtitle: string;
  username: string;
  usernamePlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  role: string;
  selectRole: string;
  technician: string;
  engineer: string;
  loginButton: string;
  
  // Dashboard
  dashboardTitle: string;
  welcomeMessage: string;
  
  // Sidebar Navigation
  addSample: string;
  viewSamples: string;
  reports: string;
  settings: string;
  logout: string;
  profile: string;
  notifications: string;
  
  // Data Table
  sampleId: string;
  sampleName: string;
  material: string;
  status: string;
  dateAdded: string;
  actions: string;
  
  // Status
  pending: string;
  approved: string;
  locked: string;
  rejected: string;
  
  // Actions
  edit: string;
  approve: string;
  lock: string;
  unlock: string;
  view: string;
  delete: string;
  save: string;
  cancel: string;
  
  // Sample Form
  addNewSample: string;
  sampleDetails: string;
  enterSampleName: string;
  selectMaterial: string;
  description: string;
  enterDescription: string;
  submit: string;
  
  // Messages
  sampleAdded: string;
  sampleUpdated: string;
  sampleApproved: string;
  sampleLocked: string;
  confirmDelete: string;
  
  // Materials
  soil: string;
  concrete: string;
  asphalt: string;
  steel: string;
  aggregate: string;
  water: string;
  
  // Stats
  totalSamples: string;
  thisMonth: string;
  pendingApproval: string;
  approvedSamples: string;
  
  // Footer
  copyright: string;
  poweredBy: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    languageToggle: 'Language',
    english: 'English',
    arabic: 'العربية',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    
    loginTitle: 'Smart Tech Laboratory',
    loginSubtitle: 'Sample Archiving System',
    username: 'Username / اسم المستخدم',
    usernamePlaceholder: 'Enter your username',
    password: 'Password / كلمة المرور',
    passwordPlaceholder: 'Enter your password',
    role: 'Role / الدور',
    selectRole: 'Select Role / اختر الدور',
    technician: 'Technician (فني)',
    engineer: 'Engineer (مهندس)',
    loginButton: 'Sign In / تسجيل الدخول',
    
    dashboardTitle: 'Sample Dashboard',
    welcomeMessage: 'Welcome to Smart Tech Laboratory Sample Archiving System',
    
    addSample: 'Add Sample / إضافة عينة',
    viewSamples: 'View Samples / عرض العينات',
    reports: 'Reports / تقارير',
    settings: 'Settings / إعدادات',
    logout: 'Logout / تسجيل الخروج',
    profile: 'Profile / الملف الشخصي',
    notifications: 'Notifications / الإشعارات',
    
    sampleId: 'Sample ID (رقم العينة)',
    sampleName: 'Sample Name (اسم العينة)',
    material: 'Material (المادة)',
    status: 'Status (الحالة)',
    dateAdded: 'Date Added (تاريخ الإضافة)',
    actions: 'Actions (إجراءات)',
    
    pending: 'Pending (معلق)',
    approved: 'Approved (معتمد)',
    locked: 'Locked (مغلق)',
    rejected: 'Rejected (مرفوض)',
    
    edit: 'Edit / تعديل',
    approve: 'Approve / اعتماد',
    lock: 'Lock / إغلاق',
    unlock: 'Unlock / فتح',
    view: 'View / عرض',
    delete: 'Delete / حذف',
    save: 'Save / حفظ',
    cancel: 'Cancel / إلغاء',
    
    addNewSample: 'Add New Sample / إضافة عينة جديدة',
    sampleDetails: 'Sample Details / تفاصيل العينة',
    enterSampleName: 'Enter sample name / أدخل اسم العينة',
    selectMaterial: 'Select material / اختر المادة',
    description: 'Description / الوصف',
    enterDescription: 'Enter description / أدخل الوصف',
    submit: 'Submit / إرسال',
    
    sampleAdded: 'Sample added successfully',
    sampleUpdated: 'Sample updated successfully',
    sampleApproved: 'Sample approved successfully',
    sampleLocked: 'Sample locked successfully',
    confirmDelete: 'Are you sure you want to delete this sample?',
    
    soil: 'Soil (تربة)',
    concrete: 'Concrete (خرسانة)',
    asphalt: 'Asphalt (أسفلت)',
    steel: 'Steel (فولاذ)',
    aggregate: 'Aggregate (ركام)',
    water: 'Water (ماء)',
    
    totalSamples: 'Total Samples',
    thisMonth: 'This Month',
    pendingApproval: 'Pending Approval',
    approvedSamples: 'Approved',
    
    copyright: '© 2026 Smart Tech Laboratory. All rights reserved.',
    poweredBy: 'Powered by Smart Tech',
  },
  ar: {
    languageToggle: 'اللغة',
    english: 'English',
    arabic: 'العربية',
    light: 'فاتح',
    dark: 'داكن',
    system: 'النظام',
    
    loginTitle: 'مختبر التقنية الذكية',
    loginSubtitle: 'نظام أرشفة العينات',
    username: 'اسم المستخدم / Username',
    usernamePlaceholder: 'أدخل اسم المستخدم',
    password: 'كلمة المرور / Password',
    passwordPlaceholder: 'أدخل كلمة المرور',
    role: 'الدور / Role',
    selectRole: 'اختر الدور / Select Role',
    technician: 'فني / Technician',
    engineer: 'مهندس / Engineer',
    loginButton: 'تسجيل الدخول / Sign In',
    
    dashboardTitle: 'لوحة تحكم العينات',
    welcomeMessage: 'مرحباً بكم في نظام أرشفة العينات لمختبر التقنية الذكية',
    
    addSample: 'إضافة عينة / Add Sample',
    viewSamples: 'عرض العينات / View Samples',
    reports: 'تقارير / Reports',
    settings: 'إعدادات / Settings',
    logout: 'تسجيل الخروج / Logout',
    profile: 'الملف الشخصي / Profile',
    notifications: 'الإشعارات / Notifications',
    
    sampleId: 'رقم العينة (Sample ID)',
    sampleName: 'اسم العينة (Sample Name)',
    material: 'المادة (Material)',
    status: 'الحالة (Status)',
    dateAdded: 'تاريخ الإضافة (Date Added)',
    actions: 'إجراءات (Actions)',
    
    pending: 'معلق (Pending)',
    approved: 'معتمد (Approved)',
    locked: 'مغلق (Locked)',
    rejected: 'مرفوض (Rejected)',
    
    edit: 'تعديل / Edit',
    approve: 'اعتماد / Approve',
    lock: 'إغلاق / Lock',
    unlock: 'فتح / Unlock',
    view: 'عرض / View',
    delete: 'حذف / Delete',
    save: 'حفظ / Save',
    cancel: 'إلغاء / Cancel',
    
    addNewSample: 'إضافة عينة جديدة / Add New Sample',
    sampleDetails: 'تفاصيل العينة / Sample Details',
    enterSampleName: 'أدخل اسم العينة / Enter sample name',
    selectMaterial: 'اختر المادة / Select material',
    description: 'الوصف / Description',
    enterDescription: 'أدخل الوصف / Enter description',
    submit: 'إرسال / Submit',
    
    sampleAdded: 'تم إضافة العينة بنجاح',
    sampleUpdated: 'تم تحديث العينة بنجاح',
    sampleApproved: 'تم اعتماد العينة بنجاح',
    sampleLocked: 'تم إغلاق العينة بنجاح',
    confirmDelete: 'هل أنت متأكد من حذف هذه العينة؟',
    
    soil: 'تربة (Soil)',
    concrete: 'خرسانة (Concrete)',
    asphalt: 'أسفلت (Asphalt)',
    steel: 'فولاذ (Steel)',
    aggregate: 'ركام (Aggregate)',
    water: 'ماء (Water)',
    
    totalSamples: 'إجمالي العينات',
    thisMonth: 'هذا الشهر',
    pendingApproval: 'بانتظار الاعتماد',
    approvedSamples: 'معتمدة',
    
    copyright: '© 2026 مختبر التقنية الذكية. جميع الحقوق محفوظة.',
    poweredBy: 'مدعوم من التقنية الذكية',
  },
};

export const getTranslation = (lang: Language, key: keyof Translations): string => {
  return translations[lang][key];
};
