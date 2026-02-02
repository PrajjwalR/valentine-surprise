# 💖 Valentine Surprise

A beautiful, interactive, and real-time web application to create and share personalized Valentine's Day surprises with your special someone.

![Valentine Surprise Preview](public/file.svg) <!-- Replace with a real screenshot if available -->

## ✨ Features

- **Personalized Surprises**: Create custom messages with details about how you met.
- **Interactive "No" Button**: A playful escaping button that makes it impossible to say no!
- **Dynamic "Yes" Button**: The "Yes" button grows bigger and more inviting with every "No" attempt.
- **Real-time Notifications**: The creator gets an instant **"THEY SAID YES! 🎉"** celebration on their screen when the partner accepts.
- **WhatsApp Integration**:
  - Share the surprise link via WhatsApp with a pre-filled romantic message.
  - Partner can notify the creator back on WhatsApp with a single click.
- **Romantic Aesthetics**: Soft pink/red gradients, floating hearts, and magical celebration animations using Framer Motion and react-confetti.
- **Fully Responsive**: Optimized for a magical experience on both desktop and mobile devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: Vanilla CSS with Modern Design Principles
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [react-confetti](https://github.com/alampros/react-confetti)
- **Database**: [Firebase Firestore](https://firebase.google.com/) (Real-time listeners)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### 1. Prerequisites
- Node.js installed
- A Firebase project

### 2. Setup Environment Variables
Create a `.env.local` file in the root directory and add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Firebase Security Rules
In your Firebase Console, go to **Firestore Database > Rules** and paste the following:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /surprises/{surpriseId} {
      allow create: if isValidCreate();
      allow read: if true;
      allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly(['isAccepted'])
                    && request.resource.data.isAccepted == true;
      allow delete: if false;
    }
  }
}

function isValidCreate() {
  let data = request.resource.data;
  return
    data.creatorName is string &&
    data.partnerName is string &&
    data.age is string &&
    data.whenMet is string &&
    data.whereMet is string &&
    data.message is string &&
    data.creatorPhone is string &&
    data.isAccepted == false &&
    data.createdAt is timestamp;
}
```

### 4. Install and Run

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to create your first surprise!

## 📜 License
Created with ❤️ for Valentine's Day.
