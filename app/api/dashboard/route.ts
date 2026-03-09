import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel, getTokenFromRequest } from '@/lib/api';

export async function GET(request: NextRequest) {
  try {
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const response = await fetchFromLaravel('/dashboard', {
      method: 'GET',
    }, token);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error fetching dashboard:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch dashboard data' },
      { status: 500 }
    );
  }
}
