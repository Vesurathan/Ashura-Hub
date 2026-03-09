import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel, getTokenFromRequest } from '@/lib/api';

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
    const response = await fetchFromLaravel('/membership/subscribe', {
      method: 'POST',
      body: JSON.stringify(body),
    }, token);

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error subscribing to membership:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to subscribe to membership' },
      { status: 500 }
    );
  }
}
