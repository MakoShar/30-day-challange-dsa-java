// Notes System Module

let notesAutoSaveInterval = null;

// Load notes for a specific day
async function loadNotes(dayId) {
    const textarea = document.getElementById('notes-textarea');
    if (!textarea) return;

    try {
        const user = await getCurrentUser();
        if (user) {
            const userData = await getUserData(user.uid);
            if (userData && userData.notes && userData.notes[`day${dayId}`]) {
                textarea.value = userData.notes[`day${dayId}`];
            }
        }
    } catch (error) {
        console.error('Error loading notes:', error);
    }
}

// Setup auto-save for notes
function setupNotesAutoSave(dayId) {
    const textarea = document.getElementById('notes-textarea');
    const statusDiv = document.getElementById('notes-status');
    if (!textarea) return;

    // Clear any existing interval
    if (notesAutoSaveInterval) {
        clearInterval(notesAutoSaveInterval);
    }

    // Save notes every 5 seconds
    notesAutoSaveInterval = setInterval(async () => {
        await saveNotes(dayId, textarea.value, statusDiv);
    }, 5000);

    // Also save on blur (when user leaves the textarea)
    textarea.addEventListener('blur', async () => {
        await saveNotes(dayId, textarea.value, statusDiv);
    });
}

// Save notes to Firestore
async function saveNotes(dayId, content, statusDiv = null) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            if (statusDiv) {
                statusDiv.textContent = '⚠️ Login to save notes';
            }
            return;
        }

        await db.collection('users').doc(user.uid).update({
            [`notes.day${dayId}`]: content
        });

        if (statusDiv) {
            statusDiv.textContent = '✓ Saved';
            setTimeout(() => {
                statusDiv.textContent = '';
            }, 2000);
        }

        console.log('Notes saved successfully');
    } catch (error) {
        console.error('Error saving notes:', error);
        if (statusDiv) {
            statusDiv.textContent = '✗ Error saving notes';
        }
    }
}

// Get notes for a specific day
async function getNotes(userId, dayId) {
    try {
        const userDoc = await db.collection('users').doc(userId).get();
        if (userDoc.exists) {
            const userData = userDoc.data();
            return userData.notes && userData.notes[`day${dayId}`] ? userData.notes[`day${dayId}`] : '';
        }
        return '';
    } catch (error) {
        console.error('Error getting notes:', error);
        return '';
    }
}

// Delete notes for a specific day
async function deleteNotes(dayId) {
    try {
        const user = await getCurrentUser();
        if (!user) return;

        await db.collection('users').doc(user.uid).update({
            [`notes.day${dayId}`]: firebase.firestore.FieldValue.delete()
        });

        console.log('Notes deleted successfully');
        return true;
    } catch (error) {
        console.error('Error deleting notes:', error);
        return false;
    }
}

// Get all notes for a user
async function getAllNotes(userId) {
    try {
        const userDoc = await db.collection('users').doc(userId).get();
        if (userDoc.exists) {
            const userData = userDoc.data();
            return userData.notes || {};
        }
        return {};
    } catch (error) {
        console.error('Error getting all notes:', error);
        return {};
    }
}

// Clear auto-save interval (call when leaving page)
function clearNotesAutoSave() {
    if (notesAutoSaveInterval) {
        clearInterval(notesAutoSaveInterval);
        notesAutoSaveInterval = null;
    }
}

// Clear auto-save when page is unloaded
window.addEventListener('beforeunload', clearNotesAutoSave);
