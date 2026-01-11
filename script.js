// ========================================
// TECHILY FLY INSTITUTE - MAIN JAVASCRIPT
// ========================================

// Configuration
// const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbys9RNUh8hsjfDGyLjcPYi0h0eUhA7W6t-VXmiBWaZbAEP8GzZauheU7939RbU6APPD/exec'; // Replace with your deployed Apps Script URL
// At the top of your JS
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxBsHUjrViD61zwBs1S9nJlkdgqyJJHZH0aKw0aoTzoUGDmivU2u4sMLEREmfHYR98i/exec'; // PASTE YOUR URL HERE

// In script.js

// Make sure this ends in /exec, NOT /edit
// const SCRIPT_URL = 'https://script.google.com/macros/s/...../exec'; 

async function apiCall(action, data = {}) {
  // 1. Show loading spinner
  if (document.getElementById('loading')) {
      document.getElementById('loading').style.display = 'block';
  }

  try {
    // 2. The Fetch Request
    // We do NOT add 'Content-Type': 'application/json' header.
    // This prevents the browser from sending an OPTIONS request (which GAS fails on).
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action, data })
    });

    // 3. Handle HTTP Errors (404, 500)
    if (!response.ok) {
      throw new Error(`Server Error: ${response.status} ${response.statusText}`);
    }

    // 4. Parse JSON
    const result = await response.json();

    // 5. Hide loading
    if (document.getElementById('loading')) {
        document.getElementById('loading').style.display = 'none';
    }

    return result;

  } catch (error) {
    console.error('Detailed API Error:', error); // <--- CHECK CONSOLE FOR THIS
    
    if (document.getElementById('loading')) {
        document.getElementById('loading').style.display = 'none';
    }
    
    // Return a clean error object so the app doesn't crash
    return { success: false, error: error.message };
  }
}
// ========================================
// NAVIGATION
// ========================================

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.add('hidden');
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// LOADING ANIMATION
// ========================================

function showLoading() {
    document.getElementById('loading').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

function handleScrollAnimations() {
    const elements = document.querySelectorAll('.section-fade');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight * 0.85) {
            element.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

// ========================================
// API CALLS
// ========================================

// async function apiCall(action, data = {}) {
//     showLoading();
    
//     try {
//         const response = await fetch(SCRIPT_URL, {
//             method: 'POST',
//             mode: 'no-cors', // Required for Google Apps Script
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//                 action: action,
//                 data: data
//             })
//         });
        
//         hideLoading();
//         return { success: true };
        
//     } catch (error) {
//         hideLoading();
//         console.error('API Error:', error);
//         return { success: false, error: error.message };
//     }
// }

async function apiCall(action, data = {}) {
  showLoading();
  try {
    // ⚠️ IMPORTANT: We do NOT use 'headers' here.
    // By omitting headers, the browser sends "text/plain", which bypasses the CORS error.
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action, data }) 
    });

    if (!response.ok) {
      throw new Error(`Server Error: ${response.status}`);
    }

    const result = await response.json();
    hideLoading();
    return result;

  } catch (error) {
    hideLoading();
    console.error('API Call Failed:', error);
    // Don't show an alert for every error, just log it
    return { success: false, error: error.message || 'Connection failed' };
  }
}

// ========================================
// COURSE MANAGEMENT
// ========================================

let coursesData = [];

// async function loadCourses() {
//     showLoading();
    
