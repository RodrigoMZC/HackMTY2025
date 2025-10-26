import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Test the database connection
    await prisma.$connect()
    
    // Try to get some data (this will fail if the User table doesn't exist yet)
    const userCount = await prisma.user.count()
    
    return NextResponse.json({ 
      status: 'Connected to database successfully!',
      userCount 
    })
  } catch (error) {
    console.error('Database connection error:', error)
    return NextResponse.json({ 
      status: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}