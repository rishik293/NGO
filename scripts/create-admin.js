const readline = require('readline');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

// Create readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Promisify question
const question = (query) => new Promise((resolve) => rl.question(query, resolve));

// User Schema (copied from models/User.ts)
const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide a name'],
            maxlength: [60, 'Name cannot be more than 60 characters'],
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email',
            ],
        },
        password: {
            type: String,
            required: false,
        },
        phone: {
            type: String,
            maxlength: [15, 'Phone number cannot be longer than 15 characters'],
        },
        address: {
            type: String,
        },
        role: {
            type: String,
            enum: ['USER', 'ADMIN', 'NGO_ADMIN'],
            default: 'USER',
        },
    },
    { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function createAdmin() {
    try {
        console.log('\n🔧 NGO Donation System - Admin User Creation\n');
        console.log('This script will help you create an admin user for your system.\n');

        // Get MongoDB URI from environment or prompt
        const mongoUri = process.env.MONGODB_URI || await question('MongoDB URI (press Enter for default: mongodb://localhost:27017/ngo-donation-system): ') || 'mongodb://localhost:27017/ngo-donation-system';

        // Connect to MongoDB
        console.log('\n📡 Connecting to MongoDB...');
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB\n');

        // Get admin details
        const name = await question('Admin Name: ');
        if (!name || name.trim().length === 0) {
            throw new Error('Name is required');
        }

        const email = await question('Admin Email: ');
        if (!email || !email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
            throw new Error('Valid email is required');
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error(`User with email ${email} already exists`);
        }

        const password = await question('Admin Password (min 8 characters): ');
        if (!password || password.length < 8) {
            throw new Error('Password must be at least 8 characters long');
        }

        const confirmPassword = await question('Confirm Password: ');
        if (password !== confirmPassword) {
            throw new Error('Passwords do not match');
        }

        // Hash password
        console.log('\n🔐 Hashing password...');
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create admin user
        console.log('👤 Creating admin user...');
        const admin = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: 'ADMIN',
        });

        console.log('\n✅ Admin user created successfully!\n');
        console.log('📋 Admin Details:');
        console.log(`   Name: ${admin.name}`);
        console.log(`   Email: ${admin.email}`);
        console.log(`   Role: ${admin.role}`);
        console.log(`   ID: ${admin._id}\n`);
        console.log('🎉 You can now login with these credentials at /login\n');

    } catch (error) {
        console.error('\n❌ Error:', error.message);
        process.exit(1);
    } finally {
        rl.close();
        await mongoose.disconnect();
        console.log('👋 Disconnected from MongoDB');
        process.exit(0);
    }
}

// Run the script
createAdmin();
