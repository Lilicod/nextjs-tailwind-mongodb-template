import { connectToDatabase } from '@/lib/mongodb'
import User from '@/models/User'

async function seedDatabase() {
  try {
    await connectToDatabase()
    console.log('✅ Connected to database')

    // Clear existing data
    await User.deleteMany({})
    console.log('🗑️  Cleared existing users')

    // Create sample users
    const users = [
      {
        name: 'John Doe',
        email: 'john@example.com',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
      },
    ]

    await User.insertMany(users)
    console.log(`✅ Created ${users.length} sample users`)

    // Display created users
    const createdUsers = await User.find({})
    console.log('\n📊 Sample users created:')
    createdUsers.forEach(user => {
      console.log(`  - ${user.name} (${user.email})`)
    })

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()
