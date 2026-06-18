// Dashboard JavaScript Module

// Day data for roadmap
const dayData = [
    { id: 1, title: 'Arrays Fundamentals', url: '../pages/day-1-arrays.html' },
    { id: 2, title: 'Hashing', url: '../pages/day-2-hashing.html' },
    { id: 3, title: 'Two Pointers', url: '../pages/day-3-two-pointers.html' },
    { id: 4, title: 'Sliding Window', url: '../pages/day-4-sliding-window.html' },
    { id: 5, title: 'Prefix Sum', url: '../pages/day-5-prefix-sum.html' },
    { id: 6, title: 'Strings', url: '../pages/day-6-strings.html' },
    { id: 7, title: 'Recursion', url: '../pages/day-7-recursion.html' },
    { id: 8, title: 'Linked List Basics', url: '../pages/day-8-linked-list.html' },
    { id: 9, title: 'Advanced Linked List', url: '../pages/day-9-advanced-linked-list.html' },
    { id: 10, title: 'Stack', url: '../pages/day-10-stack.html' },
    { id: 10.5, title: 'Bit Manipulation', url: '../pages/day-10-5-bit-manipulation.html' },
    { id: 11, title: 'Monotonic Stack', url: '../pages/day-11-monotonic-stack.html' },
    { id: 12, title: 'Queue & Deque', url: '../pages/day-12-queue.html' },
    { id: 13, title: 'Binary Search', url: '../pages/day-13-binary-search.html' },
    { id: 14, title: 'Binary Search Advanced', url: '../pages/day-14-binary-search-advanced.html' },
    { id: 15, title: 'Trees Fundamentals', url: '../pages/day-15-trees.html' },
    { id: 16, title: 'Midway Assessment', url: '../pages/day-16-assessment.html' },
    { id: 17, title: 'Tree BFS', url: '../pages/day-17-tree-bfs.html' },
    { id: 18, title: 'BST', url: '../pages/day-18-bst.html' },
    { id: 19, title: 'Heap & Priority Queue', url: '../pages/day-19-heap.html' },
    { id: 20, title: 'Graph Basics', url: '../pages/day-20-graph-basics.html' },
    { id: 21, title: 'Graph Traversal', url: '../pages/day-21-graph-traversal.html' },
    { id: 22, title: 'Graph Advanced', url: '../pages/day-22-graph-advanced.html' },
    { id: 23, title: 'Greedy Algorithms', url: '../pages/day-23-greedy.html' },
    { id: 24, title: 'DP Fundamentals', url: '../pages/day-24-dp-fundamentals.html' },
    { id: 25, title: 'DP Intermediate', url: '../pages/day-25-dp-intermediate.html' },
    { id: 26, title: 'DP Advanced', url: '../pages/day-26-dp-advanced.html' },
    { id: 27, title: 'Trie + Backtracking', url: '../pages/day-27-trie-backtracking.html' },
    { id: 28, title: 'DSU + Revision', url: '../pages/day-28-dsu.html' },
    { id: 29, title: 'Mock OA', url: '../pages/day-29-mock-oa.html' },
    { id: 30, title: 'Final Assessment', url: '../pages/day-30-final-assessment.html' }
];

// Initialize Dashboard
async function initDashboard() {
    try {
        // Check authentication
        const user = await getCurrentUser();
        if (!user) {
            window.location.href = '../auth/login.html';
            return;
        }

        // Get user data
        const userData = await getUserData(user.uid);
        if (!userData) {
            console.error('User data not found');
            return;
        }

        // Update UI with user data
        updateDashboardUI(userData, user);

        // Hide loading, show content
        document.getElementById('loading').classList.add('hidden');
        document.getElementById('dashboard-content').classList.remove('hidden');

    } catch (error) {
        console.error('Dashboard initialization error:', error);
        document.getElementById('loading').innerHTML = '<p class="text-danger">Error loading dashboard. Please try again.</p>';
    }
}

