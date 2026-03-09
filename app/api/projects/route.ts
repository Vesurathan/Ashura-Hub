import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel, getTokenFromRequest } from '@/lib/api';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const params = new URLSearchParams();
    
    const category = searchParams.get('category');
    if (category) params.append('category', category);
    
    const page = searchParams.get('page');
    if (page) params.append('page', page);
    
    const perPage = searchParams.get('per_page');
    if (perPage) params.append('per_page', perPage);
    
    const endpoint = `/projects${params.toString() ? '?' + params.toString() : ''}`;
    
    const response = await fetchFromLaravel(endpoint, {
      method: 'GET',
    });

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error fetching projects:', error);
    // Return empty array if Laravel backend is not running (for development)
    if (error.message?.includes('Laravel backend is not running')) {
      return NextResponse.json({ projects: [] }, { status: 200 });
    }
    return NextResponse.json(
      { error: error.message || 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const response = await fetchFromLaravel('/projects', {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);

    return NextResponse.json(response, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create project' },
      { status: 500 }
    );
  }
}
