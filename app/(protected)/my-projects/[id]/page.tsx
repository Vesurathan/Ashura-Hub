'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatPrice, formatDate } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Edit, ArrowLeft, Download, CheckCircle2, XCircle, Clock } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  imagesUrls: string[];
  codeFilesUrl: string | null;
  specifications: any;
  isActive: boolean;
  approvalStatus: string;
  rejectionReason?: string;
  createdAt: string;
  developer: {
    id: string;
    name: string;
    email: string;
  };
}

export default function ProjectViewPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchProject();
  }, [params.id]);

  const fetchProject = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/projects/${params.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Project not found');
      }

      const data = await response.json();
      setProject(data.data || data);
    } catch (err: any) {
      setError(err.message || 'Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  const canEdit = project && (project.approvalStatus === 'PENDING' || project.approvalStatus === 'REJECTED');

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
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <AlertDescription>{error || 'Project not found'}</AlertDescription>
            </Alert>
            <Button onClick={() => router.push('/dashboard')} className="w-full">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getApprovalIcon = () => {
    switch (project.approvalStatus) {
      case 'APPROVED':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'REJECTED':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">{project.title}</h1>
              <div className="flex items-center gap-3">
                <Badge variant="outline">{project.category === 'WEB_APP' ? 'Web App' : 'Mobile App'}</Badge>
                <Badge
                  variant={
                    project.approvalStatus === 'APPROVED'
                      ? 'default'
                      : project.approvalStatus === 'REJECTED'
                      ? 'destructive'
                      : 'secondary'
                  }
                  className="flex items-center gap-1"
                >
                  {getApprovalIcon()}
                  {project.approvalStatus || 'PENDING'}
                </Badge>
                <Badge variant={project.isActive ? 'default' : 'destructive'}>
                  {project.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>
            {canEdit && (
              <Button asChild>
                <Link href={`/my-projects/${project.id}/edit`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Project
                </Link>
              </Button>
            )}
          </div>
        </div>

        {project.approvalStatus === 'REJECTED' && project.rejectionReason && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              <strong>Rejection Reason:</strong> {project.rejectionReason}
            </AlertDescription>
          </Alert>
        )}

        {project.approvalStatus === 'PENDING' && (
          <Alert className="mb-6">
            <AlertDescription>
              Your project is pending admin review. You can edit it until it's approved.
            </AlertDescription>
          </Alert>
        )}

        {project.approvalStatus === 'APPROVED' && (
          <Alert className="mb-6">
            <AlertDescription>
              Your project has been approved and is live on the marketplace. Changes are not allowed for approved projects.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Images */}
            {project.imagesUrls && project.imagesUrls.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Project Images</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.imagesUrls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`${project.title} ${idx + 1}`}
                        className="w-full h-64 object-cover rounded-lg border"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{project.description}</p>
              </CardContent>
            </Card>

            {/* Specifications */}
            {project.specifications && Object.keys(project.specifications).length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Technical Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <span className="text-sm text-muted-foreground">Price</span>
                  <p className="text-2xl font-bold text-secondary">{formatPrice(project.price)}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Category</span>
                  <p className="text-foreground">{project.category === 'WEB_APP' ? 'Web Application' : 'Mobile Application'}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Created</span>
                  <p className="text-foreground">{formatDate(project.createdAt)}</p>
                </div>
                {project.codeFilesUrl && (
                  <div>
                    <Button asChild variant="outline" className="w-full">
                      <a href={project.codeFilesUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="mr-2 h-4 w-4" />
                        Download Code Files
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