// Update Dashboard UI
function updateDashboardUI(userData, user) {
    const profile = userData.profile || {};
    const progress = userData.progress || { currentDay: 1, completedDays: [] };
    const streak = userData.streak || { current: 0, highest: 0 };
    const quiz = userData.quiz || {};
    const notes = userData.notes || {};

    // Update user name
    const displayName = profile.name || user.displayName || 'User';
    document.getElementById('user-name').textContent = displayName;
    document.getElementById('header-name').textContent = displayName.split(' ')[0];

    // Update stats
    const completedCount = progress.completedDays.length;
    const progressPercentage = Math.round((completedCount / 30) * 100);

    document.getElementById('progress-percentage').textContent = progressPercentage + '%';
    document.getElementById('streak-count').textContent = streak.current;
    document.getElementById('completed-days').textContent = completedCount;

    // Calculate average quiz score
    const quizScores = Object.values(quiz).map(q => q.score).filter(s => s !== undefined);
    const avgQuizScore = quizScores.length > 0 
        ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length) 
        : 0;
    document.getElementById('quiz-average').textContent = avgQuizScore + '/10';

    // Update current day
    document.getElementById('current-day-display').textContent = progress.currentDay;

    // Update continue button
    const currentDayData = dayData.find(d => d.id === progress.currentDay);
    if (currentDayData) {
        document.getElementById('continue-btn').href = currentDayData.url;
    }

    // Update progress bar
    document.getElementById('progress-text').textContent = progressPercentage + '%';
    document.getElementById('progress-fill').style.width = progressPercentage + '%';

    // Update progress badge
    const badge = document.getElementById('progress-badge');
    if (progressPercentage === 0) {
        badge.textContent = 'Beginner';
        badge.className = 'badge badge-primary';
    } else if (progressPercentage < 30) {
        badge.textContent = 'Getting Started';
        badge.className = 'badge badge-primary';
    } else if (progressPercentage < 60) {
        badge.textContent = 'Making Progress';
        badge.className = 'badge badge-warning';
    } else if (progressPercentage < 90) {
        badge.textContent = 'Almost There';
        badge.className = 'badge badge-success';
    } else {
        badge.textContent = 'DSA Master';
        badge.className = 'badge badge-success';
    }

    // Render roadmap grid
    renderRoadmapGrid(progress);

    // Render quiz summary
    renderQuizSummary(quiz);

    // Render notes preview
    renderNotesPreview(notes);
}

// Render Roadmap Grid
function renderRoadmapGrid(progress) {
    const grid = document.getElementById('roadmap-grid');
    grid.innerHTML = '';

    dayData.forEach(day => {
        const isCompleted = progress.completedDays.includes(day.id);
        const isCurrent = day.id === progress.currentDay;
        const isLocked = day.id > progress.currentDay && !isCompleted;

        const dayElement = document.createElement('div');
        dayElement.className = 'roadmap-day';
        
        if (isCompleted) {
            dayElement.classList.add('completed');
        } else if (isCurrent) {
            dayElement.classList.add('current');
        } else if (isLocked) {
            dayElement.classList.add('locked');
        }

        dayElement.innerHTML = `
            <div class="day-number">Day ${day.id}</div>
            <div class="day-title">${day.title}</div>
            <div class="day-status ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}">
                ${isCompleted ? '✓ Completed' : isCurrent ? '→ Current' : isLocked ? '🔒 Locked' : 'Pending'}
            </div>
        `;

        if (!isLocked) {
            dayElement.onclick = () => {
                window.location.href = day.url;
            };
        }

        grid.appendChild(dayElement);
    });
}

// Render Quiz Summary
function renderQuizSummary(quiz) {
    const quizList = document.getElementById('quiz-list');
    const quizEntries = Object.entries(quiz).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 5);

    if (quizEntries.length === 0) {
        quizList.innerHTML = '<p class="text-secondary">No quizzes completed yet</p>';
        return;
    }

    quizList.innerHTML = '';
    quizEntries.forEach(([dayId, quizData]) => {
        const score = quizData.score || 0;
        let scoreClass = 'poor';
        if (score >= 9) scoreClass = 'excellent';
        else if (score >= 7) scoreClass = 'good';
        else if (score >= 5) scoreClass = 'average';

        const quizItem = document.createElement('div');
        quizItem.className = 'quiz-item';
        quizItem.innerHTML = `
            <span>Day ${dayId}</span>
            <span class="quiz-score ${scoreClass}">${score}/10</span>
        `;
        quizList.appendChild(quizItem);
    });
}

// Render Notes Preview
function renderNotesPreview(notes) {
    const notesList = document.getElementById('notes-list');
    const notesEntries = Object.entries(notes).filter(([_, note]) => note && note.trim().length > 0);

    document.getElementById('notes-count').textContent = notesEntries.length + ' notes';

    if (notesEntries.length === 0) {
        notesList.innerHTML = '<p class="text-secondary">No notes yet. Start taking notes on your learning pages!</p>';
        return;
    }

    notesList.innerHTML = '';
    notesEntries.slice(0, 5).forEach(([dayId, note]) => {
        const noteItem = document.createElement('div');
        noteItem.className = 'note-item';
        noteItem.innerHTML = `
            <div class="note-day">Day ${dayId}</div>
            <div class="note-preview">${note}</div>
        `;
        noteItem.onclick = () => {
            const dayData = dayData.find(d => d.id === parseInt(dayId));
            if (dayData) {
                window.location.href = dayData.url;
            }
        };
        notesList.appendChild(noteItem);
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDashboard);
