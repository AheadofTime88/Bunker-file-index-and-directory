import { useState } from 'react';
import { useGetAllFilesByFilename, useSearchFilesByName } from '../hooks/useQueries';
import FileList from './FileList';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, FolderOpen } from 'lucide-react';

export default function PublicDirectory() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: allFiles = [], isLoading: allFilesLoading } = useGetAllFilesByFilename();
  const { data: searchResults = [], isLoading: searchLoading } = useSearchFilesByName(searchTerm);

  const files = searchTerm.trim() ? searchResults : allFiles;
  const isLoading = searchTerm.trim() ? searchLoading : allFilesLoading;

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FolderOpen className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Public File Directory</CardTitle>
              <CardDescription>Browse and download available files</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search files by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <FileList files={files} isLoading={isLoading} isAdmin={false} />
    </div>
  );
}
