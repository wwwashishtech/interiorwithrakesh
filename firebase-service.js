// firebase-service.js - Firebase CRUD operations

// ============ PROJECTS FUNCTIONS ============

// Get all projects from Firebase
async function getProjectsFromFirebase() {
  try {
    const q = query(projectsCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const projects = [];
    querySnapshot.forEach((doc) => {
      projects.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return projects;
  } catch (error) {
    console.error("Error getting projects:", error);
    return [];
  }
}

// Add new project to Firebase
async function addProjectToFirebase(project) {
  try {
    const docRef = await addDoc(projectsCollection, {
      ...project,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding project:", error);
    return { success: false, error: error.message };
  }
}

// Update project in Firebase
async function updateProjectInFirebase(projectId, updatedData) {
  try {
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      ...updatedData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating project:", error);
    return { success: false, error: error.message };
  }
}

// Delete project from Firebase
async function deleteProjectFromFirebase(projectId) {
  try {
    const projectRef = doc(db, 'projects', projectId);
    await deleteDoc(projectRef);
    return { success: true };
  } catch (error) {
    console.error("Error deleting project:", error);
    return { success: false, error: error.message };
  }
}

// Real-time listener for projects
function listenToProjects(callback) {
  const q = query(projectsCollection, orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const projects = [];
    snapshot.forEach((doc) => {
      projects.push({
        id: doc.id,
        ...doc.data()
      });
    });
    callback(projects);
  });
}

// ============ SUBSCRIBERS FUNCTIONS ============

// Add subscriber to Firebase
async function addSubscriberToFirebase(email) {
  try {
    // Check if email already exists
    const q = query(subscribersCollection, where('email', '==', email));
    const existing = await getDocs(q);
    
    if (!existing.empty) {
      return { success: false, error: "Email already subscribed" };
    }
    
    await addDoc(subscribersCollection, {
      email: email,
      subscribedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error adding subscriber:", error);
    return { success: false, error: error.message };
  }
}

// Get all subscribers
async function getSubscribersFromFirebase() {
  try {
    const q = query(subscribersCollection, orderBy('subscribedAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const subscribers = [];
    querySnapshot.forEach((doc) => {
      subscribers.push({
        id: doc.id,
        email: doc.data().email,
        subscribedAt: doc.data().subscribedAt
      });
    });
    return subscribers;
  } catch (error) {
    console.error("Error getting subscribers:", error);
    return [];
  }
}

// Delete subscriber
async function deleteSubscriberFromFirebase(subscriberId) {
  try {
    const subscriberRef = doc(db, 'subscribers', subscriberId);
    await deleteDoc(subscriberRef);
    return { success: true };
  } catch (error) {
    console.error("Error deleting subscriber:", error);
    return { success: false, error: error.message };
  }
}

// ============ INQUIRIES FUNCTIONS ============

// Add contact inquiry to Firebase
async function addInquiryToFirebase(inquiry) {
  try {
    await addDoc(inquiriesCollection, {
      ...inquiry,
      createdAt: serverTimestamp(),
      status: 'new'
    });
    return { success: true };
  } catch (error) {
    console.error("Error adding inquiry:", error);
    return { success: false, error: error.message };
  }
}

// Get all inquiries (for admin)
async function getInquiriesFromFirebase() {
  try {
    const q = query(inquiriesCollection, orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const inquiries = [];
    querySnapshot.forEach((doc) => {
      inquiries.push({
        id: doc.id,
        ...doc.data()
      });
    });
    return inquiries;
  } catch (error) {
    console.error("Error getting inquiries:", error);
    return [];
  }
}

// Update inquiry status
async function updateInquiryStatus(inquiryId, status) {
  try {
    const inquiryRef = doc(db, 'inquiries', inquiryId);
    await updateDoc(inquiryRef, {
      status: status,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating inquiry:", error);
    return { success: false, error: error.message };
  }
}

// ============ STATS FUNCTIONS ============

// Increment page view counter
async function incrementPageView(pageName) {
  try {
    const statsRef = doc(db, 'stats', 'pageViews');
    const statsDoc = await getDocs(query(collection(db, 'stats'), where('__name__', '==', 'pageViews')));
    
    if (!statsDoc.empty) {
      const currentViews = statsDoc.docs[0].data()[pageName] || 0;
      await updateDoc(statsRef, {
        [pageName]: currentViews + 1,
        lastUpdated: serverTimestamp()
      });
    } else {
      await addDoc(collection(db, 'stats'), {
        [pageName]: 1,
        lastUpdated: serverTimestamp()
      });
    }
  } catch (error) {
    console.error("Error updating stats:", error);
  }
}

// Export functions to window
window.getProjectsFromFirebase = getProjectsFromFirebase;
window.addProjectToFirebase = addProjectToFirebase;
window.updateProjectInFirebase = updateProjectInFirebase;
window.deleteProjectFromFirebase = deleteProjectFromFirebase;
window.listenToProjects = listenToProjects;
window.addSubscriberToFirebase = addSubscriberToFirebase;
window.getSubscribersFromFirebase = getSubscribersFromFirebase;
window.deleteSubscriberFromFirebase = deleteSubscriberFromFirebase;
window.addInquiryToFirebase = addInquiryToFirebase;
window.getInquiriesFromFirebase = getInquiriesFromFirebase;
window.updateInquiryStatus = updateInquiryStatus;
window.incrementPageView = incrementPageView;