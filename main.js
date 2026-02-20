const jobs = [
    {
        id: 1,
        company: 'TechFlow',
        title: 'Senior Frontend Engineer',
        tags: ['Remote', 'Full-time', 'React'],
        salary: '$120k - $160k',
        location: 'San Francisco, CA',
        description: 'We are looking for a talented Senior Frontend Engineer to lead the development of our core web platform. You will work closely with our design and product teams to build highly interactive and performant user interfaces. As a senior member, you will also mentor junior developers and help shape our frontend architecture.',
        requirements: ['5+ years of experience with React and modern web development', 'Strong proficiency in TypeScript and modern JavaScript features', 'Experience with state management libraries like Redux or Zustand', 'Deep understanding of web performance optimization techniques']
    },
    {
        id: 2,
        company: 'Nexus Dynamics',
        title: 'Product Designer',
        tags: ['Hybrid', 'Full-time', 'Figma'],
        salary: '$100k - $140k',
        location: 'New York, NY',
        description: 'Nexus Dynamics is seeking a visionary Product Designer to craft intuitive and visually stunning user experiences for our flagship suite of tools. You will be responsible for the entire design lifecycle, from user research and wireframing to high-fidelity prototyping and collaborating with engineering during implementation.',
        requirements: ['3+ years of product design experience', 'Expert proficiency in Figma and prototyping tools', 'A strong portfolio showcasing end-to-end design processes', 'Excellent communication skills and ability to articulate design decisions']
    },
    {
        id: 3,
        company: 'Quantify',
        title: 'Data Scientist',
        tags: ['Remote', 'Full-time', 'Python'],
        salary: '$130k - $170k',
        location: 'Austin, TX',
        description: 'Join Quantify to help us extract actionable insights from massive datasets. As a Data Scientist here, you will design predictive models, run complex statistical analyses, and build automated data pipelines that directly influence our strategic business directions.',
        requirements: ['MS or PhD in a quantitative field (CS, Math, Statistics)', 'Expertise in Python, pandas, scikit-learn, and SQL', 'Experience with deploying models into production environments', 'Strong analytical mindset and problem-solving abilities']
    },
    {
        id: 4,
        company: 'Aura Systems',
        title: 'Backend Developer',
        tags: ['On-site', 'Full-time', 'Node.js'],
        salary: '$110k - $150k',
        location: 'Seattle, WA',
        description: 'Aura Systems is looking for a robust Backend Developer to design, build, and maintain our scalable microservices architecture. You will be dealing with high-throughput systems, ensuring data integrity, and optimizing our APIs for sub-millisecond latency.',
        requirements: ['4+ years of backend development experience with Node.js', 'Experience with relational databases (PostgreSQL/MySQL) and NoSQL (MongoDB)', 'Understanding of microservices, Docker, and Kubernetes', 'Experience designing RESTful APIs and GraphQL endpoints']
    },
    {
        id: 5,
        company: 'Elevate',
        title: 'Marketing Manager',
        tags: ['Hybrid', 'Full-time', 'Growth'],
        salary: '$90k - $120k',
        location: 'Chicago, IL',
        description: 'We need a dynamic Marketing Manager to spearhead our growth initiatives. You will develop comprehensive go-to-market strategies, manage multi-channel campaigns, and analyze performance metrics to continuously optimize our user acquisition funnel.',
        requirements: ['3+ years in growth marketing or digital marketing roles', 'Proven track record of managing successful digital campaigns', 'Proficiency with analytics tools (Google Analytics, Mixpanel)', 'Strong copywriting and content strategy skills']
    },
    {
        id: 6,
        company: 'Vanguard AI',
        title: 'Machine Learning Engineer',
        tags: ['Remote', 'Full-time', 'AI/ML'],
        salary: '$150k - $200k',
        location: 'Boston, MA',
        description: 'Vanguard AI is pushing the boundaries of artificial intelligence. We are seeking an exceptional Machine Learning Engineer to train and fine-tune large language models, optimize inference pipelines, and integrate state-of-the-art AI capabilities into our revolutionary products.',
        requirements: ['Experience with PyTorch, TensorFlow, and Hugging Face Transformers', 'Deep understanding of neural network architectures (Transformers, CNNs)', 'Experience with CUDA and optimizing model inference', 'Solid software engineering skills in Python and C++']
    }
];

function createJobCard(job) {
    const card = document.createElement('a');
    card.href = `job-details.html?id=${job.id}`;
    card.className = 'job-card';

    const tagsHtml = job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('');

    card.innerHTML = `
    <div class="job-company">${job.company}</div>
    <div class="job-title">${job.title}</div>
    <div class="job-tags">${tagsHtml}</div>
    <div class="job-footer">
      <div class="job-salary">${job.salary}</div>
      <div class="job-location">${job.location}</div>
    </div>
  `;

    return card;
}

function renderJobs(jobsToRender = jobs) {
    const container = document.getElementById('jobs-container');
    if (!container) return;

    container.innerHTML = '';

    if (jobsToRender.length === 0) {
        container.innerHTML = '<div class="no-results">No jobs found matching your search.</div>';
        return;
    }

    jobsToRender.forEach(job => {
        container.appendChild(createJobCard(job));
    });
}

function handleSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();

    const filteredJobs = jobs.filter(job => {
        const searchString = `${job.title} ${job.company} ${job.tags.join(' ')} ${job.location}`.toLowerCase();
        return searchString.includes(query);
    });

    renderJobs(filteredJobs);

    document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    renderJobs();
    renderJobDetails();
    setupAuthModals();

    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    // Add simple animation for header on scroll
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(13, 15, 26, 0.9)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
            header.style.backdropFilter = 'blur(16px)';
        } else {
            header.style.background = 'rgba(13, 15, 26, 0.7)';
            header.style.boxShadow = 'none';
            header.style.backdropFilter = 'blur(12px)';
        }
    });
});

// Job Details rendering
function renderJobDetails() {
    const container = document.getElementById('job-details-content');
    if (!container) return; // Not on the job details page

    const urlParams = new URLSearchParams(window.location.search);
    const jobId = parseInt(urlParams.get('id'));

    if (!jobId) {
        container.innerHTML = '<div class="no-results">Job not found. <a href="index.html" style="color: var(--accent-color); text-decoration: underline;">Return to jobs list</a>.</div>';
        return;
    }

    const job = jobs.find(j => j.id === jobId);

    if (!job) {
        container.innerHTML = '<div class="no-results">Job not found. <a href="index.html" style="color: var(--accent-color); text-decoration: underline;">Return to jobs list</a>.</div>';
        return;
    }

    const tagsHtml = job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('');
    const requirementsHtml = job.requirements.map(req => `<li>${req}</li>`).join('');

    container.innerHTML = `
    <div class="details-header">
      <div class="details-company">${job.company}</div>
      <h1 class="details-title">${job.title}</h1>
      <div class="details-meta">
        <div class="details-meta-item">📍 ${job.location}</div>
        <div class="details-meta-item">💰 ${job.salary}</div>
        <div class="job-tags" style="margin-bottom: 0;">${tagsHtml}</div>
      </div>
    </div>
    
    <div class="details-section">
      <h3>About the Role</h3>
      <p>${job.description}</p>
    </div>
    
    <div class="details-section">
      <h3>Requirements</h3>
      <ul>
        ${requirementsHtml}
      </ul>
    </div>
    
    <div class="apply-section">
      <button class="btn btn-outline" onclick="history.back()">Back to Jobs</button>
      <button class="btn btn-primary" id="apply-btn">Apply Now</button>
    </div>
  `;

    // Try to bind apply button to modal if possible
    const applyBtn = document.getElementById('apply-btn');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => openAuthModal('signup'));
    }
}

// Auth Modals logic
function setupAuthModals() {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;

    const loginBtn = document.getElementById('nav-login-btn');
    const signupBtn = document.getElementById('nav-signup-btn');
    const closeBtn = document.getElementById('close-modal');
    const switchLink = document.getElementById('auth-switch-link');
    const gmailAuthBtn = document.getElementById('gmail-auth-btn');
    const authForm = document.getElementById('email-auth-form');

    let currentMode = 'login'; // 'login' or 'signup'

    // Only bind if buttons exist (they might not on all headers depending on future changes)
    if (loginBtn) loginBtn.addEventListener('click', () => openAuthModal('login'));
    if (signupBtn) signupBtn.addEventListener('click', () => openAuthModal('signup'));

    closeBtn.addEventListener('click', closeAuthModal);

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeAuthModal();
        }
    });

    switchLink.addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal(currentMode === 'login' ? 'signup' : 'login');
    });

    gmailAuthBtn.addEventListener('click', () => {
        alert(`Connecting to Google... Redirecting to Gmail OAuth for ${currentMode}`);
        // Here you would typically integrate Firebase Auth, Supabase, NextAuth or similar.
        closeAuthModal();
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(`Form submitted for ${currentMode}! Processing...`);
        closeAuthModal();
    });
}

function openAuthModal(mode) {
    const modal = document.getElementById('auth-modal');
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const switchP = document.querySelector('.auth-switch');
    const submitBtn = document.getElementById('auth-submit-btn');

    // Update texts based on mode
    if (mode === 'login') {
        title.textContent = 'Welcome Back';
        subtitle.textContent = 'Sign in to your JobTime account to apply.';
        submitBtn.textContent = 'Log In';
        switchP.innerHTML = `Don't have an account? <a href="#" id="auth-switch-link">Sign up</a>`;
    } else {
        title.textContent = 'Join JobTime';
        subtitle.textContent = 'Create an account to start applying to premium IT jobs.';
        submitBtn.textContent = 'Sign Up';
        switchP.innerHTML = `Already have an account? <a href="#" id="auth-switch-link">Log in</a>`;
    }

    // Re-bind the switch link since we replaced the innerHTML
    document.getElementById('auth-switch-link').addEventListener('click', (e) => {
        e.preventDefault();
        openAuthModal(mode === 'login' ? 'signup' : 'login');
    });

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}
