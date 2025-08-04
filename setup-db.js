const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'centivo_db';
const COLLECTION_NAME = 'users';

// Sample data
const sampleUsers = [
  {
    "_id": new ObjectId("507f1f77bcf86cd799439011"),
    "name": "John Doe",
    "email": "johndoe@email.com",
    "age": 30
  },
  {
    "_id": new ObjectId("507f1f77bcf86cd799439012"),
    "name": "Jane Smith",
    "email": "janesmith@email.com",
    "age": 25
  },
  {
    "_id": new ObjectId("507f1f77bcf86cd799439013"),
    "name": "Bob Wilson",
    "email": "bobwilson@email.com",
    "age": 19
  },
  {
    "_id": new ObjectId("507f1f77bcf86cd799439014"),
    "name": "Alice Johnson",
    "email": "alicejohnson@email.com",
    "age": 28
  },
  {
    "_id": new ObjectId("507f1f77bcf86cd799439015"),
    "name": "Charlie Brown",
    "email": "charliebrown@email.com",
    "age": 20
  }
];

async function setupDatabase() {
  let client;
  
  try {
    console.log('🔌 Connecting to MongoDB...');
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    
    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);
    
    console.log('🗑️  Clearing existing data...');
    await collection.deleteMany({});
    
    console.log('📝 Inserting sample data...');
    const result = await collection.insertMany(sampleUsers);
    
    console.log(`✅ Successfully inserted ${result.insertedCount} users`);
    
    // Display the inserted data
    console.log('\n📊 Sample data inserted:');
    const users = await collection.find({}).toArray();
    users.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - Age: ${user.age}`);
    });
    
    console.log('\n🧪 Test the API with:');
    console.log(`curl http://localhost:3000/users/507f1f77bcf86cd799439011`);
    console.log(`curl http://localhost:3000/users/507f1f77bcf86cd799439013`);
    
  } catch (error) {
    console.error('❌ Error setting up database:', error);
  } finally {
    if (client) {
      await client.close();
      console.log('🔌 Disconnected from MongoDB');
    }
  }
}

setupDatabase(); 