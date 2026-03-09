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

    const response = await fetchFromLaravel('/membership/plans', {
      method: 'GET',
    }, token);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error fetching membership plans:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch membership plans' },
      { status: 500 }
    );
  }
}
