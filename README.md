# NOTE 
TO REGISTER AS ADMIN USE SECRET KEY "sandra".

# NGO Donation System

A secure, full-stack Next.js application designed to facilitate seamless donations for NGOs. This platform features robust role-based access control, secure payment processing via Razorpay, and comprehensive dashboards for both donors and administrators.

## ✨ Implemented Features

### 🔐 Advanced User Authentication
- **Secure Registration/Login**: Uses NextAuth.js with JWT strategies for stateless, secure sessions.
- **Password Security**: All user passwords are salt-hashed using **Bcrypt** (10 rounds) before storage, ensuring data safety even in case of a breach.
- **Validation**: Strict input validation using regex guarantees data integrity for emails and inputs.

### 🛡️ Role-Based Access Control (RBAC)
The system distinguishes between different user types to ensure security and proper access levels:
- **Donors (User)**: Access to a personal dashboard, donation capability, and transaction history.
- **Admins**: Full access to the system including user management and financial records.
- **NGO Admins**: Specialized role for organizational staff.

### 🔑 Secure Admin Creation
To prevent unauthorized privilege escalation, the system implements a strict **Admin Secret Key** mechanism for registration:
- **Secret Key Protection**: For any one to register as  admin they must provide a pre-configured `ADMIN_SECRET_KEY` during registration.
- **Server-Side Validation**: This key is verified against the server's environment variable before granting the 'ADMIN' role.


### 💳 Payment Gateway Integration
- **Razorpay Integration**: Fully functional integration for processing donations securely.
- **Order Integrity**: Orders are created on the server-side to prevent amount tampering.
- **Signature Verification**: Every successful payment is cryptographically verified using Razorpay signatures (HMAC SHA256) to prevent fraud.

### 📊 Comprehensive Admin Dashboard
- **Real-time Statistics**: View total users, total donations count, and total funds raised.
- **Data Visualization**: Clean, card-based layout with trend indicators.
- **Management Tools**: Ability to filter specific donation records and manage user accounts.

### 📱 Modern & Responsive UI
- **Design System**: Built with CSS variables for consistent theming and dark mode readiness.
- **Responsiveness**: Fully optimized for mobile, tablet, and desktop devices.
- **Interactivity**: Smooth transitions and loading states for a premium user experience.

---

## 🚀 Quick Start Guide

Follow these instructions to set up the project on your local machine.

### Prerequisites
Ensure you have the following installed/configured:
- **Node.js** (v20 or higher)
- **MongoDB** (Running locally on port 27017 or a cloud Atlas URI)
- **Razorpay Account** (Sign up at razorpay.com for API keys)

### 🛠️ Installation & Setup

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd final_try_two
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   The application requires specific secrets to function using the **Admin Secret Key** feature and payments.
   
   Create a `.env.local` file:
   ```bash
   cp .env.example .env.local
   ```
   
   Update the file with your credentials:
   ```env
   # Database Connection
   MONGODB_URI=mongodb://localhost:27017/ngo-donation-system

   # Authentication Secrets
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=<generate-random-string>

   # 🛡️ Admin Security (CRITICAL)
   # This key is required to register new admin accounts via API
   ADMIN_SECRET_KEY=my-super-secret-admin-key-123

   # Payment Gateway
   RAZORPAY_KEY_ID=<your_test_key_id>
   RAZORPAY_KEY_SECRET=<your_test_key_secret>
   ```



5. **Start Development Server**
   ```bash
   npm run dev
   ```
   Visit [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Technical Architecture

- **Frontend**: Next.js 16 (App Router), React 19, Custom CSS Modules.
- **Backend**: Next.js API Routes (Serverless functions).
- **Database**: MongoDB with Mongoose ODM for schema validation.
- **Authentication**: NextAuth.js (Credentials Provider).
- **Security**: Helmet, Rate Limiting (implied), Input Sanitization.

