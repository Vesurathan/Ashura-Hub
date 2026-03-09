'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ProjectCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from '@/components/ui/loading';
import { Info, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  price: number;
  codeFilesUrl: string | null;
  imagesUrls: string[];
  specifications: any;
  approvalStatus: string;
}

export default function EditProjectPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [project, setProject] = useState<Project | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'WEB_APP' as ProjectCategory,
    price: '',
    requirements: '',
    dependencies: '',
    installation: '',
    framework: '',
    language: '',
    version: '',
    otherNotes: '',
  });
  const [codeFile, setCodeFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);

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
      const projectData = data.data || data;
      
      // Check if project can be edited
      if (projectData.approvalStatus === 'APPROVED') {
        setError('Cannot edit approved projects. Please contact admin for changes.');
        return;
      }

      setProject(projectData);
      setExistingImages(projectData.imagesUrls || []);
      
      // Pre-fill form
      const specs = projectData.specifications || {};
      setFormData({
        title: projectData.title,
        description: projectData.description,
        category: projectData.category,
        price: projectData.price.toString(),
        requirements: specs.requirements || '',
        dependencies: Array.isArray(specs.dependencies) 
          ? specs.dependencies.join('\n') 
          : specs.dependencies || '',
        installation: specs.installation || '',
        framework: specs.framework || '',
        language: specs.language || '',
        version: specs.version || '',
        otherNotes: specs.notes || '',
      });
    } catch (err: any) {
      setError(err.message || 'Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      // Upload new code file if provided
      let codeFilesUrl = project?.codeFilesUrl || null;
      if (codeFile) {
        const codeFormData = new FormData();
        codeFormData.append('file', codeFile);
        codeFormData.append('type', 'code');

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: codeFormData,
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload code file');
        }

        const uploadData = await uploadResponse.json();
        codeFilesUrl = uploadData.data?.url || uploadData.url;
      }

      // Upload new images if provided
      const newImagesUrls: string[] = [];
      for (const imageFile of imageFiles) {
        const imageFormData = new FormData();
        imageFormData.append('file', imageFile);
        imageFormData.append('type', 'image');

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: imageFormData,
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload image');
        }

        const uploadData = await uploadResponse.json();
        newImagesUrls.push(uploadData.data?.url || uploadData.url);
      }

      // Combine existing and new images
      const imagesUrls = [...existingImages, ...newImagesUrls];

      // Build specifications object
      const specifications: any = {};
      
      if (formData.framework) specifications.framework = formData.framework;
      if (formData.language) specifications.language = formData.language;
      if (formData.version) specifications.version = formData.version;
      if (formData.requirements) specifications.requirements = formData.requirements;
      if (formData.dependencies) {
        const deps = formData.dependencies
          .split(/[,\n]/)
          .map(d => d.trim())
          .filter(d => d.length > 0);
        specifications.dependencies = deps;
      }
      if (formData.installation) specifications.installation = formData.installation;
      if (formData.otherNotes) specifications.notes = formData.otherNotes;

      // Update project
      const projectResponse = await fetch(`/api/projects/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          price: parseFloat(formData.price),
          specifications,
          codeFilesUrl,
          imagesUrls,
        }),
      });

      if (!projectResponse.ok) {
        const errorData = await projectResponse.json();
        throw new Error(errorData.error || 'Failed to update project');
      }

      router.push(`/my-projects/${params.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const removeExistingImage = (index: number) => {
    setExistingImages(existingImages.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <LoadingSpinner className="h-12 w-12" />
      </div>
    );
  }

  if (error && !project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <Button onClick={() => router.push('/dashboard')} className="w-full">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href={`/my-projects/${params.id}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Project
            </Link>
          </Button>
          <h1 className="text-4xl font-bold mb-2 text-foreground">Edit Project</h1>
          <p className="text-muted-foreground">
            Update your project details. Changes will reset the approval status to PENDING.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Essential details about your project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="e.g., E-commerce React Template"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project, its features, and what makes it special..."
                  className="min-h-[120px]"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ProjectCategory })}
                    required
                  >
                    <option value="WEB_APP">Web Application</option>
                    <option value="MOBILE_APP">Mobile Application</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">Price (USD) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Technical Details */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Details</CardTitle>
              <CardDescription>Framework, language, and version information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="framework">Framework</Label>
                  <Input
                    id="framework"
                    type="text"
                    placeholder="e.g., React, Vue, Angular"
                    value={formData.framework}
                    onChange={(e) => setFormData({ ...formData, framework: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Input
                    id="language"
                    type="text"
                    placeholder="e.g., TypeScript, JavaScript"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="version">Version</Label>
                  <Input
                    id="version"
                    type="text"
                    placeholder="e.g., 1.0.0"
                    value={formData.version}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Requirements & Dependencies */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements & Dependencies</CardTitle>
              <CardDescription>System requirements and needed libraries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="requirements">System Requirements</Label>
                <Textarea
                  id="requirements"
                  placeholder="e.g., Node.js 18+, npm or yarn, MySQL 8.0+, etc."
                  className="min-h-[100px]"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dependencies">Dependencies & Libraries</Label>
                <Textarea
                  id="dependencies"
                  placeholder="e.g., react@18.2.0, express@4.18.0"
                  className="min-h-[120px] font-mono text-sm"
                  value={formData.dependencies}
                  onChange={(e) => setFormData({ ...formData, dependencies: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Installation Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Installation & Setup</CardTitle>
              <CardDescription>Step-by-step installation instructions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="installation">Installation Instructions</Label>
                <Textarea
                  id="installation"
                  placeholder="1. Clone the repository&#10;2. Install dependencies: npm install"
                  className="min-h-[150px] font-mono text-sm"
                  value={formData.installation}
                  onChange={(e) => setFormData({ ...formData, installation: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Files & Media */}
          <Card>
            <CardHeader>
              <CardTitle>Files & Media</CardTitle>
              <CardDescription>Update code files and project images</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="codeFile">Code Files (ZIP/TAR)</Label>
                <Input
                  id="codeFile"
                  type="file"
                  accept=".zip,.tar,.tar.gz"
                  onChange={(e) => setCodeFile(e.target.files?.[0] || null)}
                />
                {project?.codeFilesUrl && !codeFile && (
                  <p className="text-sm text-muted-foreground">
                    Current: <a href={project.codeFilesUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Download existing file</a>
                  </p>
                )}
                {codeFile && (
                  <p className="text-sm text-muted-foreground">
                    New file: {codeFile.name} ({(codeFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Leave empty to keep existing file. Upload new file to replace.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Add New Images</Label>
                <Input
                  id="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setImageFiles(Array.from(e.target.files || []))}
                />
                {imageFiles.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {imageFiles.length} new image(s) selected
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {imageFiles.map((file, idx) => (
                        <div key={idx} className="relative">
                          <img
                            src={URL.createObjectURL(file)}
                            alt={`Preview ${idx + 1}`}
                            className="w-full h-24 object-cover rounded border"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {existingImages.length > 0 && (
                <div className="space-y-2">
                  <Label>Existing Images</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {existingImages.map((url, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={url}
                          alt={`Existing ${idx + 1}`}
                          className="w-full h-24 object-cover rounded border"
                        />
                        <button
                          type="button"
                          onClick={() => removeExistingImage(idx)}
                          className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Click × to remove images. New images will be added to existing ones.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Notes</CardTitle>
              <CardDescription>Any other important information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label htmlFor="otherNotes">Other Notes</Label>
                <Textarea
                  id="otherNotes"
                  placeholder="Any additional information, known issues, future plans, or special notes..."
                  className="min-h-[100px]"
                  value={formData.otherNotes}
                  onChange={(e) => setFormData({ ...formData, otherNotes: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push(`/project/${params.id}`)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={saving}
            >
              {saving ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  Updating Project...
                </>
              ) : (
                'Update Project'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
