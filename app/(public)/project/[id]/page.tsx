'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { formatPrice, formatDate } from '@/lib/utils';
import { ProjectCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading';
import { Alert, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  price: number;
  imagesUrls: string[];
  codeFilesUrl: string | null;
  specifications: any;
  developer: {
    id: string;
    name?: string | null;
    email: string;
  };
  createdAt: string;
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProject();
  }, [params.id]);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${params.id}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Project not found');
      }
      const data = await response.json();
      // Laravel returns {success: true, data: {...}}
      setProject(data.data || data.project);
    } catch (err: any) {
      console.error('Error fetching project:', err);
      setError(err.message || 'Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Project Not Found</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button onClick={() => router.push('/marketplace')} className="w-full">
              Back to Marketplace
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            {project.imagesUrls && project.imagesUrls.length > 0 ? (
              <div className="space-y-2">
                {project.imagesUrls.map((url, index) => (
                  <div key={index} className="w-full rounded-lg overflow-hidden border border-border">
                    <img
                      src={url}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-auto object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center border border-border">
                <span className="text-muted-foreground">No Images Available</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-4 text-foreground">{project.title}</h1>
              <div className="flex gap-2 mb-4">
                <Badge variant="secondary">
                  {project.category === 'WEB_APP' ? 'Web Application' : 'Mobile Application'}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-secondary mb-6">
                {formatPrice(project.price)}
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-foreground">{project.description}</p>
              </CardContent>
            </Card>

            {project.specifications && Object.keys(project.specifications).length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Technical Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {project.specifications.framework && (
                      <div>
                        <span className="font-semibold">Framework: </span>
                        <span className="text-muted-foreground">{project.specifications.framework}</span>
                      </div>
                    )}
                    {project.specifications.language && (
                      <div>
                        <span className="font-semibold">Language: </span>
                        <span className="text-muted-foreground">{project.specifications.language}</span>
                      </div>
                    )}
                    {project.specifications.version && (
                      <div>
                        <span className="font-semibold">Version: </span>
                        <span className="text-muted-foreground">{project.specifications.version}</span>
                      </div>
                    )}
                    {project.specifications.requirements && (
                      <div>
                        <span className="font-semibold">Requirements: </span>
                        <p className="text-muted-foreground whitespace-pre-wrap mt-1">
                          {project.specifications.requirements}
                        </p>
                      </div>
                    )}
                    {project.specifications.dependencies && Array.isArray(project.specifications.dependencies) && (
                      <div>
                        <span className="font-semibold">Dependencies: </span>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {project.specifications.dependencies.map((dep: string, idx: number) => (
                            <Badge key={idx} variant="outline" className="font-mono text-xs">
                              {dep}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {project.specifications.installation && (
                      <div>
                        <span className="font-semibold">Installation: </span>
                        <pre className="text-muted-foreground whitespace-pre-wrap mt-1 font-mono text-sm bg-muted p-3 rounded">
                          {project.specifications.installation}
                        </pre>
                      </div>
                    )}
                    {project.specifications.notes && (
                      <div>
                        <span className="font-semibold">Notes: </span>
                        <p className="text-muted-foreground whitespace-pre-wrap mt-1">
                          {project.specifications.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Developer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-foreground">{project.developer.name || project.developer.email}</p>
                <p className="text-sm text-muted-foreground">
                  Listed on {formatDate(project.createdAt)}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
