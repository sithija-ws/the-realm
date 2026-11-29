import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    system: 'The Realm Engine',
    version: '1.0.0-phase0',
    timestamp: new Date().toISOString(),
    telemetry: {
      framework: 'Next.js 15 (App Router)',
      runtime: 'Node.js',
      resilience: 'Static Fallbacks Active',
    },
  });
}
