// Import Prisma Client
import { PrismaClient } from '@prisma/client';

// Create a Prisma instance
const prisma = new PrismaClient();

// Test function
async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Try to count users (should be 0 right now)
    const userCount = await prisma.user.count();
    console.log(`✅ Connection successful! Users in database: ${userCount}`);
    
    // Try creating a test user
    const testUser = await prisma.user.create({
      data: {
        email: 'test@focusapp.com',
        name: 'Test User',
        password: 'temporary123' // We'll encrypt this properly later!
      }
    });
    
    console.log('✅ Test user created:', testUser.name);
    
    // Try creating a daily goal for this user
    const testGoal = await prisma.dailyGoal.create({
      data: {
        userId: testUser.id,
        title: 'Exercise for 30 minutes',
        description: 'Morning run in the park'
      }
    });
    
    console.log('✅ Test goal created:', testGoal.title);
    
    // Fetch the user with their goals
    const userWithGoals = await prisma.user.findUnique({
      where: { id: testUser.id },
      include: { dailyGoals: true }
    });
    
    console.log('✅ User with goals:', userWithGoals);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    // Always disconnect when done
    await prisma.$disconnect();
  }
}

// Run the test!
testConnection();