//     try {
//         // For demo purposes, using sample data. 
//         // In production, this will fetch from Google Sheets
//         coursesData = [
//             {
//                 id: 1,
//                 name: 'BCC',
//                 fullName: 'Basic Computer Course',
//                 description: 'Learn fundamental computer operations, MS Office, internet usage, and basic troubleshooting. Perfect for beginners starting their IT journey.',
//                 duration: '3',
//                 durationUnit: 'Months',
//                 price: 1000,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
//                 lessons: ['Computer Basics', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Internet & Email', 'Windows Operations'],
//                 projects: ['Create Resume', 'Budget Spreadsheet', 'Presentation', 'Internet Research'],
//                 quizzes: 5,
//                 featured: true
//             },
//             {
//                 id: 2,
//                 name: 'DCA',
//                 fullName: 'Diploma in Computer Applications',
//                 description: 'Comprehensive course covering computer fundamentals, programming basics, database management, and web technologies.',
//                 duration: '6',
//                 durationUnit: 'Months',
//                 price: 1500,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400',
//                 lessons: ['Computer Fundamentals', 'C Programming', 'HTML/CSS', 'MS Office Advanced', 'Database Management', 'Internet Applications'],
//                 projects: ['Simple Website', 'Database Project', 'Office Automation', 'Programming Assignments'],
//                 quizzes: 8,
//                 featured: true
//             },
//             {
//                 id: 3,
//                 name: 'ADCA',
//                 fullName: 'Advanced Diploma in Computer Applications',
//                 description: 'Advanced level course covering software development, networking, security, and emerging technologies.',
//                 duration: '12',
//                 durationUnit: 'Months',
//                 price: 2000,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
//                 lessons: ['Advanced Programming', 'Web Development', 'Database Systems', 'Networking Basics', 'Software Engineering', 'Project Management'],
//                 projects: ['Full-stack Website', 'Database System', 'Network Setup', 'Software Project'],
//                 quizzes: 12,
//                 featured: true
//             },
//             {
//                 id: 4,
//                 name: 'Accounting',
//                 fullName: 'Computer Accounting',
//                 description: 'Master accounting principles with Tally, GST, and financial management software.',
//                 duration: '3',
//                 durationUnit: 'Months',
//                 price: 1200,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400',
//                 lessons: ['Accounting Basics', 'Tally Prime', 'GST Taxation', 'Payroll Management', 'Financial Reports', 'Inventory Management'],
//                 projects: ['Company Accounts', 'GST Returns', 'Payroll System', 'Financial Statements'],
//                 quizzes: 6,
//                 featured: false
//             },
//             {
//                 id: 5,
//                 name: 'Networking',
//                 fullName: 'Computer Networking',
//                 description: 'Learn network fundamentals, protocols, security, and administration.',
//                 duration: '6',
//                 durationUnit: 'Months',
//                 price: 2000,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
//                 lessons: ['Network Fundamentals', 'TCP/IP', 'Routing & Switching', 'Network Security', 'Wireless Networks', 'Network Troubleshooting'],
//                 projects: ['Network Design', 'LAN Setup', 'Security Implementation', 'Network Audit'],
//                 quizzes: 10,
//                 featured: false
//             },
//             {
//                 id: 6,
//                 name: 'Graphic Designing',
//                 fullName: 'Professional Graphic Design',
//                 description: 'Master visual design using Photoshop, Illustrator, and CorelDRAW.',
//                 duration: '4',
//                 durationUnit: 'Months',
//                 price: 1800,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400',
//                 lessons: ['Design Principles', 'Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW', 'Color Theory', 'Typography'],
//                 projects: ['Logo Design', 'Brochure', 'Social Media Graphics', 'Brand Identity'],
//                 quizzes: 8,
//                 featured: false
//             },
//             {
//                 id: 7,
//                 name: 'Video Editing',
//                 fullName: 'Professional Video Editing',
//                 description: 'Learn video editing, motion graphics, and post-production techniques.',
//                 duration: '4',
//                 durationUnit: 'Months',
//                 price: 1800,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400',
//                 lessons: ['Video Fundamentals', 'Adobe Premiere Pro', 'DaVinci Resolve', 'Motion Graphics', 'Audio Editing', 'Color Grading'],
//                 projects: ['YouTube Video', 'Short Film', 'Advertisement', 'Documentary'],
//                 quizzes: 6,
//                 featured: false
//             },
//             {
//                 id: 8,
//                 name: 'Digital Marketing',
//                 fullName: 'Digital Marketing Mastery',
//                 description: 'Complete digital marketing course including SEO, SEM, Social Media, and Analytics.',
//                 duration: '6',
//                 durationUnit: 'Months',
//                 price: 2500,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
//                 lessons: ['Marketing Fundamentals', 'SEO', 'Google Ads', 'Social Media Marketing', 'Email Marketing', 'Google Analytics'],
//                 projects: ['SEO Campaign', 'Ad Campaign', 'Social Media Strategy', 'Marketing Plan'],
//                 quizzes: 10,
//                 featured: true
//             },
//             {
//                 id: 9,
//                 name: 'Website Design & Development',
//                 fullName: 'Full Stack Web Development',
//                 description: 'Build modern websites using HTML, CSS, JavaScript, React, and Node.js.',
//                 duration: '8',
//                 durationUnit: 'Months',
//                 price: 3000,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
//                 lessons: ['HTML5 & CSS3', 'JavaScript ES6+', 'React.js', 'Node.js & Express', 'MongoDB', 'Deployment'],
//                 projects: ['Portfolio Website', 'E-commerce Site', 'Web Application', 'API Development'],
//                 quizzes: 15,
//                 featured: true
//             },
//             {
//                 id: 10,
//                 name: 'Mobile App Design & Development',
//                 fullName: 'Mobile App Development',
//                 description: 'Build native and cross-platform mobile applications.',
//                 duration: '8',
//                 durationUnit: 'Months',
//                 price: 3000,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
//                 lessons: ['Mobile UI/UX', 'Flutter/Dart', 'React Native', 'Firebase', 'App Deployment', 'Monetization'],
//                 projects: ['E-commerce App', 'Social App', 'Utility App', 'Game App'],
//                 quizzes: 12,
//                 featured: false
//             },
//             {
//                 id: 11,
//                 name: 'AI & Automation',
//                 fullName: 'Artificial Intelligence & Automation',
//                 description: 'Learn AI fundamentals, machine learning, and automation tools.',
//                 duration: '6',
//                 durationUnit: 'Months',
//                 price: 3500,
//                 priceUnit: 'Per Month',
//                 image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
//                 lessons: ['AI Fundamentals', 'Python for AI', 'Machine Learning Basics', 'Automation Tools', 'ChatGPT & LLMs', 'AI Ethics'],
//                 projects: ['AI Chatbot', 'Automation Workflow', 'ML Model', 'AI-powered Tool'],
//                 quizzes: 10,
//                 featured: true
//             }
//         ];
        
//         hideLoading();
//         renderCourses();
//         populateCourseSelect();
        
//     } catch (error) {
//         hideLoading();
//         console.error('Error loading courses:', error);
//     }
// }

async function loadCourses() {
  showLoading();
  try {
    const result = await apiCall('getCourses');
    if (result.success && Array.isArray(result.data)) {
      coursesData = result.data.map(course => ({
        id: course.id || Date.now() + Math.random(),
        name: course.name || '',
        fullName: course.fullName || course.name,
        description: course.description || '',
        duration: String(course.duration || '3'),
        durationUnit: course.durationUnit || 'Months',
        price: Number(course.price) || 1000,
        priceUnit: course.priceUnit || 'Per Month',
        image: course.image || 'https://via.placeholder.com/400',
        lessons: (course.lessons || '').split(',').filter(x => x.trim()),
        projects: (course.projects || '').split(',').filter(x => x.trim()),
        quizzes: Number(course.quizzes) || 0,
        featured: String(course.featured).toLowerCase() === 'true'
      }));
      hideLoading();
      renderCourses();
      populateCourseSelect();
    } else {
      throw new Error(result.error || 'Invalid course data format');
    }
  } catch (error) {
    hideLoading();
    console.error('Failed to load courses:', error);
    alert('⚠️ Could not load courses from server. Using demo data.');
    // Optional: fallback to demo data here if needed
  }
}

function renderCourses() {
    const previewGrid = document.getElementById('coursePreviewGrid');
    const coursesGrid = document.getElementById('coursesGrid');
    
    if (!previewGrid || !coursesGrid) return;
    
    // Render preview (first 3 featured courses)
    const featuredCourses = coursesData.filter(course => course.featured).slice(0, 3);
    previewGrid.innerHTML = featuredCourses.map(course => createCourseCard(course, true)).join('');
    
    // Render all courses
    coursesGrid.innerHTML = coursesData.map(course => createCourseCard(course)).join('');
}

