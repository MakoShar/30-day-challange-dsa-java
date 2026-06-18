// Progress Tracking Module

// Complete a day
async function completeDay() {
    const dayId = typeof DAY_ID !== 'undefined' ? DAY_ID : 1;
    const completeBtn = document.getElementById('complete-btn');
    const statusDiv = document.getElementById('complete-status');

    try {
        const user = await getCurrentUser();
        if (!user) {
            statusDiv.innerHTML = '<p class="text-danger">Please login to track your progress.</p>';
            return;
        }

        // Check if quiz is passed
        const quizResult = await getQuizResult(user.uid, dayId);
        if (!quizResult || !quizResult.passed) {
            statusDiv.innerHTML = '<p class="text-warning">Please pass the quiz (70%+) before marking this day as complete.</p>';
            return;
        }

        // Update progress in Firestore
        const userDoc = await db.collection('users').doc(user.uid).get();
        const userData = userDoc.data();
        const progress = userData.progress || { currentDay: 1, completedDays: [] };

        // Add day to completed days if not already completed
        if (!progress.completedDays.includes(dayId)) {
            progress.completedDays.push(dayId);
        }

        // Update current day to next day
        const nextDay = dayId + 1;
        if (nextDay <= 30 && !progress.completedDays.includes(nextDay)) {
            progress.currentDay = nextDay;
        }

        await db.collection('users').doc(user.uid).update({
            'progress.completedDays': progress.completedDays,
            'progress.currentDay': progress.currentDay
        });

        // Update UI
        completeBtn.textContent = '✓ Day Completed!';
        completeBtn.classList.add('completed');
        completeBtn.disabled = true;
        statusDiv.innerHTML = '<p class="text-success">Great job! Day marked as complete. Next day unlocked!</p>';

        console.log('Day completed successfully');
    } catch (error) {
        console.error('Error completing day:', error);
        statusDiv.innerHTML = '<p class="text-danger">Error marking day as complete. Please try again.</p>';
    }
}

// Check if a day is completed
async function checkDayCompletion(dayId) {
    const completeBtn = document.getElementById('complete-btn');
    if (!completeBtn) return;

    try {
        const user = await getCurrentUser();
        if (!user) {
            completeBtn.textContent = 'Login to Track Progress';
            return;
        }

        const userData = await getUserData(user.uid);
        if (!userData) return;

        const progress = userData.progress || { currentDay: 1, completedDays: [] };
        const isCompleted = progress.completedDays.includes(dayId);

        if (isCompleted) {
            completeBtn.textContent = '✓ Day Completed';
            completeBtn.classList.add('completed');
            completeBtn.disabled = true;
        }
    } catch (error) {
        console.error('Error checking day completion:', error);
    }
}

// Get progress percentage
async function getProgressPercentage(userId) {
    try {
        const userData = await getUserData(userId);
        if (!userData) return 0;

        const progress = userData.progress || { currentDay: 1, completedDays: [] };
        const completedCount = progress.completedDays.length;
        return Math.round((completedCount / 30) * 100);
    } catch (error) {
        console.error('Error getting progress percentage:', error);
        return 0;
    }
}

// Get current day
async function getCurrentDay(userId) {
    try {
        const userData = await getUserData(userId);
        if (!userData) return 1;

        const progress = userData.progress || { currentDay: 1, completedDays: [] };
        return progress.currentDay;
    } catch (error) {
        console.error('Error getting current day:', error);
        return 1;
    }
}

// Get completed days
async function getCompletedDays(userId) {
    try {
        const userData = await getUserData(userId);
        if (!userData) return [];

        const progress = userData.progress || { currentDay: 1, completedDays: [] };
        return progress.completedDays;
    } catch (error) {
        console.error('Error getting completed days:', error);
        return [];
    }
}

// Check if day is locked
async function isDayLocked(dayId) {
    try {
        const user = await getCurrentUser();
        if (!user) return false; // Guest users can access all days

        const userData = await getUserData(user.uid);
        if (!userData) return false;

        const progress = userData.progress || { currentDay: 1, completedDays: [] };
        
        // Day is locked if it's greater than current day and not completed
        return dayId > progress.currentDay && !progress.completedDays.includes(dayId);
    } catch (error) {
        console.error('Error checking if day is locked:', error);
        return false;
    }
}

// Reset progress (for testing purposes)
async function resetProgress() {
    try {
        const user = await getCurrentUser();
        if (!user) return;

        await db.collection('users').doc(user.uid).update({
            'progress.currentDay': 1,
            'progress.completedDays': []
        });

        console.log('Progress reset successfully');
        return true;
    } catch (error) {
        console.error('Error resetting progress:', error);
        return false;
    }
}

// Get all progress data
async function getAllProgress(userId) {
    try {
        const userData = await getUserData(userId);
        if (!userData) return null;

        return {
            currentDay: userData.progress?.currentDay || 1,
            completedDays: userData.progress?.completedDays || [],
            percentage: Math.round(((userData.progress?.completedDays?.length || 0) / 30) * 100),
            streak: userData.streak || { current: 0, highest: 0 },
            quiz: userData.quiz || {},
            notes: userData.notes || {}
        };
    } catch (error) {
        console.error('Error getting all progress:', error);
        return null;
    }
}
