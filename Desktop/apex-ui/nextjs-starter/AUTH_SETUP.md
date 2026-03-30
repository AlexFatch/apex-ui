# APEX UI - Authentication & Database Setup Guide

## Quick Start (5 minutes)

### 1. Create a Supabase Account
- Go to https://supabase.com and sign up
- Create a new project (choose a region close to you)
- Wait for the project to initialize

### 2. Set up Database Schema
- Go to SQL Editor in your Supabase dashboard
- Copy all contents from `database.sql` file in this project
- Paste it into the SQL editor and run it

### 3. Get Your Credentials
- Go to Settings → API in your Supabase dashboard
- Copy `Project URL` and `Anon Key`
- Paste them into `.env.local` file:
  ```
  NEXT_PUBLIC_SUPABASE_URL=your_project_url
  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
  ```

### 4. Generate NextAuth Secret
Run this in terminal:
```bash
openssl rand -base64 32
```
Copy the output and paste into `.env.local`:
```
NEXTAUTH_SECRET=your_generated_secret_here
```

### 5. Restart Dev Server
```bash
npm run dev
```

## Features Enabled

✅ **User Registration & Login**
- Email/password authentication
- Secure session management
- Protected routes

✅ **Data Storage**
- Upload CSV files
- Store in PostgreSQL
- User-isolated data (Row Level Security)

✅ **API Routes**
- POST `/api/sales-data` - Upload sales data
- GET `/api/sales-data` - Fetch user's data

## Testing

1. Visit http://localhost:3000/auth/signup
2. Create an account
3. Log in at http://localhost:3000/auth/login
4. Upload sales data in the Docs page
5. Data is stored and persisted!

## Next Steps

- Connect dashboard to real-time data
- Add export/PDF functionality
- Implement role-based access control
- Add real-time notifications
