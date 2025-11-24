import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Mail, HardDrive, Shield, Calendar, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

interface UsageMetric {
  period: string;
  users: number;
  emails: number;
  storage: number;
  meetings: number;
}

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  ipAddress: string;
  status: 'success' | 'failed' | 'warning';
}

interface PerformanceMetric {
  service: string;
  uptime: number;
  responseTime: number;
  errorRate: number;
  status: 'healthy' | 'warning' | 'critical';
}

const mockUsageData: UsageMetric[] = [
  { period: 'Today', users: 12, emails: 247, storage: 2.3, meetings: 8 },
  { period: 'Yesterday', users: 15, emails: 189, storage: 1.8, meetings: 6 },
  { period: 'This Week', users: 18, emails: 1456, storage: 12.5, meetings: 34 },
  { period: 'Last Week', users: 16, emails: 1234, storage: 11.2, meetings: 28 },
  { period: 'This Month', users: 20, emails: 5847, storage: 45.7, meetings: 142 },
  { period: 'Last Month', users: 18, emails: 5234, storage: 42.1, meetings: 128 },
];

const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-11-24T10:30:00Z',
    user: 'john.doe@company.com',
    action: 'User Created',
    resource: 'sarah.wilson@company.com',
    ipAddress: '192.168.1.100',
    status: 'success',
  },
  {
    id: '2',
    timestamp: '2024-11-24T09:15:00Z',
    user: 'jane.smith@company.com',
    action: 'Domain Verified',
    resource: 'company.com',
    ipAddress: '192.168.1.50',
    status: 'success',
  },
  {
    id: '3',
    timestamp: '2024-11-24T08:45:00Z',
    user: 'unknown',
    action: 'Failed Login',
    resource: 'admin.panel',
    ipAddress: '203.0.113.1',
    status: 'failed',
  },
  {
    id: '4',
    timestamp: '2024-11-23T16:20:00Z',
    user: 'mike.johnson@company.com',
    action: 'Security Setting Changed',
    resource: '2FA Policy',
    ipAddress: '192.168.1.75',
    status: 'success',
  },
];

const mockPerformanceMetrics: PerformanceMetric[] = [
  {
    service: 'Email Service',
    uptime: 99.9,
    responseTime: 120,
    errorRate: 0.1,
    status: 'healthy',
  },
  {
    service: 'File Storage',
    uptime: 99.8,
    responseTime: 85,
    errorRate: 0.2,
    status: 'healthy',
  },
  {
    service: 'Calendar Service',
    uptime: 99.5,
    responseTime: 200,
    errorRate: 0.5,
    status: 'warning',
  },
  {
    service: 'Video Meetings',
    uptime: 98.2,
    responseTime: 350,
    errorRate: 1.8,
    status: 'warning',
  },
];

export function ReportsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [auditLogs] = useState(mockAuditLogs);
  const [performanceMetrics] = useState(mockPerformanceMetrics);

  const currentData = mockUsageData.find(d => d.period === selectedPeriod) || mockUsageData[4];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="default">Success</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      case 'warning':
        return <Badge variant="outline">Warning</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getServiceStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Badge variant="default">Healthy</Badge>;
      case 'warning':
        return <Badge variant="outline">Warning</Badge>;
      case 'critical':
        return <Badge variant="destructive">Critical</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="mt-1 text-sm text-gray-500">
            Usage statistics, audit logs, and performance metrics
          </p>
        </div>
        <div className="flex space-x-2">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {mockUsageData.map((data) => (
              <option key={data.period} value={data.period}>
                {data.period}
              </option>
            ))}
          </select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Usage Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.users}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +12% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Email Volume</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.emails.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +8% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.storage} GB</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +15% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meetings Held</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentData.meetings}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +21% from last period
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Service Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Service Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-gray-600" />
                      <span className="font-medium text-sm">{metric.service}</span>
                    </div>
                    {getServiceStatusBadge(metric.status)}
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Uptime</p>
                      <p className="font-medium">{metric.uptime}%</p>
                      <Progress value={metric.uptime} className="h-1 mt-1" />
                    </div>
                    <div>
                      <p className="text-gray-500">Response</p>
                      <p className="font-medium">{metric.responseTime}ms</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Error Rate</p>
                      <p className="font-medium">{metric.errorRate}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Usage Trends Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Usage Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-sm">Usage trends chart</p>
                <p className="text-gray-400 text-xs">Chart visualization would go here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audit Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Audit Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="text-sm">
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-sm">{log.user}</TableCell>
                  <TableCell className="text-sm font-medium">{log.action}</TableCell>
                  <TableCell className="text-sm">{log.resource}</TableCell>
                  <TableCell className="text-sm font-mono">{log.ipAddress}</TableCell>
                  <TableCell>{getStatusBadge(log.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Additional Analytics Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Security Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Failed Logins</span>
                <Badge variant="destructive">23</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Password Resets</span>
                <Badge variant="outline">8</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">2FA Activations</span>
                <Badge variant="default">12</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Suspicious IPs</span>
                <Badge variant="destructive">3</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top File Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Documents (.docx)</span>
                <span className="text-sm font-medium">342 files</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Images (.jpg, .png)</span>
                <span className="text-sm font-medium">189 files</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Spreadsheets (.xlsx)</span>
                <span className="text-sm font-medium">127 files</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">PDFs</span>
                <span className="text-sm font-medium">95 files</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Resource Usage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>CPU Usage</span>
                  <span>45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Memory Usage</span>
                  <span>68%</span>
                </div>
                <Progress value={68} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Disk Usage</span>
                  <span>34%</span>
                </div>
                <Progress value={34} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Network I/O</span>
                  <span>23%</span>
                </div>
                <Progress value={23} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}