import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel, getTokenFromRequest } from '@/lib/api';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = getTokenFromRequest(request);
    
    // For developers viewing their own projects, use a different endpoint
    // that allows viewing regardless of approval status
    if (token) {
      try {
        const response = await fetchFromLaravel(`/projects/${id}/developer`, {
          method: 'GET',
        }, token);
        return NextResponse.json(response);
      } catch (error) {
        // Fallback to public endpoint if developer endpoint fails
        const response = await fetchFromLaravel(`/projects/${id}`, {
          method: 'GET',
        });
        return NextResponse.json(response);
      }
    }

    // Public endpoint (only approved projects)
    const response = await fetchFromLaravel(`/projects/${id}`, {
      method: 'GET',
    });
    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch project' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = getTokenFromRequest(request);
    
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const response = await fetchFromLaravel(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }, token);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update project' },
      { status: 500 }
    );
  }
}
