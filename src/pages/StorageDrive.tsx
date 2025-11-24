import React, { useState } from 'react';
import {
  Upload,
  Grid3X3,
  List,
  Folder,
  FileText,
  Image,
  Film,
  Music,
  Archive,
  Trash2,
  Share2,
  MoreHorizontal,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { mockFiles, mockDashboardStats } from '../data/mockData';

export function StorageDrive() {
  const [files] = useState(mockFiles);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [selectedFolder, setSelectedFolder] = useState('My Files');

  const stats = mockDashboardStats;
  const storagePercent = (stats.storageUsed / stats.storageTotal) * 100;

  const getFileIcon = (file: typeof files[0]) => {
    if (file.type === 'folder') {
      return <Folder className="h-5 w-5 text-blue-600" />;
    }

    const mimeType = file.mimeType || '';
    if (mimeType.includes('image')) {
      return <Image className="h-5 w-5 text-green-600" />;
    }
    if (mimeType.includes('video')) {
      return <Film className="h-5 w-5 text-purple-600" />;
    }
    if (mimeType.includes('audio')) {
      return <Music className="h-5 w-5 text-orange-600" />;
    }
    if (mimeType.includes('zip') || mimeType.includes('archive')) {
      return <Archive className="h-5 w-5 text-yellow-600" />;
    }
    return <FileText className="h-5 w-5 text-gray-600" />;
  };

  const formatFileSize = (bytes: number | undefined) => {
    if (!bytes) return '';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const folders = ['My Files', 'Shared', 'Recent', 'Trash'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Drive</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your organization's files and folders
          </p>
        </div>
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          Upload
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Folders</CardTitle>
          </CardHeader>
          <CardContent>
            <nav className="space-y-2">
              {folders.map((folder) => (
                <button
                  key={folder}
                  onClick={() => setSelectedFolder(folder)}
                  className={`flex w-full items-center space-x-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    selectedFolder === folder
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {folder === 'Trash' ? (
                    <Trash2 className="h-4 w-4" />
                  ) : folder === 'Shared' ? (
                    <Share2 className="h-4 w-4" />
                  ) : (
                    <Folder className="h-4 w-4" />
                  )}
                  <span>{folder}</span>
                </button>
              ))}
            </nav>

            {/* Storage Usage */}
            <div className="mt-6 pt-6 border-t">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Storage</span>
                  <span className="text-gray-500">
                    {stats.storageUsed} GB / {stats.storageTotal} GB
                  </span>
                </div>
                <Progress value={storagePercent} className="h-2" />
                <p className="text-xs text-gray-500">
                  {(100 - storagePercent).toFixed(1)}% available
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{selectedFolder}</CardTitle>
              <div className="flex items-center space-x-2">
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {viewMode === 'list' ? (
              <div className="space-y-2">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {getFileIcon(file)}
                      <div>
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          Modified {new Date(file.modifiedAt).toLocaleDateString()} by {file.owner}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {file.shared && <Badge variant="outline">Shared</Badge>}
                      <span className="text-sm text-gray-500">
                        {formatFileSize(file.size)}
                      </span>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="p-4 rounded-lg border hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      {getFileIcon(file)}
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <div>
                      <p className="font-medium text-sm mb-1">{file.name}</p>
                      <p className="text-xs text-gray-500 mb-2">
                        {formatFileSize(file.size)}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {file.owner}
                        </span>
                        {file.shared && <Badge variant="outline" className="text-xs">Shared</Badge>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}