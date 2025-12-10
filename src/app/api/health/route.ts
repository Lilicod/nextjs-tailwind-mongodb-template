import { NextResponse } from 'next/server'

export async function GET() {
  // Simple health check that works during build
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      api: 'running'
    },
    environment: process.env.NODE_ENV || 'development',
    note: 'Database check is optional during build'
  })
}

// import { NextResponse } from 'next/server'

// export async function GET() {
//   return NextResponse.json({
//     status: 'healthy',
//     timestamp: new Date().toISOString(),
//     message: 'API is running',
//     version: '1.0.0'
//   })
// }