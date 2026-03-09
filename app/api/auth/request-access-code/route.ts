import { NextRequest, NextResponse } from 'next/server';
import { fetchFromLaravel } from '@/lib/api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const response = await fetchFromLaravel('/auth/access-code', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Error requesting access code:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send access code' },
      { status: 500 }
    );
  }
}
