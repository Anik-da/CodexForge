# CodexForge Setup Guide

## Quick Start

### 1. Environment Setup

Create a `.env` file with your credentials:

```env
# Firebase Configuration (from Firebase Console)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Hugging Face API Token (from https://huggingface.co/settings/tokens)
HUGGINGFACE_TOKEN=hf_your_token_here

# App URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication**:
   - Email/Password provider
   - Google provider (add your domain)
4. Create **Firestore Database** (Start in production mode)
5. Enable **Storage**
6. Copy config from Project Settings → Your apps → Web app

### 3. Firestore Security Rules

In Firebase Console → Firestore → Rules, add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /projects/{projectId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
      allow delete: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

### 4. Install & Run

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Build for production
yarn build

# Start production server
yarn start
```

## Features Working

✅ Premium landing page with glassmorphism  
✅ Firebase authentication (Email + Google)  
✅ Dashboard with project management  
✅ Multi-agent AI system (10 agents)  
✅ Real-time pipeline visualization  
✅ Live logs and status updates  
✅ Evaluation system with scoring  
✅ Project workspace  
✅ Mobile responsive design  

## Testing the App

1. **Sign Up**
   - Navigate to `/auth`
   - Create account with email or Google

2. **Create Project**
   - Go to `/dashboard`
   - Click "Create New Project"
   - Enter: "Build an AI Hospital Management System"
   - Click "Start Building"

3. **Watch Pipeline**
   - See agents working in real-time
   - Monitor progress and logs
   - View evaluation scores

## Deployment

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize (if not done)
firebase init hosting

# Build
yarn build

# Deploy
firebase deploy
```

### Vercel

1. Connect GitHub repository
2. Add environment variables
3. Deploy

## Troubleshooting

### Firebase Auth Issues
- Ensure your domain is added to authorized domains
- Check if Auth providers are enabled
- Verify API keys in `.env`

### Hugging Face API Issues
- Verify token is valid
- Check rate limits
- Try a different model if needed

### Build Issues
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && yarn install`
- Check for TypeScript errors

## Tech Stack Details

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS + shadcn/ui
- **Animation**: Framer Motion
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **Storage**: Firebase Storage
- **AI**: Hugging Face (Qwen/Qwen2.5-Coder-32B-Instruct)

## GitHub Repository

https://github.com/Anik-da/CodexForge

## Support

For issues or questions, please open an issue on GitHub.
