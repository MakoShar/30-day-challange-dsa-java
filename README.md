# 30 Days Java DSA Challenge

A structured learning platform inspired by Striver's A2Z Sheet, helping students master Data Structures & Algorithms in Java through a 30-day roadmap with quizzes, progress tracking, and personal notes.

## 🚀 Features

- **30-Day Structured Roadmap**: From Arrays to Advanced DP, carefully curated learning path
- **Interactive Quizzes**: 10 MCQ/MSQ questions per day with instant feedback
- **Progress Tracking**: Track your completion, streak, and quiz scores
- **Personal Notes**: Auto-saving notes for each day
- **Firebase Authentication**: Google and Email/Password login
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Striver's Sheet Style**: Clean, modern UI inspired by popular DSA platforms

## 📋 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Firebase (Authentication + Firestore)
- **Hosting**: Can be deployed on Firebase Hosting or any static host

## 🔧 Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "30-days-dsa-challenge")
4. Follow the setup wizard (you can disable Google Analytics for now)
5. Click "Create project"

### Step 2: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** sign-in method
4. Enable **Google** sign-in method
5. For Google sign-in:
   - Add your project's authorized domain (e.g., `localhost` for development)
   - Download the configuration file

### Step 3: Create Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create database**
3. Choose a location (select one closest to your users)
4. Start in **Test mode** (for development) or **Production mode**
5. Create the following database structure:

```
users
  └── {uid}
      ├── profile
      │   ├── name: string
      │   ├── email: string
      │   └── joinedAt: timestamp
      ├── progress
      │   ├── currentDay: number
      │   └── completedDays: array
      ├── notes
      │   ├── day1: string
      │   ├── day2: string
      │   └── ...
      ├── quiz
      │   ├── day1
      │   │   ├── score: number
      │   │   ├── total: number
      │   │   ├── percentage: number
      │   │   ├── passed: boolean
      │   │   └── completedAt: timestamp
      │   └── ...
      └── streak
          ├── current: number
          ├── highest: number
          └── lastActiveDate: timestamp
```

### Step 4: Get Firebase Configuration

1. In Firebase Console, click the gear icon (Project Settings)
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`)
4. Register your app (name it "30-days-dsa-web")
5. Copy the firebaseConfig object

### Step 5: Update Firebase Config

1. Open `js/firebase-config.js`
2. Replace the placeholder values with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Step 6: Set Firestore Security Rules (Optional but Recommended)

For development, you can use test mode. For production, set up proper rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🏃 How to Run

### Option 1: Local Development Server

1. Clone or download this project
2. Complete Firebase setup (steps above)
3. Update `js/firebase-config.js` with your credentials
4. Use any local server:
   - **VS Code**: Install "Live Server" extension, right-click `index.html`, choose "Open with Live Server"
   - **Python**: `python -m http.server 8000`
   - **Node.js**: `npx serve`
   - **PHP**: `php -S localhost:8000`
5. Open `http://localhost:8000` in your browser

### Option 2: Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init` (select Hosting, use existing project)
4. Deploy: `firebase deploy`
5. Your site will be live at `https://YOUR_PROJECT_ID.web.app`

### Option 3: Other Static Hosting

You can deploy to:
- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Enable Pages in repository settings
- **Any static host**: Just upload the files

## 📁 Project Structure

```
30-days-dsa/
├── index.html                    # Landing page
├── auth/
│   ├── login.html               # Login page
│   └── register.html            # Registration page
├── dashboard/
│   └── dashboard.html            # User dashboard
├── pages/
│   ├── day-1-arrays.html        # Day 1 page
│   ├── day-2-hashing.html       # Day 2 page
│   ├── day-3-two-pointers.html  # Day 3 page
│   └── ...                      # Other day pages
├── css/
│   ├── global.css               # Global styles
│   └── day.css                  # Day page styles
├── js/
│   ├── firebase-config.js       # Firebase configuration
│   ├── auth.js                  # Authentication logic
│   ├── dashboard.js             # Dashboard logic
│   ├── quiz.js                  # Quiz system
│   ├── notes.js                 # Notes system
│   └── progress.js              # Progress tracking
├── assets/
│   ├── images/
│   ├── icons/
│   └── logos/
└── docs/
```

## 🎯 How to Use

### For Guest Users (No Login Required)

1. Browse the landing page
2. Access any day's learning content
3. Read theory, practice problems
4. Take quizzes (results not saved)

### For Registered Users

1. **Sign Up**: Create an account with email/password or Google
2. **Dashboard**: View your progress, streak, and quiz history
3. **Learn**: Go through each day's content
4. **Practice**: Solve problems on LeetCode/HackerRank
5. **Quiz**: Take the quiz (need 70% to pass)
6. **Notes**: Save personal notes for each day
7. **Complete**: Mark day as complete to unlock next day
8. **Track**: Monitor your progress on dashboard

## 📚 Day Structure

Each day includes:

1. **Goal**: Learning objective
2. **Study**: Theory and concepts
3. **Practice**: Implementation exercises
4. **Practice Platform**: LeetCode/HackerRank problems
5. **Test**: Important questions to solve
6. **Quiz**: 10 MCQ/MSQ questions
7. **Notes**: Personal note-taking area
8. **Success Criteria**: What you should be able to do
9. **Complete Button**: Mark day as complete

## 🔮 Future Enhancements

- [ ] Add remaining day pages (Day 4-30)
- [ ] Add quiz data for all days
- [ ] Leaderboard system
- [ ] Community discussion
- [ ] AI-powered hints
- [ ] Mock interview mode
- [ ] Company-wise problem sheets
- [ ] Mobile app (React Native)
- [ ] Dark mode toggle
- [ ] Export notes as PDF

## 🤝 Contributing

This is a learning platform project. To contribute:

1. Add more day pages following the template
2. Add quiz questions for each day
3. Improve the UI/UX
4. Fix bugs
5. Add new features

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Inspired by [Striver's A2Z DSA Sheet](https://takeuforward.org/dsa/strivers-a2z-sheet-learn-dsa-a-to-z)
- LeetCode and HackerRank for practice problems
- Firebase for backend services

## 📞 Support

If you face any issues:

1. Check Firebase setup steps
2. Ensure Firebase config is correctly updated
3. Check browser console for errors
4. Verify Firestore database rules
5. Make sure all Firebase services are enabled

## 🎓 Learning Path

The 30-day roadmap covers:

- **Week 1**: Arrays, Hashing, Two Pointers, Sliding Window, Prefix Sum, Strings, Recursion
- **Week 2**: Linked Lists, Stack, Bit Manipulation, Monotonic Stack, Queue, Binary Search
- **Week 3**: Trees, BST, Heap, Graphs, Graph Traversal, Graph Advanced, Greedy
- **Week 4**: DP Fundamentals, DP Intermediate, DP Advanced, Trie, Backtracking, DSU, Assessments

Happy Learning! 🚀
