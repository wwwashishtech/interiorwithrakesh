// Shared JavaScript functions

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if(sidebar) {
    sidebar.classList.toggle("open");
  }
}

// Close sidebar when clicking outside
document.addEventListener('click', function(event) {
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.querySelector(".menu-btn");
  if(sidebar && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
    sidebar.classList.remove('open');
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if(hash === "#") return;
    const targetEl = document.querySelector(hash);
    if(targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });
      const sidebar = document.getElementById("sidebar");
      if(sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
      }
    }
  });
});

// Render featured projects on homepage
function renderFeaturedProjects(projects) {
  const grid = document.getElementById("featuredProjectsGrid");
  if(!grid) return;
  
  if(!projects || projects.length === 0) {
    grid.innerHTML = "<p style='text-align:center; padding: 2rem;'>✨ Featured projects coming soon!</p>";
    return;
  }
  
  let html = "";
  projects.forEach(p => {
    html += `<div class="project-card" data-aos="fade-up">
        <div class="project-img-dual">
          <img src="${p.img1 || 'https://placehold.co/800x500?text=Beautiful+Space'}" 
               onerror="this.src='https://placehold.co/800x500?text=Interior+Design'"
               alt="${escapeHtml(p.title)}">
          <img src="${p.img2 || 'https://placehold.co/800x500?text=Home+Decor'}" 
               onerror="this.src='https://placehold.co/800x500?text=Luxury+Living'"
               alt="${escapeHtml(p.title)} - view 2">
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p style="padding:0 1rem 0.5rem;">${escapeHtml(p.description.substring(0, 100))}${p.description.length > 100 ? '...' : ''}</p>
        ${p.insta ? `<a href="${p.insta}" target="_blank" class="insta-link" rel="noopener noreferrer"><i class="fab fa-instagram"></i> See on Instagram →</a>` : ''}
        <div style="padding: 0 1rem 1rem;">
          <button class="view-details-btn" data-id="${p.id}" style="background: none; border: none; color: #C28254; font-weight: 600; cursor: pointer;">
            View Details <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>`;
  });
  grid.innerHTML = html;
  
  // Add click handlers for view details
  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const project = projects.find(p => p.id == id);
      if (project && typeof openProjectModal === 'function') {
        openProjectModal(project);
      }
    });
  });
  
  if(window.AOS) AOS.refresh();
}

// Render all projects on projects page
function renderAllProjects(projects, filter = 'all') {
  const grid = document.getElementById("allProjectsGrid");
  if(!grid) return;
  
  let filteredProjects = projects;
  if(filter !== 'all') {
    filteredProjects = projects.filter(p => p.category === filter);
  }
  
  if(!filteredProjects || filteredProjects.length === 0) {
    grid.innerHTML = "<div class='no-results'><i class='fas fa-search'></i><h3>No projects found</h3><p>Try adjusting your search or filter criteria</p></div>";
    return;
  }
  
  let html = "";
  filteredProjects.forEach(p => {
    const categoryName = getCategoryDisplayName(p.category);
    html += `<div class="project-card" data-aos="fade-up" data-project-id="${p.id}">
        <div class="project-badge">${categoryName}</div>
        <div class="project-img-dual">
          <img src="${p.img1 || 'https://placehold.co/800x500?text=Beautiful+Space'}" 
               onerror="this.src='https://placehold.co/800x500?text=Interior+Design'"
               alt="${escapeHtml(p.title)}">
          <img src="${p.img2 || 'https://placehold.co/800x500?text=Home+Decor'}" 
               onerror="this.src='https://placehold.co/800x500?text=Luxury+Living'"
               alt="${escapeHtml(p.title)} - view 2">
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p style="padding:0 1rem 0.5rem;">${escapeHtml(p.description.substring(0, 100))}${p.description.length > 100 ? '...' : ''}</p>
        <div style="padding: 0 1rem 1rem;">
          <button class="view-details-btn" data-id="${p.id}" style="background: none; border: none; color: #C28254; font-weight: 600; cursor: pointer;">
            View Details <i class="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>`;
  });
  grid.innerHTML = html;
  
  // Add click handlers
  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      const project = filteredProjects.find(p => p.id == id);
      if (project && typeof openProjectModal === 'function') {
        openProjectModal(project);
      }
    });
  });
  
  if(window.AOS) AOS.refresh();
}

function getCategoryDisplayName(category) {
  const names = {
    'living': 'Living Room',
    'kitchen': 'Kitchen',
    'bedroom': 'Bedroom',
    'office': 'Office Space',
    'bathroom': 'Bathroom',
    'all': 'Featured'
  };
  return names[category] || category || 'Featured';
}

function escapeHtml(str) {
  if(!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Close popups when clicking outside
window.onclick = function(e) {
  const popup = document.getElementById("popupForm");
  const adminOverlay = document.getElementById("adminOverlay");
  const modal = document.getElementById("projectModal");
  if(popup && e.target === popup) {
    popup.style.display = "none";
  }
  if(adminOverlay && e.target === adminOverlay) {
    adminOverlay.style.display = "none";
  }
  if(modal && e.target === modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Project Modal Function
function openProjectModal(project) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  
  document.getElementById('modalImg1').src = project.img1 || 'https://placehold.co/800x500';
  document.getElementById('modalImg2').src = project.img2 || 'https://placehold.co/800x500';
  document.getElementById('modalTitle').innerText = project.title;
  document.getElementById('modalCategory').innerText = getCategoryDisplayName(project.category);
  document.getElementById('modalDescription').innerText = project.description;
  
  const instaLink = document.getElementById('modalInstaLink');
  if (project.insta) {
    instaLink.href = project.insta;
    instaLink.style.display = 'inline-flex';
  } else {
    instaLink.style.display = 'none';
  }
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('projectModal');
  if (modal && modal.classList.contains('active') && e.key === 'Escape') {
    closeProjectModal();
  }
});