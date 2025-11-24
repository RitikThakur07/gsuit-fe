export interface Domain {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'verified' | 'unverified';
  createdAt: string;
  verificationRecord?: string;
  dkimEnabled: boolean;
  spfEnabled: boolean;
  dmarcEnabled: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member';
  status: 'active' | 'suspended';
  createdAt: string;
  lastLogin?: string;
  twoFactorEnabled: boolean;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: number;
  modifiedAt: string;
  owner: string;
  shared: boolean;
  mimeType?: string;
}

export interface SecuritySetting {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  category: 'authentication' | 'email' | 'access';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalDomains: number;
  verifiedDomains: number;
  storageUsed: number;
  storageTotal: number;
}