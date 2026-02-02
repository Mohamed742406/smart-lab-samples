export type UserRole = 'technician' | 'engineer';

export type SampleStatus = 'pending' | 'approved' | 'locked' | 'rejected';

export type MaterialType = 'soil' | 'concrete' | 'asphalt' | 'steel' | 'aggregate' | 'water';

export interface SampleImage {
  id: string;
  url: string;
  name: string;
  uploadedAt: string;
  uploadedBy: string;
}

export interface Sample {
  id: string;
  name: string;
  material: MaterialType;
  status: SampleStatus;
  dateAdded: string;
  description?: string;
  addedBy: string;
  approvedBy?: string;
  approvedDate?: string;
  images: SampleImage[];
  hasDraftReport: boolean;
  draftReportDate?: string;
}

export interface EngineerReport {
  id: string;
  sampleId: string;
  sampleName: string;
  material: MaterialType;
  title: string;
  content: string;
  conclusion: string;
  recommendations?: string;
  engineerName: string;
  createdAt: string;
  updatedAt?: string;
  status: 'draft' | 'final' | 'archived';
  attachments: SampleImage[];
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
  role: UserRole;
}
