// Firebase Authentication Module

// Email/Password Registration
async function handleEmailRegister(email, password, name) {
    try {
        // Create user with email and password
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Update user profile with display name
        await user.updateProfile({ displayName: name });

        // Create user document in Firestore
        await db.collection('users').doc(user.uid).set({
            profile: {
                name: name,
                email: email,
                joinedAt: firebase.firestore.FieldValue.serverTimestamp()
            },
            progress: {
                currentDay: 1,
                completedDays: []
            },
            notes: {},
            quiz: {},
            streak: {
                current: 0,
                highest: 0,
                lastActiveDate: null
            }
        });

        // Send email verification
        await user.sendEmailVerification();

        console.log('User registered successfully');
        window.location.href = '../dashboard/dashboard.html';
    } catch (error) {
        console.error('Registration error:', error);
        throw error;
    }
}

// Email/Password Login
async function handleEmailLogin(email, password) {
    try {
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // Check if email is verified
        if (!user.emailVerified) {
            await auth.signOut();
            throw new Error('Please verify your email before logging in. Check your inbox for the verification link.');
        }

        // Update streak
        await updateStreak(user.uid);

        console.log('User logged in successfully');
        window.location.href = '../dashboard/dashboard.html';
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

// Google Login
async function handleGoogleLogin() {
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const userCredential = await auth.signInWithPopup(provider);
        const user = userCredential.user;

        // Check if user document exists
        const userDoc = await db.collection('users').doc(user.uid).get();

        if (!userDoc.exists) {
            // Create new user document
            await db.collection('users').doc(user.uid).set({
                profile: {
                    name: user.displayName,
                    email: user.email,
                    joinedAt: firebase.firestore.FieldValue.serverTimestamp()
                },
                progress: {
                    currentDay: 1,
                    completedDays: []
                },
                notes: {},
                quiz: {},
                streak: {
                    current: 0,
                    highest: 0,
                    lastActiveDate: null
                }
            });
        } else {
            // Update streak for existing user
            await updateStreak(user.uid);
        }

        console.log('Google login successful');
        window.location.href = '../dashboard/dashboard.html';
    } catch (error) {
        console.error('Google login error:', error);
        throw error;
    }
}

// Logout
async function handleLogout() {
    try {
        await auth.signOut();
        console.log('User logged out');
        window.location.href = '../index.html';
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
}

// Update Streak
async function updateStreak(userId) {
    try {
        const userDoc = await db.collection('users').doc(userId).get();
        const userData = userDoc.data();
        const streak = userData.streak || { current: 0, highest: 0, lastActiveDate: null };

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const lastActive = streak.lastActiveDate ? streak.lastActiveDate.toDate() : null;

        if (lastActive) {
            lastActive.setHours(0, 0, 0, 0);
            const diffTime = today - lastActive;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                // Consecutive day
                streak.current += 1;
                streak.highest = Math.max(streak.current, streak.highest);
            } else if (diffDays > 1) {
                // Streak broken
                streak.current = 1;
            }
            // If diffDays === 0, same day, don't update
        } else {
            // First login
            streak.current = 1;
            streak.highest = 1;
        }

        streak.lastActiveDate = firebase.firestore.FieldValue.serverTimestamp();

        await db.collection('users').doc(userId).update({
            'streak.current': streak.current,
            'streak.highest': streak.highest,
            'streak.lastActiveDate': streak.lastActiveDate
        });

        console.log('Streak updated:', streak);
    } catch (error) {
        console.error('Streak update error:', error);
    }
}

// Get Current User
function getCurrentUser() {
    return new Promise((resolve, reject) => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            unsubscribe();
            resolve(user);
        }, reject);
    });
}

// Check if User is Logged In
async function requireAuth() {
    const user = await getCurrentUser();
    if (!user) {
        window.location.href = '../auth/login.html';
        return false;
    }
    return true;
}

// Redirect if Already Logged In
async function redirectIfLoggedIn() {
    const user = await getCurrentUser();
    if (user) {
        window.location.href = '../dashboard/dashboard.html';
        return true;
    }
    return false;
}

// Get User Data
async function getUserData(userId) {
    try {
        const userDoc = await db.collection('users').doc(userId).get();
        if (userDoc.exists) {
            return userDoc.data();
        }
        return null;
    } catch (error) {
        console.error('Error getting user data:', error);
        return null;
    }
}

// Listen to Auth State Changes
function onAuthStateChanged(callback) {
    return auth.onAuthStateChanged(callback);
}

// Password Reset
async function handlePasswordReset(email) {
    try {
        await auth.sendPasswordResetEmail(email);
        console.log('Password reset email sent');
        return true;
    } catch (error) {
        console.error('Password reset error:', error);
        throw error;
    }
}
