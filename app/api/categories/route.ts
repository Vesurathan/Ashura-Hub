import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel, getTokenFromRequest } from '@/lib/api';

export async function GET(request: NextRequest) {
  try {
    const response = await fetchFromLaravel('/categories', {
      method: 'GET',
    });
    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const response = await fetchFromLaravel('/categories', {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create category' },
      { status: 500 }
    );
  }
}
