// Firebase Configuration
// Replace these values with your Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyBWXerN4sX4N8bmemEeQusTohH_eFl7ugo",
  authDomain: "dsa-in-java-e1510.firebaseapp.com",
  projectId: "dsa-in-java-e1510",
  storageBucket: "dsa-in-java-e1510.firebasestorage.app",
  messagingSenderId: "136835507730",
  appId: "1:136835507730:web:071615b1c9fb23b6cd1acb"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = firebase.auth();
const db = firebase.firestore();

// Keep users signed in across browser sessions
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL)
  .catch((err) => {
    console.log('Auth persistence setup failed:', err.message);
  });

// Enable persistence for offline support
db.enablePersistence()
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      console.log('Persistence failed: Multiple tabs open');
    } else if (err.code == 'unimplemented') {
      console.log('Persistence not supported');
    }
  });
