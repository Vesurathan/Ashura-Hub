'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading';

interface Project {
  id: string;
  title: string;
  category: string;
  price: number;
  isActive: boolean;
  approvalStatus?: string;
  createdAt: string;
}

interface DashboardData {
  projects: Project[];
  projectCount: number;
  totalEarnings: number;
  totalSales?: number;
  membershipStatus: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const response = await fetch('/api/dashboard', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const responseData = await response.json();
      // Laravel returns {success: true, data: {...}}
      const dashboardData = responseData.data || responseData;
      
      // Ensure projects is always an array
      const projects = dashboardData.projects || [];
      
      setData({
        projects,
        projectCount: dashboardData.projectCount || projects.length,
        totalEarnings: dashboardData.totalEarnings || 0,
        totalSales: dashboardData.totalSales || 0,
        membershipStatus: dashboardData.membershipStatus || 'FREE',
      });
    } catch (error) {
      console.error('Error fetching dashboard:', error);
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

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Failed to load dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={fetchDashboardData} variant="default">
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-foreground">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary">Total Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.projectCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary">Total Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{data.totalSales || 0}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary">Total Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{formatPrice(data.totalEarnings)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary">Membership</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-bold capitalize">{data.membershipStatus}</p>
              {data.membershipStatus === 'FREE' && (
                <Button asChild variant="default" size="sm" className="mt-2">
                  <Link href="/membership">Upgrade</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="mb-8">
          <Button asChild>
            <Link href="/upload">Upload New Project</Link>
          </Button>
        </div>

        {/* Projects List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Projects</CardTitle>
          </CardHeader>
          <CardContent>
            {!data.projects || data.projects.length === 0 ? (
              <p className="text-muted-foreground">No projects yet. Start by uploading one!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-semibold">Title</th>
                      <th className="text-left p-4 font-semibold">Category</th>
                      <th className="text-left p-4 font-semibold">Price</th>
                      <th className="text-left p-4 font-semibold">Approval</th>
                      <th className="text-left p-4 font-semibold">Status</th>
                      <th className="text-left p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.projects.map((project) => (
                      <tr key={project.id} className="border-b">
                        <td className="p-4">{project.title}</td>
                        <td className="p-4">
                          <Badge variant="secondary">
                            {project.category === 'WEB_APP' ? 'Web App' : 'Mobile App'}
                          </Badge>
                        </td>
                        <td className="p-4">{formatPrice(project.price)}</td>
                        <td className="p-4">
                          <Badge 
                            variant={
                              project.approvalStatus === 'APPROVED' 
                                ? 'default' 
                                : project.approvalStatus === 'REJECTED' 
                                ? 'destructive' 
                                : 'secondary'
                            }
                          >
                            {project.approvalStatus || 'PENDING'}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant={project.isActive ? 'default' : 'destructive'}>
                            {project.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/my-projects/${project.id}`}>View</Link>
                            </Button>
                            {(project.approvalStatus === 'PENDING' || project.approvalStatus === 'REJECTED') && (
                              <Button asChild variant="outline" size="sm">
                                <Link href={`/my-projects/${project.id}/edit`}>Edit</Link>
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
