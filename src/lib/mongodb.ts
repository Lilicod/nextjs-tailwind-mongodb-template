import mongoose from 'mongoose';

// Helper to safely get MongoDB URI
const getMongoURI = (): string => {
  // Check multiple possible environment variable names
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }
  
  if (process.env.NEXT_PUBLIC_MONGODB_URI) {
    return process.env.NEXT_PUBLIC_MONGODB_URI;
  }
  
  // Default for development
  return 'mongodb://localhost:27017/dev_db';
};

const MONGODB_URI = getMongoURI();

// Check if we should use mock during build
const shouldUseMock = (): boolean => {
  return (
    process.env.NEXT_PHASE === 'phase-production-build' ||
    process.env.SKIP_DATABASE === 'true' ||
    process.env.NODE_ENV === 'test' ||
    !process.env.MONGODB_URI
  );
};

export async function connectToDatabase() {
  // Use mock during build or when database is disabled
  if (shouldUseMock()) {
    console.log('🔧 Using mock database connection (build/test mode)');
    return {
      isMock: true,
      readyState: 1,
      db: { databaseName: 'mock_db' },
      host: 'localhost',
      port: 27017
    };
  }

  // If already connected, return the connection
  if (mongoose.connection.readyState >= 1) {
    return mongoose.connection;
  }

  try {
    console.log(`🔌 Attempting to connect to MongoDB...`);
    
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    
    // For production builds, return mock instead of failing
    if (process.env.NODE_ENV === 'production') {
      console.warn('Production: Returning mock connection');
      return {
        isMock: true,
        readyState: 0,
        db: { databaseName: 'mock_prod_db' },
        error: error instanceof Error ? error.message : 'Connection failed'
      };
    }
    
    throw error;
  }
}

// Export types for TypeScript
export interface MockConnection {
  isMock: true;
  readyState: number;
  db: { databaseName: string };
  host?: string;
  port?: number;
  error?: string;
}