function createCourseCard(course, isPreview = false) {
    const buttonText = isPreview ? 'View Details' : 'Enroll Now';
    const buttonAction = isPreview ? `openCourseModal(${course.id})` : `scrollToRegister('${course.name}')`;
    
    return `
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
            <div class="relative">
                <img src="${course.image}" alt="${course.fullName}" class="w-full h-48 object-cover">
                <div class="absolute top-4 right-4">
                    <span class="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-cyberPurple">
                        ${course.duration} ${course.durationUnit}
                    </span>
                </div>
            </div>
            <div class="p-6">
                <span class="inline-block px-3 py-1 bg-purple-100 text-cyberPurple rounded-full text-xs font-semibold mb-3">
                    ${course.name}
                </span>
                <h3 class="font-heading font-bold text-xl text-black mb-2">${course.fullName}</h3>
                <p class="font-body text-gray-600 text-sm mb-4 line-clamp-2">${course.description}</p>
                <div class="flex items-center justify-between">
                    <div>
                        <p class="font-heading font-bold text-2xl text-cyberPurple">₹${course.price}</p>
                        <p class="font-body text-xs text-gray-500">${course.priceUnit}</p>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="${buttonAction}" class="px-4 py-2 btn-primary rounded-lg text-white font-heading font-semibold text-sm">
                            ${buttonText}
                        </button>
                        ${!isPreview ? `
                            <button onclick="openCourseModal(${course.id})" class="px-4 py-2 border border-cyberPurple rounded-lg text-cyberPurple font-heading font-semibold text-sm hover:bg-cyberPurple hover:text-white transition">
                                Details
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function populateCourseSelect() {
    const select = document.getElementById('courseSelect');
    if (!select) return;
    
    select.innerHTML = '<option value="">Select a course</option>' + 
        coursesData.map(course => `<option value="${course.name}">${course.fullName}</option>`).join('');
}

function openCourseModal(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    
    const modal = document.getElementById('courseModal');
    const title = document.getElementById('modalTitle');
    const content = document.getElementById('modalContent');
    
    title.textContent = course.fullName;
    content.innerHTML = `
        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <img src="${course.image}" alt="${course.fullName}" class="w-full h-64 object-cover rounded-xl mb-4">
                <div class="flex gap-4 mb-4">
                    <div class="flex-1 bg-purple-50 rounded-xl p-4 text-center">
                        <i class="fas fa-clock text-cyberPurple text-2xl mb-2"></i>
                        <p class="font-heading font-bold text-black">${course.duration} ${course.durationUnit}</p>
                        <p class="font-body text-xs text-gray-500">Duration</p>
                    </div>
                    <div class="flex-1 bg-blue-50 rounded-xl p-4 text-center">
                        <i class="fas fa-rupee-sign text-cyberPurple text-2xl mb-2"></i>
                        <p class="font-heading font-bold text-black">₹${course.price}</p>
                        <p class="font-body text-xs text-gray-500">${course.priceUnit}</p>
                    </div>
                </div>
            </div>
            <div>
                <h3 class="font-heading font-bold text-lg text-black mb-3">About Course</h3>
                <p class="font-body text-gray-600 mb-4">${course.description}</p>
                
                <h3 class="font-heading font-bold text-lg text-black mb-3">What You'll Learn</h3>
                <ul class="space-y-2 mb-4">
                    ${course.lessons.map(lesson => `
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-cyberPurple mt-1 mr-2"></i>
                            <span class="font-body text-gray-600">${lesson}</span>
                        </li>
                    `).join('')}
                </ul>
                
                <h3 class="font-heading font-bold text-lg text-black mb-3">Projects</h3>
                <ul class="space-y-2 mb-4">
                    ${course.projects.map(project => `
                        <li class="flex items-start">
                            <i class="fas fa-project-diagram text-cyberPurple mt-1 mr-2"></i>
                            <span class="font-body text-gray-600">${project}</span>
                        </li>
                    `).join('')}
                </ul>
                
                <div class="flex items-center gap-4 mb-4">
                    <div class="flex items-center">
                        <i class="fas fa-book text-cyberPurple mr-2"></i>
                        <span class="font-body text-gray-600">${course.lessons.length} Lessons</span>
                    </div>
                    <div class="flex items-center">
                        <i class="fas fa-question-circle text-cyberPurple mr-2"></i>
                        <span class="font-body text-gray-600">${course.quizzes} Quizzes</span>
                    </div>
                </div>
                
                <button onclick="scrollToRegister('${course.name}'); closeCourseModal();" class="w-full btn-primary py-3 rounded-xl text-white font-heading font-bold">
                    <i class="fas fa-user-plus mr-2"></i> Enroll Now
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeCourseModal() {
    document.getElementById('courseModal').style.display = 'none';
}

function scrollToRegister(courseName) {
    const registerSection = document.getElementById('register');
    const courseSelect = document.getElementById('courseSelect');
    
    if (courseSelect && courseName) {
        courseSelect.value = courseName;
    }
    
    if (registerSection) {
        registerSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========================================
// REGISTRATION
// ========================================

// document.getElementById('registrationForm').addEventListener('submit', async function(e) {
//     e.preventDefault();
    
//     showLoading();
    
//     const formData = new FormData(this);
//     const data = Object.fromEntries(formData.entries());
    
//     // Generate Student ID
//     const studentId = generateStudentId(data.course);
    
//     // In production, this would call the API
//     // For demo, we'll simulate successful registration
//     try {
//         // Simulate API call delay
//         await new Promise(resolve => setTimeout(resolve, 2000));
        
//         // Find course price
//         const course = coursesData.find(c => c.name === data.course);
//         const price = course ? `₹${course.price} / ${course.priceUnit}` : '₹1000 / Month';
        
//         // Show thank you section
//         document.getElementById('thankYouName').textContent = data.studentName;
//         document.getElementById('thankYouCourse').textContent = data.course;
//         document.getElementById('thankYouStudentId').textContent = studentId;
//         document.getElementById('thankYouPrice').textContent = price;
        
//         // Hide register section and show thank you
//         document.getElementById('register').classList.add('hidden');
//         document.getElementById('thank-you').classList.remove('hidden');
        
//         // Scroll to thank you section
//         document.getElementById('thank-you').scrollIntoView({ behavior: 'smooth' });
        
//         // Reset form
//         this.reset();
        
//         hideLoading();
        
//     } catch (error) {
//         hideLoading();
//         alert('Registration failed. Please try again.');
//         console.error('Registration error:', error);
//     }
// });
// document.getElementById('registrationForm').addEventListener('submit', async function(e) {
//   e.preventDefault();

//   const form = this;
//   const data = {};
  
//   // 1. Collect text fields
//   // Make sure these 'name' attributes exist in your HTML inputs
//   ['studentName', 'fatherName', 'motherName', 'mobile', 'email', 'dob', 'qualification', 'course', 'address']
//     .forEach(name => {
//       const input = form.elements[name];
//       data[name] = input ? input.value : '';
//     });

//   // 2. Validate Files & Check Sizes
//   const files = {
//     aadhaar: form.aadhaar.files[0],
//     marksheet: form.marksheet.files[0],
//     photo: form.photo.files[0]
//   };

//   // Check if files exist
//   if (!files.aadhaar || !files.marksheet || !files.photo) {
//     alert('⚠️ Please upload all required documents (Aadhaar, Marksheet, Photo).');
//     return;
//   }

//   // 🔴 CRITICAL FIX: File Size Validation (Max 2MB per file)
//   const MAX_SIZE = 2 * 1024 * 1024; // 2MB in bytes
//   for (const [key, file] of Object.entries(files)) {
//     if (file.size > MAX_SIZE) {
//       alert(`⚠️ File too large: ${file.name}\nMaximum allowed size is 2MB per file.`);
//       return; // Stop the process
//     }
//   }

//   // Helper: convert file to base64
//   const toBase64 = file => new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result.split(',')[1]); // remove data: prefix
//     reader.onerror = error => reject(error);
//   });

//   showLoading();

//   try {
//     // 3. Encode files to Base64
//     const [aadhaarB64, marksheetB64, photoB64] = await Promise.all([
//       toBase64(files.aadhaar),
//       toBase64(files.marksheet),
//       toBase64(files.photo)
//     ]);

//     // 4. Send to Backend
//     // Note: We send 'action' inside the JSON body as per previous fixes
//     const result = await apiCall('registerStudent', {
//       ...data,
//       aadhaarFile: aadhaarB64,
//       marksheetFile: marksheetB64,
//       photoFile: photoB64,
//       aadhaarFileName: files.aadhaar.name,
//       marksheetFileName: files.marksheet.name,
//       photoFileName: files.photo.name,
//       aadhaarMimeType: files.aadhaar.type,
//       marksheetMimeType: files.marksheet.type,
//       photoMimeType: files.photo.type
//     });

//     // 5. Handle Response
//     if (result.success) {
//       // Update the "Thank You" section with real data from server
//       document.getElementById('thankYouName').textContent = result.data.studentName;
//       document.getElementById('thankYouCourse').textContent = result.data.course;
//       document.getElementById('thankYouStudentId').textContent = result.data.studentId; // This will be the TFISTU00... ID
//       document.getElementById('thankYouPrice').textContent = result.data.price || "Contact Admin";

//       // Toggle Sections
//       document.getElementById('register').classList.add('hidden');
//       document.getElementById('thank-you').classList.remove('hidden');
      
//       // Scroll to Thank You message
//       document.getElementById('thank-you').scrollIntoView({ behavior: 'smooth' });
      
//       // Clear the form
//       form.reset();
//     } else {
//       throw new Error(result.error || 'Unknown server error');
//     }

//   } catch (err) {
//     console.error('Registration Error:', err);
//     alert('❌ Registration Failed: ' + err.message);
//   } finally {
//     hideLoading();
//   }
// });

document.getElementById('registrationForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  const form = this;
  const data = {};
  
  // 1. Collect text fields
  ['studentName', 'fatherName', 'motherName', 'mobile', 'email', 'dob', 'qualification', 'course', 'address']
    .forEach(name => {
      const input = form.elements[name];
      data[name] = input ? input.value : '';
    });

  // 2. Validate Files & Check Sizes
  const files = {
    aadhaar: form.aadhaar.files[0],
    marksheet: form.marksheet.files[0],
    photo: form.photo.files[0]
  };

  if (!files.aadhaar || !files.marksheet || !files.photo) {
    alert('⚠️ Please upload all required documents (Aadhaar, Marksheet, Photo).');
    return;
  }

  const MAX_SIZE = 2 * 1024 * 1024; // 2MB
  for (const [key, file] of Object.entries(files)) {
    if (file.size > MAX_SIZE) {
      alert(`⚠️ File too large: ${file.name}\nMaximum allowed size is 2MB per file.`);
      return;
    }
  }

  const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = error => reject(error);
  });

  showLoading();

  try {
    // 3. Encode files
    const [aadhaarB64, marksheetB64, photoB64] = await Promise.all([
      toBase64(files.aadhaar),
      toBase64(files.marksheet),
      toBase64(files.photo)
    ]);

    // 4. Send to Backend
    const result = await apiCall('registerStudent', {
      ...data,
      aadhaarFile: aadhaarB64,
      marksheetFile: marksheetB64,
      photoFile: photoB64,
      aadhaarFileName: files.aadhaar.name,
      marksheetFileName: files.marksheet.name,
      photoFileName: files.photo.name,
      aadhaarMimeType: files.aadhaar.type,
      marksheetMimeType: files.marksheet.type,
      photoMimeType: files.photo.type
    });

    // 5. Handle Response
    if (result.success) {
      
      // --- 🟢 NEW LOGIC: FETCH FEE FROM COURSE DATA ---
      let feeDisplay = "Contact Admin"; // Default fallback
      
      // We look for the selected course inside the global 'coursesData' array
      // (This array contains the data fetched from your Google Sheet "Courses" tab)
      if (typeof coursesData !== 'undefined' && Array.isArray(coursesData)) {
        const foundCourse = coursesData.find(c => c.name === data.course);
        if (foundCourse) {
            // Combine Price and Unit (e.g., "₹5000 / Full Course")
            feeDisplay = `₹${foundCourse.price} / ${foundCourse.priceUnit}`;
        }
      }
      // ------------------------------------------------

      // Update UI
      document.getElementById('thankYouName').textContent = result.data.studentName;
      document.getElementById('thankYouCourse').textContent = result.data.course;
      document.getElementById('thankYouStudentId').textContent = result.data.studentId;
      
      // Set the calculated fee here
      document.getElementById('thankYouPrice').textContent = feeDisplay;

      document.getElementById('register').classList.add('hidden');
      document.getElementById('thank-you').classList.remove('hidden');
      document.getElementById('thank-you').scrollIntoView({ behavior: 'smooth' });
      
      form.reset();
    } else {
      throw new Error(result.error || 'Unknown server error');
    }

  } catch (err) {
    console.error('Registration Error:', err);
    alert('❌ Registration Failed: ' + err.message);
  } finally {
    hideLoading();
  }
});

// function generateStudentId(course) {
//     const year = new Date().getFullYear();
//     const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
//     const courseCode = course.substring(0, 3).toUpperCase();
//     return `TFISTU${year}${courseCode}${random}`;
// }

// ========================================
// STUDENT VERIFICATION
// ========================================

// document.getElementById('studentVerifyForm').addEventListener('submit', async function(e) {
//     e.preventDefault();
    
//     showLoading();
    
//     const studentId = document.getElementById('studentVerifyId').value;
//     const resultDiv = document.getElementById('studentResult');
    
//     try {
//         // In production, this would call the API
//         await new Promise(resolve => setTimeout(resolve, 1500));
        
//         if (studentId.startsWith('TFISTU')) {
//             const course = coursesData[Math.floor(Math.random() * coursesData.length)];
            
//             resultDiv.innerHTML = `
//                 <div class="bg-purple-50 border border-purple-200 rounded-2xl p-6">
//                     <h3 class="font-heading font-bold text-xl text-black mb-4">Student Details</h3>
//                     <div class="grid grid-cols-2 gap-4">
//                         <div>
//                             <p class="font-body text-sm text-gray-500">Student ID</p>
//                             <p class="font-heading font-semibold text-cyberPurple">${studentId}</p>
//                         </div>
//                         <div>
//                             <p class="font-body text-sm text-gray-500">Course</p>
//                             <p class="font-heading font-semibold text-black">${course.fullName}</p>
//                         </div>
//                         <div>
//                             <p class="font-body text-sm text-gray-500">Status</p>
//                             <p class="font-heading font-semibold text-green-600">Active</p>
//                         </div>
//                         <div>
//                             <p class="font-body text-sm text-gray-500">Enrollment Date</p>
//                             <p class="font-heading font-semibold text-black">${new Date().toLocaleDateString('en-IN')}</p>
//                         </div>
//                     </div>
//                 </div>
//             `;
//         } else {
//             resultDiv.innerHTML = `
//                 <div class="bg-red-50 border border-red-200 rounded-2xl p-6">
//                     <h3 class="font-heading font-bold text-xl text-red-700">Student Not Found</h3>
//                     <p class="font-body text-red-600">Invalid Student ID. Please check and try again.</p>
//                 </div>
//             `;
//         }
        
//         resultDiv.classList.remove('hidden');
        
//     } catch (error) {
//         resultDiv.innerHTML = `
//             <div class="bg-red-50 border border-red-200 rounded-2xl p-6">
//                 <h3 class="font-heading font-bold text-xl text-red-700">Error</h3>
//                 <p class="font-body text-red-600">${error.message}</p>
//             </div>
//         `;
//         resultDiv.classList.remove('hidden');
//     }
    
//     hideLoading();
// });

document.getElementById('studentVerifyForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    showLoading();
    
    const studentId = document.getElementById('studentVerifyId').value.trim();
    const resultDiv = document.getElementById('studentResult');
    
    try {
        // CALL THE REAL BACKEND API
        const result = await apiCall('getStudentDetails', { studentId: studentId });
        
        if (result.success) {
            // Format the date nicely (e.g., "10/01/2026")
            const rawDate = result.data.registrationDate || new Date();
            const dateStr = new Date(rawDate).toLocaleDateString('en-IN');

            resultDiv.innerHTML = `
                <div class="bg-purple-50 border border-purple-200 rounded-2xl p-6">
                    <h3 class="font-heading font-bold text-xl text-black mb-4">Student Details</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="col-span-2 md:col-span-1">
                            <p class="font-body text-sm text-gray-500">Student ID</p>
                            <p class="font-heading font-semibold text-cyberPurple text-lg">${result.data.studentId}</p>
                        </div>
                        <div class="col-span-2 md:col-span-1">
                            <p class="font-body text-sm text-gray-500">Student Name</p>
                            <p class="font-heading font-semibold text-black">${result.data.studentName}</p>
                        </div>
                        <div>
                            <p class="font-body text-sm text-gray-500">Course</p>
                            <p class="font-heading font-semibold text-black">${result.data.course}</p>
                        </div>
                        <div>
                            <p class="font-body text-sm text-gray-500">Enrollment Date</p>
                            <p class="font-heading font-semibold text-black">${dateStr}</p>
                        </div>
                         <div class="col-span-2">
                            <p class="font-body text-sm text-gray-500">Status</p>
                            <span class="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">Active</span>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Student ID does not exist in the sheet
            resultDiv.innerHTML = `
                <div class="bg-red-50 border border-red-200 rounded-2xl p-6">
                    <h3 class="font-heading font-bold text-xl text-red-700">Student Not Found</h3>
                    <p class="font-body text-red-600">The Student ID <strong>${studentId}</strong> was not found in our records.</p>
                </div>
            `;
        }
        
        resultDiv.classList.remove('hidden');
        
    } catch (error) {
        console.error(error);
        resultDiv.innerHTML = `
            <div class="bg-red-50 border border-red-200 rounded-2xl p-6">
                <h3 class="font-heading font-bold text-xl text-red-700">Connection Error</h3>
                <p class="font-body text-red-600">Could not verify student. Please check your internet connection.</p>
            </div>
        `;
        resultDiv.classList.remove('hidden');
    }
    
    hideLoading();
});

// ========================================
// ID CARD GENERATION
// ========================================

// document.getElementById('idCardForm').addEventListener('submit', async function(e) {
//     e.preventDefault();
    
//     showLoading();
    
//     const studentId = document.getElementById('idCardStudentId').value;
    
//     try {
//         // In production, this would call the API
//         await new Promise(resolve => setTimeout(resolve, 1500));
        
//         if (studentId.startsWith('TFI')) {
//             const course = coursesData[Math.floor(Math.random() * coursesData.length)];
            
//             // Update ID card details
//             document.getElementById('idCardId').textContent = studentId;
//             document.getElementById('idCardName').textContent = 'Demo Student';
//             document.getElementById('idCardCourse').textContent = course.name;
//             document.getElementById('idCardMobile').textContent = '+91 8825164657';
            
//             // Calculate expiry date (1 year from now)
//             const expiryDate = new Date();
//             expiryDate.setFullYear(expiryDate.getFullYear() + 1);
//             document.getElementById('idCardValid').textContent = expiryDate.toLocaleDateString('en-IN');
            
//             // Show ID card section
//             document.getElementById('idCardDisplay').classList.remove('hidden');
            
//         } else {
//             alert('Invalid Student ID. ID must start with TFI');
//         }
        
//     } catch (error) {
//         alert('Error generating ID card: ' + error.message);
//     }
    
//     hideLoading();
// });
// ========================================
// STUDENT ID CARD GENERATION
// ========================================
document.getElementById('idCardForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const studentId = document.getElementById('idCardStudentId').value.trim();
    if (!studentId) return alert('Enter Student ID');

    showLoading();
    
    // 1. Fetch Data
    const result = await apiCall('getStudentDetails', { studentId });
    const display = document.getElementById('idCardDisplay');

    if (result.success) {
        const s = result.data;
        
        // 2. Fill Text Details
        document.getElementById('idCardId').textContent = s.studentId;
        document.getElementById('idCardName').textContent = s.studentName;
        document.getElementById('idCardCourse').textContent = s.course;
        document.getElementById('idCardMobile').textContent = s.mobile;
        

        // document.getElementById('idCardValid').textContent = validDate;
        // पुराना कोड हटाएँ: const validDate = s.validTill ? ...

// नया कोड जोड़ें:
let regDate = 'N/A';
// s.registrationDate बैकएंड से आ रहा है
if (s.registrationDate) {
    // डेट को फॉर्मेट करें (DD/MM/YYYY)
    regDate = new Date(s.registrationDate).toLocaleDateString('en-IN');
}
// idCardValid वाले एलिमेंट में अब रजिस्ट्रेशन डेट दिखेगी
document.getElementById('idCardValid').textContent = regDate;
        
        // 3. Handle Photo (Convert Drive View URL to Direct Image URL)
        const photoEl = document.getElementById('idCardPhoto');
        if (s.photoFile && s.photoFile.includes('drive.google.com')) {
            // Convert "file/d/ID/view" to "uc?export=view&id=ID" for <img> tags
            const fileId = s.photoFile.match(/[-\w]{25,}/);
            if(fileId) {
                photoEl.src = `https://drive.google.com/uc?export=view&id=${fileId[0]}`;
            } else {
                 photoEl.src = s.photoFile;
            }
        } else {
            photoEl.src = s.photoFile || 'https://placehold.co/150?text=No+Photo';
        }

        // 4. Generate QR Code
        // Logic: Creates a link like https://yoursite.com/#student-verify?id=TFISTU...
        // When scanned, this opens the site and jumps to verification
        const baseUrl = window.location.origin + window.location.pathname;
        const verifyLink = `${baseUrl}#student-verify?id=${studentId}`;
        
        // Using QRServer API (Google Charts is deprecated)
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyLink)}`;
        document.getElementById('idCardQr').src = qrUrl;

        display.classList.remove('hidden');
    } else {
        alert('Student not found: ' + (result.error || 'Invalid ID'));
        display.classList.add('hidden');
    }
    hideLoading();
});

// ========================================
// TEACHER ID CARD GENERATION (FIXED)
// ========================================
const teacherForm = document.getElementById('teacherIdCardForm');

if (teacherForm) {
    teacherForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // 1. GET VALUE FROM THE NEW ID "teacherInputId"
        const inputField = document.getElementById('teacherInputId'); 
        const teacherId = inputField.value.trim();
        
        if (!teacherId) return alert('Enter Teacher ID');

        showLoading();
        
        // 2. Fetch Data
        const result = await apiCall('getTeacherDetails', { teacherId: teacherId });
        const display = document.getElementById('teacherIdCardDisplay');

        if (result.success) {
            const t = result.data;

            // 3. UPDATE THE CARD (ID="teacherIdCardId")
            // We use the input value as a fallback if the database returns empty
            const finalId = (t.teacherId && t.teacherId !== "") ? t.teacherId : teacherId;
            
            document.getElementById('teacherIdCardId').innerText = finalId;
            document.getElementById('teacherIdCardName').innerText = t.name || '-';
            document.getElementById('teacherIdCardSubjects').innerText = t.subjects || '-';
            document.getElementById('teacherIdCardMobile').innerText = t.mobile || '-';
            document.getElementById('teacherIdCardValid').innerText = t.validTill || '31/12/2026';
            
            // Image Logic
            const photoEl = document.getElementById('teacherIdCardPhoto');
            photoEl.src = getDriveImgUrl(t.photoFile);

            // QR Code Logic
            const baseUrl = window.location.origin + window.location.pathname;
            const verifyLink = `${baseUrl}#contact`; 
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyLink)}`;
            document.getElementById('teacherIdCardQr').src = qrUrl;

            display.classList.remove('hidden');
        } else {
            alert('Error: ' + (result.error || 'Teacher not found'));
            display.classList.add('hidden');
        }
        hideLoading();
    });
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('courseModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Helper: Fix Drive Image URLs
function getDriveImgUrl(url) {
    if (!url) return 'https://placehold.co/150?text=No+Photo';
    if (url.includes('drive.google.com')) {
        const idMatch = url.match(/[-\w]{25,}/);
        if (idMatch) {
            // Use Thumbnail endpoint (sz=w1000 for high res) - Much more reliable than uc?export=view
            return `https://drive.google.com/thumbnail?id=${idMatch[0]}&sz=w1000`;
        }
    }
    return url;
}

