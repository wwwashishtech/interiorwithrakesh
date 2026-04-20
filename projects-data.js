// projects-data.js - Updated with Firebase support

let designProjects = [];
let projectsUnsubscribe = null;

// Initialize projects from Firebase
async function initializeProjects() {
  try {
    // Try to load from Firebase first
    if (typeof getProjectsFromFirebase === 'function') {
      const firebaseProjects = await getProjectsFromFirebase();
      
      if (firebaseProjects && firebaseProjects.length > 0) {
        designProjects = firebaseProjects;
        console.log('Loaded projects from Firebase:', designProjects.length);
        storeProjectsLocally();
        return designProjects;
      }
    }
    
    // Fallback to localStorage or default projects
    const saved = localStorage.getItem("rakesh_designs_v2");
    if (saved) {
      designProjects = JSON.parse(saved);
      console.log('Loaded projects from localStorage:', designProjects.length);
    } else {
      // Default projects
      designProjects = [
        { 
          id: 'default1',
          title: "🌿 Cozy Corner Sofa Set", 
          description: "Super comfortable sofa that makes your living room feel like a warm hug. Loved by families!",
          category: "living",
          img1: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/Sofa1.jpg",
          img2: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/Sofa2.png",
          insta: "https://www.instagram.com/p/Cv2aPp8SYPR/"
        },
        { 
          id: 'default2',
          title: "🎬 Blue magic TV unit", 
          description: "Sleek, modern TV cabinet in soothing blue – perfect for movie nights & family time.",
          category: "living",
          img1: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/Tv%20unit.png",
          img2: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/Unit%202.png",
          insta: "https://www.instagram.com/p/CjDkoxyNg6O/"
        },
        { 
          id: 'default3',
          title: "🍳 Smart modular kitchen", 
          description: "Modern cooking space with smart storage & elegant finish – cooking becomes a joy.",
          category: "kitchen",
          img1: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/Kitchen%201.png",
          img2: "https://raw.githubusercontent.com/asv1407/interiorwithrakesh/main/IMG_20230813_185702.jpg",
          insta: "https://www.instagram.com/p/CjDiOtsth6n/"
        }
      ];
      storeProjectsLocally();
      console.log('Loaded default projects');
      
      // Upload defaults to Firebase if available
      if (typeof addProjectToFirebase === 'function') {
        for (const project of designProjects) {
          await addProjectToFirebase(project);
        }
        console.log('Default projects uploaded to Firebase');
      }
    }
    
    return designProjects;
  } catch (error) {
    console.error('Error initializing projects:', error);
    return designProjects;
  }
}

function storeProjectsLocally() {
  localStorage.setItem("rakesh_designs_v2", JSON.stringify(designProjects));
}

function getProjects() {
  return designProjects;
}

async function addProject(project) {
  try {
    let result;
    
    // Try Firebase first
    if (typeof addProjectToFirebase === 'function') {
      result = await addProjectToFirebase(project);
      if (result.success) {
        // Refresh projects from Firebase
        designProjects = await getProjectsFromFirebase();
        storeProjectsLocally();
        triggerUIRefresh();
        return result;
      }
    }
    
    // Fallback to localStorage
    const newProject = {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    designProjects.unshift(newProject);
    storeProjectsLocally();
    triggerUIRefresh();
    return { success: true, id: newProject.id };
    
  } catch (error) {
    console.error('Error adding project:', error);
    return { success: false, error: error.message };
  }
}

async function deleteProjectById(id) {
  try {
    // Try Firebase first
    if (typeof deleteProjectFromFirebase === 'function') {
      const result = await deleteProjectFromFirebase(id);
      if (result.success) {
        designProjects = designProjects.filter(p => p.id !== id);
        storeProjectsLocally();
        triggerUIRefresh();
        return result;
      }
    }
    
    // Fallback to localStorage
    designProjects = designProjects.filter(p => p.id !== id);
    storeProjectsLocally();
    triggerUIRefresh();
    return { success: true };
    
  } catch (error) {
    console.error('Error deleting project:', error);
    return { success: false, error: error.message };
  }
}

async function updateProject(projectId, updatedData) {
  try {
    // Try Firebase first
    if (typeof updateProjectInFirebase === 'function') {
      const result = await updateProjectInFirebase(projectId, updatedData);
      if (result.success) {
        designProjects = await getProjectsFromFirebase();
        storeProjectsLocally();
        triggerUIRefresh();
        return result;
      }
    }
    
    // Fallback to localStorage
    const index = designProjects.findIndex(p => p.id === projectId);
    if (index !== -1) {
      designProjects[index] = { ...designProjects[index], ...updatedData };
      storeProjectsLocally();
      triggerUIRefresh();
      return { success: true };
    }
    return { success: false, error: 'Project not found' };
    
  } catch (error) {
    console.error('Error updating project:', error);
    return { success: false, error: error.message };
  }
}

function triggerUIRefresh() {
  // Trigger refresh on projects page if open
  if (typeof renderAllProjects === 'function') {
    renderAllProjects(designProjects, 'all');
  }
  
  // Trigger refresh on homepage featured projects
  if (typeof renderFeaturedProjects === 'function') {
    const featured = designProjects.slice(0, 3);
    renderFeaturedProjects(featured);
  }
  
  // Trigger admin panel refresh
  if (typeof renderAdminList === 'function') {
    renderAdminList();
  }
}

// Setup real-time listener for automatic updates
function setupRealtimeProjects(callback) {
  if (typeof listenToProjects === 'function') {
    if (projectsUnsubscribe) {
      projectsUnsubscribe();
    }
    projectsUnsubscribe = listenToProjects((projects) => {
      designProjects = projects;
      storeProjectsLocally();
      if (callback) callback(projects);
      triggerUIRefresh();
    });
  }
}

// Initialize on load
initializeProjects();

// Export functions
window.getProjects = getProjects;
window.addProject = addProject;
window.deleteProjectById = deleteProjectById;
window.updateProject = updateProject;
window.setupRealtimeProjects = setupRealtimeProjects;