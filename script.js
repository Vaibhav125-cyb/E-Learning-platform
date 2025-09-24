
        // Application State
        const appState = {
            currentUser: null,
            isLoggedIn: false,
            currentPage: 'home',
            courses: [
                {
                    id: 'web',
                    title: 'Web Development Bootcamp',
                    description: 'Learn HTML, CSS, JavaScript, React, Node.js, and more!',
                    image: 'https://miro.medium.com/1*DbUarpd2cmH9fLFXEQ5oeg.jpeg',
                    duration: '60 hours',
                    level: 'Beginner',
                    instructor: 'Sarah Johnson',
                    rating: 4.8,
                    students: 12500,
                    price: 89.99,
                    category: 'web',
                    featured: true,
                    modules: [
                        {
                            title: 'HTML Fundamentals',
                            lessons: [
                                { title: 'Introduction to HTML', videoId: 'PlxWf493en4', duration: '15:30', completed: true },
                                { title: 'HTML Structure and Semantics', videoId: 'PlxWf493en4', duration: '22:10', completed: true },
                                { title: 'Forms and Input Elements', videoId: 'PlxWf493en4', duration: '18:45', completed: false }
                            ]
                        },
                        {
                            title: 'CSS Styling',
                            lessons: [
                                { title: 'CSS Basics and Selectors', videoId: '1PnVor36_40', duration: '25:20', completed: true },
                                { title: 'Layouts with Flexbox and Grid', videoId: '1PnVor36_40', duration: '32:15', completed: false },
                                { title: 'Responsive Design', videoId: '1PnVor36_40', duration: '28:40', completed: false }
                            ]
                        },
                        {
                            title: 'JavaScript Programming',
                            lessons: [
                                { title: 'JavaScript Basics', videoId: 'W6NZfCO5SIk', duration: '35:10', completed: false },
                                { title: 'DOM Manipulation', videoId: 'W6NZfCO5SIk', duration: '40:25', completed: false },
                                { title: 'Async JavaScript', videoId: 'W6NZfCO5SIk', duration: '30:15', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'data',
                    title: 'Data Science Fundamentals',
                    description: 'Master Python, statistics, machine learning, and data visualization.',
                    image: 'https://thumbs.dreamstime.com/b/data-science-deep-learning-artificial-intelligence-analysis-internet-modern-technology-concept-data-science-deep-388960786.jpg',
                    duration: '45 hours',
                    level: 'Intermediate',
                    instructor: 'Michael Chen',
                    rating: 4.6,
                    students: 8900,
                    price: 99.99,
                    category: 'data',
                    featured: true,
                    modules: [
                        {
                            title: 'Python for Data Science',
                            lessons: [
                                { title: 'Python Basics', videoId: 'rfscVS0vtbw', duration: '20:15', completed: false },
                                { title: 'NumPy and Pandas', videoId: 'rfscVS0vtbw', duration: '35:20', completed: false },
                                { title: 'Data Cleaning Techniques', videoId: 'rfscVS0vtbw', duration: '28:30', completed: false }
                            ]
                        },
                        {
                            title: 'Statistics and Probability',
                            lessons: [
                                { title: 'Descriptive Statistics', videoId: 'tcusESGLP7U', duration: '25:40', completed: false },
                                { title: 'Probability Distributions', videoId: 'tcusESGLP7U', duration: '30:15', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'design',
                    title: 'UI/UX Design Mastery',
                    description: 'Learn design principles, wireframing, prototyping, and user research.',
                    image: 'https://aspira.design/images/programs/master-ui-ux-design-program.webp',
                    duration: '50 hours',
                    level: 'All Levels',
                    instructor: 'Emily Rodriguez',
                    rating: 4.7,
                    students: 7400,
                    price: 79.99,
                    category: 'design',
                    featured: true,
                    modules: [
                        {
                            title: 'Design Principles',
                            lessons: [
                                { title: 'Color Theory', videoId: 'x6Q9Dbfm1aA', duration: '22:10', completed: false },
                                { title: 'Typography Basics', videoId: 'x6Q9Dbfm1aA', duration: '18:30', completed: false },
                                { title: 'Layout and Composition', videoId: 'x6Q9Dbfm1aA', duration: '25:45', completed: false }
                            ]
                        },
                        {
                            title: 'Wireframing and Prototyping',
                            lessons: [
                                { title: 'Low-Fidelity Wireframes', videoId: 'c9Wg6Cb_YlU', duration: '30:20', completed: false },
                                { title: 'Interactive Prototypes', videoId: 'c9Wg6Cb_YlU', duration: '35:15', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'react',
                    title: 'React.js Complete Guide',
                    description: 'Build modern web applications with React, Hooks, Redux, and more.',
                    image: 'https://media.licdn.com/dms/image/v2/D4D12AQGcS4T4HlNYCw/article-cover_image-shrink_720_1280/B4DZamHryCG4AM-/0/1746543755098?e=2147483647&v=beta&t=wMLYHAFb4XtA7svam47N6cAX2y0UuAob8brGx2F4Kxc',
                    duration: '40 hours',
                    level: 'Intermediate',
                    instructor: 'David Wilson',
                    rating: 4.7,
                    students: 15200,
                    price: 94.99,
                    category: 'web',
                    featured: false,
                    modules: [
                        {
                            title: 'React Basics',
                            lessons: [
                                { title: 'Introduction to React', videoId: 'w7ejDZ8SWv8', duration: '18:20', completed: false },
                                { title: 'JSX and Components', videoId: 'w7ejDZ8SWv8', duration: '25:10', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'python',
                    title: 'Python Programming Mastery',
                    description: 'From basics to advanced Python programming concepts and applications.',
                    image: 'https://images.ctfassets.net/3pv3o0yr6pgj/mdRH1g3VSgansurxZCQtC/a09e87d268d088323754a821ab7e2b85/IMG-20240916-WA0373.jpg',
                    duration: '55 hours',
                    level: 'Beginner',
                    instructor: 'Lisa Zhang',
                    rating: 4.5,
                    students: 21300,
                    price: 79.99,
                    category: 'language',
                    featured: false,
                    modules: [
                        {
                            title: 'Python Fundamentals',
                            lessons: [
                                { title: 'Python Syntax and Variables', videoId: 'rfscVS0vtbw', duration: '22:15', completed: false },
                                { title: 'Control Structures', videoId: 'rfscVS0vtbw', duration: '28:30', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'ios',
                    title: 'iOS Development with Swift',
                    description: 'Create powerful iOS applications using Swift and SwiftUI.',
                    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjAClD0hZFDnfih8s22mE8JfTSYL-Z9PXM3w&s',
                    duration: '65 hours',
                    level: 'Intermediate',
                    instructor: 'Alex Thompson',
                    rating: 4.6,
                    students: 8700,
                    price: 109.99,
                    category: 'mobile',
                    featured: false,
                    modules: [
                        {
                            title: 'Swift Basics',
                            lessons: [
                                { title: 'Introduction to Swift', videoId: 'comqIEO4LY', duration: '20:10', completed: false },
                                { title: 'Swift Syntax and Types', videoId: 'comqIEO4LY', duration: '25:45', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'android',
                    title: 'Android Development with Kotlin',
                    description: 'Build modern Android apps using Kotlin and Jetpack Compose.',
                    image: 'https://www.freecodecamp.org/news/content/images/size/w2000/2019/10/androiddevelopment.png',
                    duration: '70 hours',
                    level: 'Intermediate',
                    instructor: 'Maria Garcia',
                    rating: 4.4,
                    students: 9600,
                    price: 99.99,
                    category: 'mobile',
                    featured: false,
                    modules: [
                        {
                            title: 'Kotlin Fundamentals',
                            lessons: [
                                { title: 'Kotlin Basics', videoId: 'F9UC9DY-vIU', duration: '22:30', completed: false },
                                { title: 'Object-Oriented Kotlin', videoId: 'F9UC9DY-vIU', duration: '28:15', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'aws',
                    title: 'AWS Cloud Practitioner Essentials',
                    description: 'Master Amazon Web Services and cloud computing fundamentals.',
                    image: 'https://td-portal-cdn.tutorialsdojo.com/wp-content/uploads/2021/06/AWS-Certified-Cloud-Practitioner-Essentials-CLF-C01-Exam-Course-Training-2022.png',
                    duration: '35 hours',
                    level: 'Beginner',
                    instructor: 'Robert Kim',
                    rating: 4.7,
                    students: 12400,
                    price: 89.99,
                    category: 'cloud',
                    featured: false,
                    modules: [
                        {
                            title: 'AWS Fundamentals',
                            lessons: [
                                { title: 'Introduction to Cloud Computing', videoId: 'ulprqHHWlng', duration: '18:40', completed: false },
                                { title: 'AWS Core Services', videoId: 'ulprqHHWlng', duration: '25:20', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'ml',
                    title: 'Machine Learning Fundamentals',
                    description: 'Learn the core concepts of machine learning and AI algorithms.',
                    image: 'https://thetechthinker.com/wp-content/uploads/2025/07/Fundamentals-of-Machine-Learning.webp',
                    duration: '75 hours',
                    level: 'Intermediate',
                    instructor: 'Dr. James Wilson',
                    rating: 4.8,
                    students: 6800,
                    price: 119.99,
                    category: 'ai',
                    featured: false,
                    modules: [
                        {
                            title: 'ML Basics',
                            lessons: [
                                { title: 'Introduction to Machine Learning', videoId: 'ukzFI9rgwfU', duration: '25:15', completed: false },
                                { title: 'Supervised Learning', videoId: 'ukzFI9rgwfU', duration: '32:40', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'business',
                    title: 'Digital Marketing Strategy',
                    description: 'Develop effective digital marketing campaigns and grow your business.',
                    image: 'https://i.pinimg.com/736x/27/28/1e/27281ec4fba29fbbf8790ea2213fcbd9.jpg',
                    duration: '30 hours',
                    level: 'Beginner',
                    instructor: 'Jennifer Lee',
                    rating: 4.5,
                    students: 15300,
                    price: 69.99,
                    category: 'business',
                    featured: false,
                    modules: [
                        {
                            title: 'Marketing Fundamentals',
                            lessons: [
                                { title: 'Digital Marketing Overview', videoId: '6Mgyehs1k0', duration: '20:30', completed: false },
                                { title: 'Content Strategy', videoId: '6Mgyehs1k0', duration: '25:15', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'devops',
                    title: 'DevOps Engineering',
                    description: 'Master CI/CD, Docker, Kubernetes, and infrastructure as code.',
                    image: 'https://media.geeksforgeeks.org/img-practice/prod/courses/483/Web/Other/Course_Devops_png_1720845900.png',
                    duration: '80 hours',
                    level: 'Advanced',
                    instructor: 'Samuel Rodriguez',
                    rating: 4.6,
                    students: 5200,
                    price: 129.99,
                    category: 'cloud',
                    featured: false,
                    modules: [
                        {
                            title: 'Containerization',
                            lessons: [
                                { title: 'Docker Fundamentals', videoId: 'pg19Z8LL06w', duration: '28:20', completed: false },
                                { title: 'Kubernetes Basics', videoId: 'pg19Z8LL06w', duration: '35:10', completed: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'blockchain',
                    title: 'Blockchain Development',
                    description: 'Learn blockchain technology, smart contracts, and DApp development.',
                    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMVNAvKUTPDubLOWG9AZxDRaXmtTguJL542g&s',
                    duration: '60 hours',
                    level: 'Intermediate',
                    instructor: 'Thomas Reed',
                    rating: 4.7,
                    students: 4300,
                    price: 109.99,
                    category: 'web',
                    featured: false,
                    modules: [
                        {
                            title: 'Blockchain Basics',
                            lessons: [
                                { title: 'Introduction to Blockchain', videoId: 'SSo_EIwHSd4', duration: '22:45', completed: false },
                                { title: 'Smart Contracts', videoId: 'SSo_EIwHSd4', duration: '30:20', completed: false }
                            ]
                        }
                    ]
                }
            ],
            userProgress: {
                'web': {
                    completedLessons: ['web-0-0', 'web-0-1', 'web-1-0'],
                    progress: 33
                },
                'data': {
                    completedLessons: [],
                    progress: 0
                },
                'design': {
                    completedLessons: [],
                    progress: 0
                }
            },
            categories: [
                { id: 'web', name: 'Web Development', count: 3 },
                { id: 'data', name: 'Data Science', count: 1 },
                { id: 'design', name: 'Design', count: 1 },
                { id: 'mobile', name: 'Mobile Development', count: 2 },
                { id: 'language', name: 'Programming Languages', count: 1 },
                { id: 'cloud', name: 'Cloud & DevOps', count: 2 },
                { id: 'ai', name: 'AI & Machine Learning', count: 1 },
                { id: 'business', name: 'Business', count: 1 }
            ]
        };

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelectorAll('nav a');
        const guestActions = document.getElementById('guest-actions');
        const userActions = document.getElementById('user-actions');

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Check if user is logged in (from localStorage)
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                appState.currentUser = JSON.parse(savedUser);
                appState.isLoggedIn = true;
                updateUI();
            }

            // Set up event listeners
            document.getElementById('login-form').addEventListener('submit', handleLogin);
            document.getElementById('signup-form').addEventListener('submit', handleSignup);

            // Set up filter event listeners
            document.getElementById('category').addEventListener('change', filterCourses);
            document.getElementById('level').addEventListener('change', filterCourses);

            // Show the home page by default
            showPage('home');
        });

        // Page Navigation
        function showPage(pageId) {
            // Hide all pages
            pages.forEach(page => {
                page.classList.add('hidden');
            });

            // Show the requested page
            document.getElementById(`${pageId}-page`).classList.remove('hidden');

            // Update active nav link
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}')`) {
                    link.classList.add('active');
                }
            });

            // Update app state
            appState.currentPage = pageId;

            // Load page-specific content
            loadPageContent(pageId);
        }

        // Load content for specific pages
        function loadPageContent(pageId) {
            switch(pageId) {
                case 'home':
                    loadHomePage();
                    break;
                case 'courses':
                    loadCoursesPage();
                    break;
                case 'course-web':
                case 'course-data':
                case 'course-design':
                case 'course-react':
                case 'course-python':
                case 'course-ios':
                case 'course-android':
                case 'course-aws':
                case 'course-ml':
                case 'course-business':
                case 'course-devops':
                case 'course-blockchain':
                    const courseId = pageId.split('-')[1];
                    loadCoursePage(courseId);
                    break;
                case 'dashboard':
                    if (!appState.isLoggedIn) {
                        showPage('login');
                        return;
                    }
                    loadDashboardPage();
                    break;
                case 'profile':
                    if (!appState.isLoggedIn) {
                        showPage('login');
                        return;
                    }
                    loadProfilePage();
                    break;
            }
        }

        // Load Home Page
        function loadHomePage() {
            const featuredCoursesGrid = document.getElementById('featured-courses');
            featuredCoursesGrid.innerHTML = '';

            const featuredCourses = appState.courses.filter(course => course.featured);
            
            featuredCourses.forEach(course => {
                const courseCard = createCourseCard(course);
                featuredCoursesGrid.appendChild(courseCard);
            });
        }

        // Load Courses Catalog Page
        function loadCoursesPage() {
            // Load category tags
            const categoryTags = document.getElementById('category-tags');
            categoryTags.innerHTML = '<div class="category-tag active" data-category="all">All Courses</div>';
            
            appState.categories.forEach(category => {
                const tag = document.createElement('div');
                tag.className = 'category-tag';
                tag.setAttribute('data-category', category.id);
                tag.textContent = `${category.name} (${category.count})`;
                tag.addEventListener('click', function() {
                    // Update active tag
                    document.querySelectorAll('.category-tag').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter courses
                    filterCourses();
                });
                categoryTags.appendChild(tag);
            });

            // Load all courses
            filterCourses();
        }

        // Filter courses based on selected criteria
        function filterCourses() {
            const category = document.querySelector('.category-tag.active').getAttribute('data-category');
            const level = document.getElementById('level').value;
            
            const coursesGrid = document.getElementById('all-courses');
            coursesGrid.innerHTML = '';

            const filteredCourses = appState.courses.filter(course => {
                const categoryMatch = category === 'all' || course.category === category;
                const levelMatch = level === 'all' || course.level.toLowerCase() === level;
                return categoryMatch && levelMatch;
            });

            if (filteredCourses.length === 0) {
                coursesGrid.innerHTML = '<p class="text-center">No courses found matching your criteria.</p>';
                return;
            }

            filteredCourses.forEach(course => {
                const courseCard = createCourseCard(course);
                coursesGrid.appendChild(courseCard);
            });
        }

        // Create a course card element
        function createCourseCard(course) {
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-image" style="background-image: url('${course.image}')"></div>
                <div class="course-content">
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-info">
                        <span><i class="far fa-clock"></i> ${course.duration}</span>
                        <span><i class="fas fa-user-graduate"></i> ${course.level}</span>
                    </div>
                    <p>${course.description}</p>
                    <div class="course-info">
                        <span><i class="fas fa-star"></i> ${course.rating}</span>
                        <span><i class="fas fa-users"></i> ${course.students.toLocaleString()}</span>
                    </div>
                    <a href="#" class="btn" onclick="showPage('course-${course.id}')">View Course</a>
                </div>
            `;
            return courseCard;
        }

        // Load Individual Course Page
        function loadCoursePage(courseId) {
            const course = appState.courses.find(c => c.id === courseId);
            if (!course) return;

            const coursePage = document.getElementById(`course-${courseId}-page`);
            coursePage.innerHTML = `
                <div class="course-header">
                    <h1>${course.title}</h1>
                    <p>${course.description}</p>
                    <div class="course-info">
                        <span><i class="far fa-clock"></i> ${course.duration}</span>
                        <span><i class="fas fa-user-graduate"></i> ${course.level}</span>
                        <span><i class="fas fa-user-tie"></i> Instructor: ${course.instructor}</span>
                    </div>
                    <div class="course-info">
                        <span><i class="fas fa-star"></i> Rating: ${course.rating}/5</span>
                        <span><i class="fas fa-users"></i> ${course.students.toLocaleString()} students</span>
                    </div>
                    <div class="mt-20">
                        <a href="#" class="btn btn-secondary">Enroll Now - Rs.${course.price}</a>
                        ${appState.isLoggedIn ? `<a href="#" class="btn" onclick="showPage('dashboard')">Continue Learning</a>` : ''}
                    </div>
                </div>
                
                <div class="modules-container">
                    <h2>Course Content</h2>
                    ${course.modules.map((module, moduleIndex) => `
                        <div class="module">
                            <div class="module-header" onclick="toggleModule(this)">
                                <h3>${module.title}</h3>
                                <span>${module.lessons.length} lessons • ${calculateModuleDuration(module.lessons)}</span>
                            </div>
                            <div class="module-content">
                                ${module.lessons.map((lesson, lessonIndex) => {
                                    const lessonId = `${courseId}-${moduleIndex}-${lessonIndex}`;
                                    const isCompleted = appState.userProgress[courseId]?.completedLessons.includes(lessonId) || false;
                                    return `
                                        <div class="lesson ${isCompleted ? 'completed' : ''}">
                                            <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-play-circle'}"></i>
                                            <a href="#" onclick="playVideo('${lesson.videoId}', '${lesson.title}', '${lessonId}', '${courseId}')">${lesson.title}</a>
                                            <span style="margin-left: auto;">${lesson.duration}</span>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div id="video-container" class="video-container hidden">
                    <div class="video-player">
                        <iframe id="video-frame" src="" frameborder="0" allowfullscreen></iframe>
                    </div>
                    <div class="video-info">
                        <h3 id="video-title"></h3>
                        <button class="btn" onclick="markAsCompleted()">Mark as Completed</button>
                        <button class="btn btn-outline" onclick="closeVideo()">Close Video</button>
                    </div>
                </div>
            `;
        }

        // Load Dashboard Page
        function loadDashboardPage() {
            const dashboardPage = document.getElementById('dashboard-page');
            dashboardPage.innerHTML = `
                <h2 class="section-title">My Dashboard</h2>
                
                <div class="welcome-banner">
                    <h2>Welcome back, ${appState.currentUser?.name || 'Student'}!</h2>
                    <p>Continue your learning journey.</p>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <i class="fas fa-book-open"></i>
                        <h3>${Object.keys(appState.userProgress).length}</h3>
                        <p>Courses Enrolled</p>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-check-circle"></i>
                        <h3>${calculateTotalCompletedLessons()}</h3>
                        <p>Lessons Completed</p>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-clock"></i>
                        <h3>${calculateTotalLearningTime()}</h3>
                        <p>Hours Spent</p>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-trophy"></i>
                        <h3>${calculateOverallProgress()}%</h3>
                        <p>Overall Progress</p>
                    </div>
                </div>
                
                <div class="dashboard-container">
                    <div class="sidebar">
                        <ul class="sidebar-menu">
                            <li><a href="#" class="active">Dashboard</a></li>
                            <li><a href="#" onclick="showPage('courses')">My Courses</a></li>
                            <li><a href="#" onclick="showPage('profile')">Progress</a></li>
                            <li><a href="#" onclick="showPage('profile')">Profile</a></li>
                            <li><a href="#">Settings</a></li>
                        </ul>
                    </div>
                    
                    <div class="dashboard-content">
                        <h3>Continue Learning</h3>
                        
                        ${appState.courses.map(course => {
                            const progress = appState.userProgress[course.id]?.progress || 0;
                            if (progress > 0) {
                                return `
                                    <div class="course-card" style="display: flex; margin: 20px 0;">
                                        <div class="course-image" style="width: 40%; background-image: url('${course.image}')"></div>
                                        <div class="course-content" style="width: 60%;">
                                            <h3 class="course-title">${course.title}</h3>
                                            <div class="progress-bar">
                                                <div class="progress" style="width: ${progress}%"></div>
                                            </div>
                                            <p>${progress}% complete</p>
                                            <a href="#" class="btn" onclick="showPage('course-${course.id}')">Continue</a>
                                        </div>
                                    </div>
                                `;
                            }
                            return '';
                        }).join('')}
                        
                        <h3>Recent Activity</h3>
                        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-top: 15px;">
                            <p><i class="fas fa-check-circle" style="color: var(--success);"></i> Completed lesson: JavaScript Basics</p>
                            <p style="font-size: 0.9rem; color: var(--gray);">2 hours ago</p>
                        </div>
                    </div>
                </div>
            `;
        }

        // Load Profile Page
        function loadProfilePage() {
            const profilePage = document.getElementById('profile-page');
            profilePage.innerHTML = `
                <h2 class="section-title">My Profile</h2>
                
                <div class="profile-container">
                    <div class="profile-sidebar">
                        <img src="https://source.unsplash.com/random/200x200/?person" alt="Profile Picture" class="profile-picture">
                        <h3>${appState.currentUser?.name || 'Student'}</h3>
                        <p>Web Development Student</p>
                        <p><i class="fas fa-envelope"></i> ${appState.currentUser?.email || 'user@example.com'}</p>
                        <div class="mt-20">
                            <a href="#" class="btn">Edit Profile</a>
                        </div>
                    </div>
                    
                    <div class="profile-content">
                        <div class="profile-section">
                            <h3>About Me</h3>
                            <p>I'm a passionate learner dedicated to expanding my skills through online courses.</p>
                        </div>
                        
                        <div class="profile-section">
                            <h3>Enrolled Courses</h3>
                            ${appState.courses.map(course => {
                                const progress = appState.userProgress[course.id]?.progress || 0;
                                return `
                                    <div class="course-card" style="display: flex; margin: 15px 0;">
                                        <div class="course-image" style="width: 30%; background-image: url('${course.image}')"></div>
                                        <div class="course-content" style="width: 70%;">
                                            <h3 class="course-title">${course.title}</h3>
                                            <div class="progress-bar">
                                                <div class="progress" style="width: ${progress}%"></div>
                                            </div>
                                            <p>${progress}% complete</p>
                                            <a href="#" class="btn" onclick="showPage('course-${course.id}')">Continue Learning</a>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                        
                        <div class="profile-section">
                            <h3>Account Settings</h3>
                            <a href="#" class="btn">Edit Profile</a>
                            <a href="#" class="btn">Change Password</a>
                            <a href="#" class="btn btn-outline">Privacy Settings</a>
                        </div>
                    </div>
                </div>
            `;
        }

        // Authentication Functions
        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (email && password) {
                // In a real app, this would be an API call
                appState.currentUser = {
                    name: 'John Doe',
                    email: email
                };
                appState.isLoggedIn = true;
                
                // Save to localStorage
                localStorage.setItem('currentUser', JSON.stringify(appState.currentUser));
                
                // Update UI and redirect
                updateUI();
                showPage('dashboard');
            }
        }

        function handleSignup(e) {
            e.preventDefault();
            const fullName = document.getElementById('fullname').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Simple validation
            if (fullName && email && password && password === confirmPassword) {
                // In a real app, this would be an API call
                appState.currentUser = {
                    name: fullName,
                    email: email
                };
                appState.isLoggedIn = true;
                
                // Save to localStorage
                localStorage.setItem('currentUser', JSON.stringify(appState.currentUser));
                
                // Update UI and redirect
                updateUI();
                showPage('dashboard');
            } else if (password !== confirmPassword) {
                alert('Passwords do not match!');
            }
        }

        function logout() {
            appState.currentUser = null;
            appState.isLoggedIn = false;
            localStorage.removeItem('currentUser');
            updateUI();
            showPage('home');
        }

        function updateUI() {
            if (appState.isLoggedIn) {
                guestActions.classList.add('hidden');
                userActions.classList.remove('hidden');
            } else {
                guestActions.classList.remove('hidden');
                userActions.classList.add('hidden');
            }
        }

        // Course Functions
        function toggleModule(element) {
            const content = element.nextElementSibling;
            if (content.style.display === 'block') {
                content.style.display = 'none';
            } else {
                content.style.display = 'block';
            }
        }

        function playVideo(videoId, title, lessonId, courseId) {
            document.getElementById('video-frame').src = `https://www.youtube.com/embed/${videoId}`;
            document.getElementById('video-title').textContent = title;
            document.getElementById('video-container').classList.remove('hidden');
            
            // Store current lesson info for marking as completed
            window.currentLesson = { lessonId, courseId };
            
            // Scroll to video
            document.getElementById('video-container').scrollIntoView({ behavior: 'smooth' });
        }

        function closeVideo() {
            document.getElementById('video-frame').src = '';
            document.getElementById('video-container').classList.add('hidden');
        }

        function markAsCompleted() {
            if (window.currentLesson) {
                const { lessonId, courseId } = window.currentLesson;
                
                // Initialize progress tracking for this course if needed
                if (!appState.userProgress[courseId]) {
                    appState.userProgress[courseId] = {
                        completedLessons: [],
                        progress: 0
                    };
                }
                
                // Update progress
                if (!appState.userProgress[courseId].completedLessons.includes(lessonId)) {
                    appState.userProgress[courseId].completedLessons.push(lessonId);
                    
                    // Recalculate progress percentage
                    const course = appState.courses.find(c => c.id === courseId);
                    const totalLessons = course.modules.reduce((total, module) => total + module.lessons.length, 0);
                    const completedLessons = appState.userProgress[courseId].completedLessons.length;
                    appState.userProgress[courseId].progress = Math.round((completedLessons / totalLessons) * 100);
                    
                    // Update UI
                    const lessonElement = document.querySelector(`.lesson a[onclick*="${lessonId}"]`).closest('.lesson');
                    lessonElement.classList.add('completed');
                    lessonElement.querySelector('i').className = 'fas fa-check-circle';
                    
                    // Show success message
                    alert('Lesson marked as completed!');
                }
            }
        }

        // Utility Functions
        function calculateModuleDuration(lessons) {
            const totalMinutes = lessons.reduce((total, lesson) => {
                const [min, sec] = lesson.duration.split(':').map(Number);
                return total + min + sec/60;
            }, 0);
            
            const hours = Math.floor(totalMinutes / 60);
            const minutes = Math.round(totalMinutes % 60);
            
            return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
        }

        function calculateTotalCompletedLessons() {
            return Object.values(appState.userProgress).reduce((total, course) => {
                return total + course.completedLessons.length;
            }, 0);
        }

        function calculateTotalLearningTime() {
            // Simplified calculation - in a real app, this would track actual time spent
            return Math.round(calculateTotalCompletedLessons() * 0.5);
        }

        function calculateOverallProgress() {
            const courses = Object.values(appState.userProgress);
            if (courses.length === 0) return 0;
            
            const totalProgress = courses.reduce((sum, course) => sum + course.progress, 0);
            return Math.round(totalProgress / courses.length);
        }
    