// ========================================
// STUDENT ID CARD
// ========================================
document.getElementById('idCardForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const studentId = document.getElementById('idCardStudentId').value.trim();
    if (!studentId) return alert('Enter Student ID');

    showLoading();
    const result = await apiCall('getStudentDetails', { studentId });
    const display = document.getElementById('idCardDisplay');

    if (result.success) {
        const s = result.data;
        document.getElementById('idCardId').textContent = s.studentId;
        document.getElementById('idCardName').textContent = s.studentName;
        document.getElementById('idCardCourse').textContent = s.course;
        document.getElementById('idCardMobile').textContent = s.mobile;
        
// पुराना कोड हटाएँ: const validDate = s.validTill ? ...

// नया कोड जोड़ें:
let regDate = 'N/A';
// s.registrationDate बैकएंड से आ रहा है
if (s.registrationDate) {
    // डेट को फॉर्मेट करें (DD/MM/YYYY)
    regDate = new Date(s.registrationDate).toLocaleDateString('en-IN');
}
// idCardValid वाले एलिमेंट में अब रजिस्ट्रेशन डेट दिखेगी
document.getElementById('idCardValid').textContent = regDate;
        
        // Image Fix
        document.getElementById('idCardPhoto').src = getDriveImgUrl(s.photoFile);

        // QR Code
        const verifyLink = `${window.location.origin}${window.location.pathname}#student-verify?id=${studentId}`;
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyLink)}`;
        document.getElementById('idCardQr').src = qrUrl;

        display.classList.remove('hidden');
    } else {
        alert('Student not found.');
        display.classList.add('hidden');
    }
    hideLoading();
});


// Remove any existing listeners by replacing the element with a clone (Optional but safe)
// or just ensure this is the ONLY listener in your file.
if (teacherForm) {
    teacherForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // 1. Get Input
        const teacherId = document.getElementById('teacherIdCardId').value.trim();
        if (!teacherId) return alert('Enter Teacher ID');

        showLoading();
        
        // 2. Fetch Data
        const result = await apiCall('getTeacherDetails', { teacherId: teacherId });
        const display = document.getElementById('teacherIdCardDisplay');

        if (result.success) {
            const t = result.data;

            // 3. Populate HTML Elements
            // Ensure these IDs exist in your HTML
            
            // Fix for "showing only -" : explicitly check data
            document.getElementById('teacherIdCardId').textContent = t.teacherId || teacherId;
            document.getElementById('teacherIdCardName').textContent = t.name || '-';
            document.getElementById('teacherIdCardSubjects').textContent = t.subjects || '-';
            document.getElementById('teacherIdCardMobile').textContent = t.mobile || '-';
            
            // Date logic
            // const validDate = t.validTill || '2026-12-31';
            // document.getElementById('teacherIdCardValid').textContent = validDate;
            // पुराना कोड हटाएँ: const validDate = t.validTill || ...

// नया कोड जोड़ें:
let joinDate = 'N/A';
if (t.joiningDate) {
    // डेट को फॉर्मेट करें
    joinDate = new Date(t.joiningDate).toLocaleDateString('en-IN');
}
document.getElementById('teacherIdCardValid').textContent = joinDate;
            
            // Image logic
            const photoEl = document.getElementById('teacherIdCardPhoto');
            photoEl.src = getDriveImgUrl(t.photoFile);

            // QR Code logic
            const baseUrl = window.location.origin + window.location.pathname;
            const verifyLink = `${baseUrl}#contact`; 
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyLink)}`;
            document.getElementById('teacherIdCardQr').src = qrUrl;

            // Show Card
            display.classList.remove('hidden');
        } else {
            alert('Error: ' + (result.error || 'Teacher not found'));
            display.classList.add('hidden');
        }
        hideLoading();
    });
}

// ========================================
// CERTIFICATE VERIFICATION (UPDATED)
// ========================================
// ========================================
// CERTIFICATE VERIFICATION (With Date Logic)
// ========================================
document.getElementById('verifyForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const studentId = document.getElementById('verifyStudentId').value;
  const mobile = document.getElementById('verifyMobile').value;

  showLoading();
  const result = await apiCall('verifyCertificate', { studentId, mobile });
  const resultDiv = document.getElementById('verifyResult');

  if (result.success) {
    const d = result.data;
    
    // Download Link Button
    let actionBtn = '';
    if (d.downloadLink) {
        actionBtn = `
            <div class="mt-6 pt-4 border-t border-green-200 text-center">
                <a href="${d.downloadLink}" target="_blank" class="btn-primary px-6 py-3 rounded-full text-white font-heading font-semibold text-sm inline-flex items-center hover:scale-105 transition shadow-lg">
                    <i class="fas fa-download mr-2"></i> Download Certificate
                </a>
            </div>
        `;
    }

    resultDiv.innerHTML = `
      <div class="bg-green-50 border border-green-200 rounded-2xl p-6 shadow-sm">
        <div class="flex items-center mb-6">
          <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mr-4 shadow-md">
            <i class="fas fa-certificate text-white text-2xl"></i>
          </div>
          <div>
            <h3 class="font-heading font-bold text-xl text-green-800">Verified Successfully</h3>
            <p class="font-body text-sm text-green-600">Certificate is Authentic</p>
          </div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6">
          <div class="bg-white p-3 rounded-lg border border-green-100">
            <p class="font-body text-xs text-gray-500 uppercase tracking-wide">Student Name</p>
            <p class="font-heading font-bold text-gray-800 text-lg">${d.studentName}</p>
          </div>
          
          <div class="bg-white p-3 rounded-lg border border-green-100">
            <p class="font-body text-xs text-gray-500 uppercase tracking-wide">Student ID</p>
            <p class="font-heading font-bold text-cyberPurple text-lg">${d.studentId}</p>
          </div>

          <div class="bg-white p-3 rounded-lg border border-green-100">
            <p class="font-body text-xs text-gray-500 uppercase tracking-wide">Course</p>
            <p class="font-heading font-semibold text-gray-800">${d.course}</p>
          </div>

          <!-- ISSUE DATE VISIBLE HERE -->
          <div class="bg-white p-3 rounded-lg border border-green-100">
            <p class="font-body text-xs text-gray-500 uppercase tracking-wide">Certificate Issue Date</p>
            <p class="font-heading font-bold text-cyberPurple text-lg">
                <i class="fas fa-calendar-alt mr-2"></i>${d.issueDate}
            </p>
          </div>
        </div>

        <div class="mt-4 flex justify-between items-center bg-green-100 px-4 py-2 rounded-lg">
             <span class="text-sm font-semibold text-green-800">Status:</span>
             <span class="px-3 py-1 bg-green-500 text-white text-xs rounded-full uppercase font-bold tracking-wider">${d.status}</span>
        </div>

        ${actionBtn}
      </div>
    `;
  } else {
    resultDiv.innerHTML = `
      <div class="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start">
        <i class="fas fa-exclamation-circle text-red-500 text-2xl mr-4 mt-1"></i>
        <div>
            <h3 class="font-heading font-bold text-xl text-red-700">Verification Failed</h3>
            <p class="font-body text-red-600 mt-1">${result.error}</p>
        </div>
      </div>
    `;
  }
  
  resultDiv.classList.remove('hidden');
  hideLoading();
});


// Helper for Drive Images (Keep this in your file)
function getDriveImgUrl(url) {
    if (!url) return 'https://placehold.co/150?text=No+Photo';
    if (url.includes('drive.google.com')) {
        const idMatch = url.match(/[-\w]{25,}/);
        if (idMatch) return `https://drive.google.com/thumbnail?id=${idMatch[0]}&sz=w1000`;
    }
    return url;
}

