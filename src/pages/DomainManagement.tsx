import React, { useState } from 'react';
import { CheckCircle, AlertCircle, Clock, Copy, Plus } from 'lucide-react';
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../components/ui/alert-dialog';
import { mockDomains } from '../data/mockData';

export function DomainManagement() {
  const [domains] = useState(mockDomains);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'unverified':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
      case 'active':
        return <Badge variant="default">Verified</Badge>;
      case 'pending':
        return <Badge variant="outline">Pending</Badge>;
      case 'unverified':
        return <Badge variant="destructive">Unverified</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Domain Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and verify your organization domains
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Domain
        </Button>
      </div>

      {/* Domains Table */}
      <Card>
        <CardHeader>
          <CardTitle>Domains</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Domain</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>DKIM</TableHead>
                <TableHead>SPF</TableHead>
                <TableHead>DMARC</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {domains.map((domain) => (
                <TableRow key={domain.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(domain.status)}
                      <span>{domain.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(domain.status)}</TableCell>
                  <TableCell>
                    {new Date(domain.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant={domain.dkimEnabled ? 'default' : 'outline'}>
                      {domain.dkimEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={domain.spfEnabled ? 'default' : 'outline'}>
                      {domain.spfEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={domain.dmarcEnabled ? 'default' : 'outline'}>
                      {domain.dmarcEnabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedDomain(domain.id)}
                        >
                          {domain.status === 'verified' ? 'View Details' : 'Verify'}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            {domain.status === 'verified' 
                              ? `Domain Details: ${domain.name}`
                              : `Verify Domain: ${domain.name}`
                            }
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            {domain.status === 'verified' ? (
                              'Domain is successfully verified and configured.'
                            ) : (
                              'Follow these steps to verify your domain ownership.'
                            )}
                          </AlertDialogDescription>
                        </AlertDialogHeader>

                        {domain.status !== 'verified' && (
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium mb-2">DNS TXT Record</h4>
                              <div className="bg-gray-50 p-3 rounded border">
                                <div className="flex items-center justify-between">
                                  <code className="text-sm">{domain.verificationRecord}</code>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => copyToClipboard(domain.verificationRecord || '')}
                                  >
                                    <Copy className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              <p className="mt-2 text-sm text-gray-600">
                                Add this TXT record to your DNS settings.
                              </p>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">MX Record</h4>
                              <div className="bg-gray-50 p-3 rounded border">
                                <code className="text-sm">1 ASPMX.L.GOOGLE.COM.</code>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">SPF Record</h4>
                              <div className="bg-gray-50 p-3 rounded border">
                                <code className="text-sm">v=spf1 include:_spf.google.com ~all</code>
                              </div>
                            </div>
                          </div>
                        )}

                        <AlertDialogFooter>
                          <AlertDialogCancel>Close</AlertDialogCancel>
                          {domain.status !== 'verified' && (
                            <AlertDialogAction>Check Verification</AlertDialogAction>
                          )}
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* DNS Instructions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Email Security</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-sm">DKIM (DomainKeys Identified Mail)</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Authenticates emails and prevents spoofing by adding digital signatures.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-sm">SPF (Sender Policy Framework)</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Specifies which servers are allowed to send email for your domain.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-sm">DMARC (Domain-based Message Authentication)</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Provides reporting and policy enforcement for SPF and DKIM.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Domain Status Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-sm">Verified</h4>
                  <p className="text-sm text-gray-600">
                    Domain is verified and ready to use with Google Workspace.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-sm">Pending</h4>
                  <p className="text-sm text-gray-600">
                    Verification in progress. DNS changes may take up to 48 hours.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-sm">Unverified</h4>
                  <p className="text-sm text-gray-600">
                    Domain verification failed or DNS records not found.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}