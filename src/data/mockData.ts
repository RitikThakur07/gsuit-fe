import { Domain, User, FileItem, SecuritySetting, Notification, DashboardStats } from '../types';

export const mockDomains: Domain[] = [
  {
    id: '1',
    name: 'company.com',
    status: 'verified',
    createdAt: '2024-01-15T10:00:00Z',
    verificationRecord: 'google-site-verification=abc123def456',
    dkimEnabled: true,
    spfEnabled: true,
    dmarcEnabled: true,
  },
  {
    id: '2',
    name: 'subsidiary.com',
    status: 'pending',
    createdAt: '2024-11-20T14:30:00Z',
    verificationRecord: 'google-site-verification=xyz789uvw012',
    dkimEnabled: false,
    spfEnabled: true,
    dmarcEnabled: false,
  },
  {
    id: '3',
    name: 'oldcompany.com',
    status: 'unverified',
    createdAt: '2024-01-01T09:00:00Z',
    dkimEnabled: false,
    spfEnabled: false,
    dmarcEnabled: false,
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@company.com',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-10T08:00:00Z',
    lastLogin: '2024-11-24T09:30:00Z',
    twoFactorEnabled: true,
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@company.com',
    role: 'member',
    status: 'active',
    createdAt: '2024-02-15T10:30:00Z',
    lastLogin: '2024-11-23T16:45:00Z',
    twoFactorEnabled: true,
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@company.com',
    role: 'member',
    status: 'suspended',
    createdAt: '2024-03-01T14:00:00Z',
    lastLogin: '2024-11-10T11:20:00Z',
    twoFactorEnabled: false,
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@company.com',
    role: 'member',
    status: 'active',
    createdAt: '2024-04-20T12:15:00Z',
    lastLogin: '2024-11-24T08:10:00Z',
    twoFactorEnabled: true,
  },
];

export const mockFiles: FileItem[] = [
  {
    id: '1',
    name: 'Project Proposal.docx',
    type: 'file',
    size: 2048576,
    modifiedAt: '2024-11-24T10:30:00Z',
    owner: 'John Doe',
    shared: true,
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  },
  {
    id: '2',
    name: 'Marketing Assets',
    type: 'folder',
    modifiedAt: '2024-11-23T15:20:00Z',
    owner: 'Jane Smith',
    shared: false,
  },
  {
    id: '3',
    name: 'Budget 2024.xlsx',
    type: 'file',
    size: 1024000,
    modifiedAt: '2024-11-22T14:45:00Z',
    owner: 'Sarah Wilson',
    shared: true,
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  },
  {
    id: '4',
    name: 'Team Photos',
    type: 'folder',
    modifiedAt: '2024-11-20T11:00:00Z',
    owner: 'Mike Johnson',
    shared: true,
  },
];

export const mockSecuritySettings: SecuritySetting[] = [
  {
    id: '1',
    name: 'Two-Factor Authentication',
    description: 'Require 2FA for all users',
    enabled: true,
    category: 'authentication',
  },
  {
    id: '2',
    name: 'DKIM Signing',
    description: 'Sign outgoing emails with DKIM',
    enabled: true,
    category: 'email',
  },
  {
    id: '3',
    name: 'SPF Records',
    description: 'Prevent email spoofing with SPF',
    enabled: true,
    category: 'email',
  },
  {
    id: '4',
    name: 'DMARC Policy',
    description: 'Email authentication policy',
    enabled: false,
    category: 'email',
  },
  {
    id: '5',
    name: 'Single Sign-On',
    description: 'SAML/OAuth integration',
    enabled: true,
    category: 'access',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Domain Verification Pending',
    message: 'subsidiary.com requires DNS verification',
    type: 'warning',
    read: false,
    createdAt: '2024-11-24T09:00:00Z',
  },
  {
    id: '2',
    title: 'Security Alert',
    message: 'Multiple failed login attempts detected for jane.smith@company.com',
    type: 'error',
    read: false,
    createdAt: '2024-11-24T08:30:00Z',
  },
  {
    id: '3',
    title: 'User Added',
    message: 'Sarah Wilson has been added to the organization',
    type: 'success',
    read: true,
    createdAt: '2024-11-23T16:20:00Z',
  },
  {
    id: '4',
    title: 'Storage Warning',
    message: 'Organization storage is 85% full',
    type: 'warning',
    read: true,
    createdAt: '2024-11-23T10:15:00Z',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 4,
  activeUsers: 3,
  totalDomains: 3,
  verifiedDomains: 1,
  storageUsed: 850, // GB
  storageTotal: 1000, // GB
};