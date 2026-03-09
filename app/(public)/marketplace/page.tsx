'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ProjectCategory } from '@/types';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  price: number;
  imagesUrls: string[];
  developer: {
    name?: string | null;
  };
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
}

export default function MarketplacePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'ALL'>('ALL');
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when category changes
  }, [selectedCategory]);

  useEffect(() => {
    fetchProjects();
  }, [selectedCategory, currentPage]);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'ALL') {
        params.append('category', selectedCategory);
      }
      params.append('page', currentPage.toString());
      params.append('per_page', '15');
      
      const url = `/api/projects?${params.toString()}`;
      const response = await fetch(url);
      const data = await response.json();
      
      // Laravel returns {success: true, data: [...], pagination: {...}}
      setProjects(data.data || data.projects || []);
      setPagination(data.pagination || null);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (!pagination || pagination.last_page <= 1) return null;

    const pages = [];
    const maxPages = 7; // Show max 7 page buttons
    
    let startPage = Math.max(1, pagination.current_page - Math.floor(maxPages / 2));
    let endPage = Math.min(pagination.last_page, startPage + maxPages - 1);
    
    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    // First page
    if (startPage > 1) {
      pages.push(
        <Button
          key={1}
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(1)}
        >
          1
        </Button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="px-2 text-muted-foreground">
            ...
          </span>
        );
      }
    }

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === pagination.current_page ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePageChange(i)}
        >
          {i}
        </Button>
      );
    }

    // Last page
    if (endPage < pagination.last_page) {
      if (endPage < pagination.last_page - 1) {
        pages.push(
          <span key="ellipsis2" className="px-2 text-muted-foreground">
            ...
          </span>
        );
      }
      pages.push(
        <Button
          key={pagination.last_page}
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(pagination.last_page)}
        >
          {pagination.last_page}
        </Button>
      );
    }

    return (
      <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(pagination.current_page - 1)}
          disabled={pagination.current_page === 1}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        
        {pages}
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageChange(pagination.current_page + 1)}
          disabled={pagination.current_page === pagination.last_page}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Marketplace</h1>
        
        {/* Category Filter */}
        <div className="flex gap-2 mb-8 flex-wrap">
          <Button
            onClick={() => {
              setSelectedCategory('ALL');
              setCurrentPage(1);
            }}
            variant={selectedCategory === 'ALL' ? 'default' : 'outline'}
          >
            All
          </Button>
          <Button
            onClick={() => {
              setSelectedCategory('WEB_APP');
              setCurrentPage(1);
            }}
            variant={selectedCategory === 'WEB_APP' ? 'default' : 'outline'}
          >
            Web Apps
          </Button>
          <Button
            onClick={() => {
              setSelectedCategory('MOBILE_APP');
              setCurrentPage(1);
            }}
            variant={selectedCategory === 'MOBILE_APP' ? 'default' : 'outline'}
          >
            Mobile Apps
          </Button>
        </div>

        {/* Results Info */}
        {pagination && (
          <div className="mb-6 text-sm text-muted-foreground">
            Showing {pagination.from} to {pagination.to} of {pagination.total} projects
          </div>
        )}

        {/* Projects Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner className="h-12 w-12" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No projects found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link key={project.id} href={`/project/${project.id}`} className="block">
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    <div className="w-full h-48 overflow-hidden rounded-t-lg bg-muted">
                      {project.imagesUrls && project.imagesUrls.length > 0 ? (
                        <img
                          src={project.imagesUrls[0]}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-muted-foreground">No Image</span>
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                    </CardContent>
                    <CardFooter className="flex justify-between items-center">
                      <Badge variant="secondary">
                        {project.category === 'WEB_APP' ? 'Web App' : 'Mobile App'}
                      </Badge>
                      <div className="text-lg font-bold text-secondary">
                        {formatPrice(project.price)}
                      </div>
                    </CardFooter>
                    {project.developer?.name && (
                      <div className="px-6 pb-4">
                        <p className="text-xs text-muted-foreground">
                          By {project.developer.name}
                        </p>
                      </div>
                    )}
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {renderPagination()}
          </>
        )}
      </div>
    </div>
  );
}
