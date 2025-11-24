import React, { useState } from 'react';
import { Shield, Lock, Eye, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { mockSecuritySettings } from '../data/mockData';

export function SecuritySettings() {
  const [settings, setSettings] = useState(mockSecuritySettings);

  const toggleSetting = (id: string) => {
    setSettings(prev => 
      prev.map(setting => 
        setting.id === id 
          ? { ...setting, enabled: !setting.enabled }
          : setting
      )
    );
  };

  const getStatusIcon = (enabled: boolean) => {
    return enabled ? (
      <CheckCircle className="h-4 w-4 text-green-600" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-red-600" />
    );
  };

  const getStatusBadge = (enabled: boolean) => {
    return enabled ? (
      <Badge variant="default">Enabled</Badge>
    ) : (
      <Badge variant="destructive">Disabled</Badge>
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'authentication':
        return <Lock className="h-5 w-5 text-blue-600" />;
      case 'email':
        return <Shield className="h-5 w-5 text-green-600" />;
      case 'access':
        return <Eye className="h-5 w-5 text-purple-600" />;
      default:
        return <Shield className="h-5 w-5 text-gray-600" />;
    }
  };

  const authenticationSettings = settings.filter(s => s.category === 'authentication');
  const emailSettings = settings.filter(s => s.category === 'email');
  const accessSettings = settings.filter(s => s.category === 'access');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Security Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure security settings for your organization
        </p>
      </div>

      {/* Security Overview */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Authentication</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {authenticationSettings.filter(s => s.enabled).length}/{authenticationSettings.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Security measures enabled
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Email Security</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {emailSettings.filter(s => s.enabled).length}/{emailSettings.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Email protections active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Access Control</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {accessSettings.filter(s => s.enabled).length}/{accessSettings.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Access controls enabled
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Security Settings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Setting</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {settings.map((setting) => (
                <TableRow key={setting.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(setting.enabled)}
                      <span className="font-medium">{setting.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(setting.category)}
                      <span className="capitalize">{setting.category}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(setting.enabled)}</TableCell>
                  <TableCell className="text-gray-600">
                    {setting.description}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant={setting.enabled ? "destructive" : "default"}
                      size="sm"
                      onClick={() => toggleSetting(setting.id)}
                    >
                      {setting.enabled ? 'Disable' : 'Enable'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Login Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Login Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-sm">john.doe@company.com</p>
                <p className="text-sm text-gray-600">Chrome on Windows • 192.168.1.100</p>
                <p className="text-xs text-gray-500">2 minutes ago</p>
              </div>
              <Badge variant="default">Success</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-sm">jane.smith@company.com</p>
                <p className="text-sm text-gray-600">Safari on macOS • 10.0.1.50</p>
                <p className="text-xs text-gray-500">15 minutes ago</p>
              </div>
              <Badge variant="default">Success</Badge>
            </div>

            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
              <div>
                <p className="font-medium text-sm">unknown.user@external.com</p>
                <p className="text-sm text-gray-600">Firefox on Linux • 203.0.113.1</p>
                <p className="text-xs text-gray-500">1 hour ago</p>
              </div>
              <Badge variant="destructive">Failed</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Connected Apps */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-blue-100 rounded flex items-center justify-center">
                  <Shield className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Slack Integration</p>
                  <p className="text-sm text-gray-600">OAuth 2.0 • Last used 2 days ago</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Revoke</Button>
            </div>

            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-green-100 rounded flex items-center justify-center">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Zoom SSO</p>
                  <p className="text-sm text-gray-600">SAML 2.0 • Last used 1 day ago</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>

            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 bg-purple-100 rounded flex items-center justify-center">
                  <Shield className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">Salesforce</p>
                  <p className="text-sm text-gray-600">OAuth 2.0 • Last used 3 hours ago</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Manage</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}