// ========================================
// PRINT FUNCTION (Fixed)
// ========================================
function printDiv(divId) {
    const originalContents = document.body.innerHTML;
    const printContent = document.getElementById(divId).innerHTML;
    
    // Create a temporary container for printing
    const printContainer = document.createElement('div');
    printContainer.className = 'printable-area';
    printContainer.innerHTML = printContent;
    
    // Clear body and add print container
    document.body.innerHTML = '';
    document.body.appendChild(printContainer);
    
    // Print
    window.print();
    
    // Restore original page (Reloads to restore Event Listeners)
    // This is the safest way to ensure the site works after printing
    location.reload(); 
}

// ========================================
// STUDENT ID CARD
// ========================================
document.getElementById('idCardForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const studentId = document.getElementById('idCardStudentId').value.trim();
    if (!studentId) return alert('Enter Student ID');

    showLoading();
    const result = await apiCall('getStudentDetails', { studentId });
    const display = document.getElementById('idCardDisplay');

    if (result.success) {
        const s = result.data;
        document.getElementById('idCardId').textContent = s.studentId;
        document.getElementById('idCardName').textContent = s.studentName;
        document.getElementById('idCardCourse').textContent = s.course;
        document.getElementById('idCardMobile').textContent = s.mobile;
        

        // document.getElementById('idCardValid').textContent = validDate;
        // पुराना कोड हटाएँ: const validDate = s.validTill ? ...

// नया कोड जोड़ें:
let regDate = 'N/A';
// s.registrationDate बैकएंड से आ रहा है
if (s.registrationDate) {
    // डेट को फॉर्मेट करें (DD/MM/YYYY)
    regDate = new Date(s.registrationDate).toLocaleDateString('en-IN');
}
// idCardValid वाले एलिमेंट में अब रजिस्ट्रेशन डेट दिखेगी
document.getElementById('idCardValid').textContent = regDate;
        
        // Image Fix
        document.getElementById('idCardPhoto').src = getDriveImgUrl(s.photoFile);

        // QR Code
        const verifyLink = `${window.location.origin}${window.location.pathname}#student-verify?id=${studentId}`;
        const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyLink)}`;
        document.getElementById('idCardQr').src = qrUrl;

        display.classList.remove('hidden');
    } else {
        alert('Student not found.');
        display.classList.add('hidden');
    }
    hideLoading();
});





// ========================================
// QR CODE SCAN HANDLER
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // 1. Check URL for parameters (e.g., #student-verify?id=TFISTU...)
    const hash = window.location.hash; // "#student-verify?id=TFISTU..."
    
    if (hash.includes('student-verify') && hash.includes('?id=')) {
        // Extract the ID
        const params = new URLSearchParams(hash.split('?')[1]);
        const studentId = params.get('id');
        
        if (studentId) {
            // Scroll to verification section
            const verifySection = document.getElementById('student-verify');
            if (verifySection) verifySection.scrollIntoView({ behavior: 'smooth' });

            // Fill the input
            const inputField = document.getElementById('studentVerifyId');
            if (inputField) {
                inputField.value = studentId;
                
                // Automatically click the verify button after a short delay
                setTimeout(() => {
                    const verifyBtn = document.querySelector('#studentVerifyForm button[type="submit"]');
                    if(verifyBtn) verifyBtn.click();
                }, 500);
            }
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    loadCourses();
    handleScrollAnimations();
});

// back to top
// Back to Top Button Logic
const backToTopBtn = document.getElementById('backToTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove('opacity-0', 'invisible');
    backToTopBtn.classList.add('opacity-100', 'visible');
  } else {
    backToTopBtn.classList.remove('opacity-100', 'visible');
    backToTopBtn.classList.add('opacity-0', 'invisible');
  }
});



backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});