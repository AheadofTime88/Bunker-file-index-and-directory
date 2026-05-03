import { useState } from 'react';
import { useGetAllFilesByUploadTime } from '../hooks/useQueries';
import FileUpload from './FileUpload';
import FileList from './FileList';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, FolderOpen } from 'lucide-react';

export default function AdminPanel() {
  const { data: files = [], isLoading } = useGetAllFilesByUploadTime();

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Admin Panel</CardTitle>
          <CardDescription>Manage your files and uploads</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload Files
          </TabsTrigger>
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <FolderOpen className="h-4 w-4" />
            Manage Files
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-6">
          <FileUpload />
        </TabsContent>

        <TabsContent value="manage" className="mt-6">
          <FileList files={files} isLoading={isLoading} isAdmin={true} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
