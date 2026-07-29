import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'CodexForge API is running',
    version: '1.0.0'
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    return NextResponse.json({
      received: body,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
