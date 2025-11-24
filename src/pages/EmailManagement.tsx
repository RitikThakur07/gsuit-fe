import React, { useState } from 'react';
import { Mail, Plus, Settings, BarChart3, Shield, AlertCircle, CheckCircle, Clock } from 'lucide-react';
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

interface Mailbox {
  id: string;
  email: string;
  displayName: string;
  quota: number;
  used: number;
  status: 'active' | 'suspended' | 'disabled';
  aliases: string[];
  forwardingEnabled: boolean;
  lastLogin: string;
}

interface EmailStats {
  totalMailboxes: number;
  activeMailboxes: number;
  totalStorage: number;
  usedStorage: number;
  emailsSentToday: number;
  emailsReceivedToday: number;
  spamBlocked: number;
}

const mockMailboxes: Mailbox[] = [
  {
    id: '1',
    email: 'john.doe@company.com',
    displayName: 'John Doe',
    quota: 25, // GB
    used: 12.5,
    status: 'active',
    aliases: ['john@company.com', 'ceo@company.com'],
    forwardingEnabled: false,
    lastLogin: '2024-11-24T09:30:00Z',
  },
  {
    id: '2',
    email: 'jane.smith@company.com',
    displayName: 'Jane Smith',
    quota: 25,
    used: 8.2,
    status: 'active',
    aliases: ['jane@company.com'],
    forwardingEnabled: true,
    lastLogin: '2024-11-24T08:15:00Z',
  },
  {
    id: '3',
    email: 'mike.johnson@company.com',
    displayName: 'Mike Johnson',
    quota: 15,
    used: 14.8,
    status: 'suspended',
    aliases: [],
    forwardingEnabled: false,
    lastLogin: '2024-11-20T16:45:00Z',
  },
];

const mockEmailStats: EmailStats = {
  totalMailboxes: 3,
  activeMailboxes: 2,
  totalStorage: 65, // GB
  usedStorage: 35.5,
  emailsSentToday: 247,
  emailsReceivedToday: 189,
  spamBlocked: 45,
};

export function EmailManagement() {
  const [mailboxes] = useState(mockMailboxes);
  const [stats] = useState(mockEmailStats);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Active</Badge>;
      case 'suspended':
        return <Badge variant="destructive">Suspended</Badge>;
      case 'disabled':
        return <Badge variant="outline">Disabled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'suspended':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'disabled':
        return <Clock className="h-4 w-4 text-gray-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Email Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage email accounts, quotas, and mail server settings
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Mail Server Settings
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Mailbox
          </Button>
        </div>
      </div>

      {/* Email Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mailboxes</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMailboxes}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeMailboxes} active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.usedStorage} GB</div>
            <div className="mt-2">
              <Progress value={(stats.usedStorage / stats.totalStorage) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                of {stats.totalStorage} GB total
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Emails Today</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.emailsSentToday}</div>
            <p className="text-xs text-muted-foreground">
              Sent • {stats.emailsReceivedToday} received
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Spam Blocked</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.spamBlocked}</div>
            <p className="text-xs text-muted-foreground">
              Blocked today
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Mailboxes Table */}
      <Card>
        <CardHeader>
          <CardTitle>Email Accounts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email Account</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Storage Usage</TableHead>
                <TableHead>Aliases</TableHead>
                <TableHead>Forwarding</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mailboxes.map((mailbox) => (
                <TableRow key={mailbox.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(mailbox.status)}
                      <div>
                        <div className="font-medium">{mailbox.email}</div>
                        <div className="text-sm text-gray-500">{mailbox.displayName}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(mailbox.status)}</TableCell>
                  <TableCell>
                    <div className="w-20">
                      <div className="text-sm font-medium">
                        {mailbox.used} / {mailbox.quota} GB
                      </div>
                      <Progress value={(mailbox.used / mailbox.quota) * 100} className="h-1 mt-1" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {mailbox.aliases.map((alias, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {alias}
                        </Badge>
                      ))}
                      {mailbox.aliases.length === 0 && (
                        <span className="text-sm text-gray-400">None</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={mailbox.forwardingEnabled ? 'default' : 'outline'}>
                      {mailbox.forwardingEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {new Date(mailbox.lastLogin).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Manage
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Email Server Configuration */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Mail Server Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">SMTP Server</p>
                  <p className="text-sm text-gray-600">mail.company.com:587</p>
                </div>
                <Badge variant="default">Active</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">IMAP Server</p>
                  <p className="text-sm text-gray-600">mail.company.com:993</p>
                </div>
                <Badge variant="default">Active</Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-sm">POP3 Server</p>
                  <p className="text-sm text-gray-600">mail.company.com:995</p>
                </div>
                <Badge variant="outline">Disabled</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security & Anti-Spam</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">SpamAssassin</p>
                  <p className="text-sm text-gray-600">Advanced spam filtering</p>
                </div>
                <Badge variant="default">Enabled</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">ClamAV Antivirus</p>
                  <p className="text-sm text-gray-600">Email virus scanning</p>
                </div>
                <Badge variant="default">Enabled</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Greylisting</p>
                  <p className="text-sm text-gray-600">Temporary rejection filter</p>
                </div>
                <Badge variant="outline">Disabled</Badge>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Rate Limiting</p>
                  <p className="text-sm text-gray-600">100 emails/hour per user</p>
                </div>
                <Badge variant="default">Enabled</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}