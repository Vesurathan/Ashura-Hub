'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProjectCategory } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { LoadingSpinner } from '@/components/ui/loading';
import { Info, Plus, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'WEB_APP' as ProjectCategory,
    price: '',
    // Technical details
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

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      if (response.ok) {
        const data = await response.json();
        setCategories(data.data || []);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoadingCategories(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      // Upload code file first
      let codeFilesUrl = null;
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

      // Upload images
      const imagesUrls: string[] = [];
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
        imagesUrls.push(uploadData.data?.url || uploadData.url);
      }

      // Build specifications object with all technical details
      const specifications: any = {};
      
      if (formData.framework) specifications.framework = formData.framework;
      if (formData.language) specifications.language = formData.language;
      if (formData.version) specifications.version = formData.version;
      if (formData.requirements) specifications.requirements = formData.requirements;
      if (formData.dependencies) {
        // Parse dependencies (comma-separated or newline-separated)
        const deps = formData.dependencies
          .split(/[,\n]/)
          .map(d => d.trim())
          .filter(d => d.length > 0);
        specifications.dependencies = deps;
      }
      if (formData.installation) specifications.installation = formData.installation;
      if (formData.otherNotes) specifications.notes = formData.otherNotes;

      // Create project
      const projectResponse = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          category: formData.category,
          categoryId: selectedCategoryId || undefined,
          categoryName: showNewCategory && newCategoryName ? newCategoryName : undefined,
          framework: formData.framework || undefined,
          price: isFree ? 0 : parseFloat(formData.price),
          specifications,
          codeFilesUrl,
          imagesUrls,
        }),
      });

      if (!projectResponse.ok) {
        const errorData = await projectResponse.json();
        throw new Error(errorData.error || 'Failed to create project');
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-4xl font-bold mb-2 text-foreground">Upload Project</h1>
        <p className="text-muted-foreground mb-8">
          Share your code templates with the community. Fill in all details to help buyers understand your project.
        </p>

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

              <div className="space-y-4">
                {/* Pricing Type */}
                <div className="space-y-2">
                  <Label>Pricing Type *</Label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="pricingType"
                        checked={isFree}
                        onChange={() => {
                          setIsFree(true);
                          setFormData({ ...formData, price: '0' });
                        }}
                        className="w-4 h-4"
                      />
                      <span>Free</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="pricingType"
                        checked={!isFree}
                        onChange={() => setIsFree(false)}
                        className="w-4 h-4"
                      />
                      <span>Paid</span>
                    </label>
                  </div>
                </div>

                {/* Price Input */}
                {!isFree && (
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
                      required={!isFree}
                    />
                  </div>
                )}

                {/* Project Category */}
                <div className="space-y-2">
                  <Label htmlFor="projectCategory">Project Category *</Label>
                  <div className="flex gap-2">
                    <Select
                      id="projectCategory"
                      value={showNewCategory ? 'new' : selectedCategoryId}
                      onChange={(e) => {
                        if (e.target.value === 'new') {
                          setShowNewCategory(true);
                          setSelectedCategoryId('');
                        } else {
                          setShowNewCategory(false);
                          setSelectedCategoryId(e.target.value);
                        }
                      }}
                      className="flex-1"
                      required
                    >
                      <option value="">Select or create category</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="new">+ Create New Category</option>
                    </Select>
                  </div>
                  
                  {showNewCategory && (
                    <div className="flex gap-2">
                      <Input
                        type="text"
                        placeholder="Enter new category name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        required={showNewCategory}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setShowNewCategory(false);
                          setNewCategoryName('');
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                {/* Legacy Category (for backward compatibility) */}
                <div className="space-y-2">
                  <Label htmlFor="category">Type *</Label>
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
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  List all system requirements, OS versions, and software needed to run this project
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dependencies">Dependencies & Libraries</Label>
                <Textarea
                  id="dependencies"
                  placeholder="e.g., react@18.2.0, express@4.18.0, mongoose@7.0.0&#10;or: react, express, mongoose"
                  className="min-h-[120px] font-mono text-sm"
                  value={formData.dependencies}
                  onChange={(e) => setFormData({ ...formData, dependencies: e.target.value })}
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  List npm packages, libraries, or dependencies (one per line or comma-separated)
                </p>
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
                  placeholder="1. Clone the repository&#10;2. Install dependencies: npm install&#10;3. Configure environment variables&#10;4. Run: npm start"
                  className="min-h-[150px] font-mono text-sm"
                  value={formData.installation}
                  onChange={(e) => setFormData({ ...formData, installation: e.target.value })}
                />
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  Provide clear step-by-step instructions for setting up and running the project
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Files & Media */}
          <Card>
            <CardHeader>
              <CardTitle>Files & Media</CardTitle>
              <CardDescription>Upload your code files and project images</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="codeFile">Code Files (ZIP/TAR) *</Label>
                <Input
                  id="codeFile"
                  type="file"
                  accept=".zip,.tar,.tar.gz"
                  onChange={(e) => setCodeFile(e.target.files?.[0] || null)}
                  required
                />
                {codeFile && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {codeFile.name} ({(codeFile.size / 1024 / 1024).toFixed(2)} MB)
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Upload your project code as a compressed file (ZIP, TAR, or TAR.GZ)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Template Images</Label>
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
                      {imageFiles.length} image(s) selected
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
                <p className="text-xs text-muted-foreground">
                  Upload screenshots or preview images of your project (recommended: 3-5 images)
                </p>
              </div>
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
              onClick={() => router.back()}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  Uploading Project...
                </>
              ) : (
                'Upload Project'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
