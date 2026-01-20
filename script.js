// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
const featuresGrid = document.getElementById('featuresGrid');
const resourceFilters = document.getElementById('resourceFilters');
const resourcesGrid = document.getElementById('resourcesGrid');

// Data
const featuresData = [
    {
        icon: 'fas fa-headset',
        title: '24/7 Support',
        description: 'Round-the-clock access to resources and guidance whenever you need it.'
    },
    {
        icon: 'fas fa-user-shield',
        title: 'Confidential Space',
        description: 'Your privacy is protected. All conversations and data remain confidential.'
    },
    {
        icon: 'fas fa-graduation-cap',
        title: 'Student-Focused',
        description: 'Resources and tools specifically designed for academic life challenges.'
    },
    {
        icon: 'fas fa-hands-helping',
        title: 'Peer Community',
        description: 'Connect with other students who understand what you\'re going through.'
    },
    {
        icon: 'fas fa-tools',
        title: 'Practical Tools',
        description: 'Interactive exercises and trackers to build mental resilience.'
    },
    {
        icon: 'fas fa-heartbeat',
        title: 'Wellness Tracking',
        description: 'Monitor your mental health progress with personalized insights.'
    }
];

const resourcesData = [
    {
        category: 'stress',
        icon: 'fas fa-tired',
        title: 'Managing Exam Stress',
        description: 'Effective strategies to handle academic pressure during exams.'
    },
    {
        category: 'anxiety',
        icon: 'fas fa-wind',
        title: 'Anxiety Relief Techniques',
        description: 'Breathing exercises and mindfulness practices for anxiety.'
    },
    {
        category: 'sleep',
        icon: 'fas fa-bed',
        title: 'Better Sleep Habits',
        description: 'Improve sleep quality with these evidence-based methods.'
    },
    {
        category: 'social',
        icon: 'fas fa-users',
        title: 'Social Connection Tips',
        description: 'Building and maintaining healthy relationships in college.'
    },
    {
        category: 'focus',
        icon: 'fas fa-bullseye',
        title: 'Improving Concentration',
        description: 'Techniques to enhance focus and productivity while studying.'
    },
    {
        category: 'balance',
        icon: 'fas fa-balance-scale',
        title: 'Work-Life Balance',
        description: 'Finding harmony between academics, social life, and self-care.'
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadFeatures();
    loadResources();
    setupEventListeners();
    setupSmoothScrolling();
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Load Features
function loadFeatures() {
    featuresGrid.innerHTML = featuresData.map(feature => `
        <div class="feature-card">
            <div class="feature-icon">
                <i class="${feature.icon}"></i>
            </div>
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
        </div>
    `).join('');
}

// Load Resources
function loadResources(filter = 'all') {
    // Load filters
    const categories = ['all', 'stress', 'anxiety', 'sleep', 'social', 'focus', 'balance'];
    resourceFilters.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'all' ? 'active' : ''}" 
                data-category="${cat}"
                onclick="filterResources('${cat}')">
            ${cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
    `).join('');

    // Filter resources
    const filteredResources = filter === 'all' 
        ? resourcesData 
        : resourcesData.filter(resource => resource.category === filter);

    // Load resources
    resourcesGrid.innerHTML = filteredResources.map(resource => `
        <div class="resource-card">
            <div class="resource-image">
                <i class="${resource.icon}"></i>
            </div>
            <div class="resource-content">
                <span class="resource-tag">${resource.category}</span>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
            </div>
        </div>
    `).join('');
}

// Filter Resources
function filterResources(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    // Reload resources
    loadResources(category);
}

// Tool Functions
function openMoodTracker() {
    const modal = document.getElementById('moodTrackerModal');
    const content = document.getElementById('moodTrackerContent');
    
    const moods = ['😊 Happy', '😢 Sad', '😰 Anxious', '😤 Angry', '😴 Tired', '😌 Calm'];
    const today = new Date().toLocaleDateString();
    
    content.innerHTML = `
        <div class="mood-tracker">
            <h4>How are you feeling today? (${today})</h4>
            <div class="mood-options">
                ${moods.map(mood => `
                    <button class="mood-btn" onclick="logMood('${mood}')">
                        ${mood}
                    </button>
                `).join('')}
            </div>
            <div class="mood-history" id="moodHistory">
                <h4>Recent Mood Log</h4>
                <div id="moodLogs"></div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    loadMoodHistory();
}

function logMood(mood) {
    const logs = JSON.parse(localStorage.getItem('moodLogs') || '[]');
    logs.unshift({
        mood: mood,
        date: new Date().toLocaleString()
    });
    
    // Keep only last 10 logs
    if (logs.length > 10) {
        logs.pop();
    }
    
    localStorage.setItem('moodLogs', JSON.stringify(logs));
    loadMoodHistory();
    alert(`Logged: ${mood}`);
}

function loadMoodHistory() {
    const logs = JSON.parse(localStorage.getItem('moodLogs') || '[]');
    const moodLogs = document.getElementById('moodLogs');
    
    if (!moodLogs) return;
    
    if (logs.length === 0) {
        moodLogs.innerHTML = '<p>No mood logs yet. Select how you\'re feeling above!</p>';
        return;
    }
    
    moodLogs.innerHTML = logs.map(log => `
        <div class="mood-log">
            <span class="mood-emoji">${log.mood.split(' ')[0]}</span>
            <span>${log.mood.split(' ')[1]}</span>
            <span class="mood-date">${log.date}</span>
        </div>
    `).join('');
}

function startBreathingExercise() {
    alert('Starting breathing exercise...\n\nInstructions:\n1. Sit comfortably\n2. Inhale for 4 seconds\n3. Hold for 4 seconds\n4. Exhale for 6 seconds\n5. Repeat for 5 minutes');
    
    // Add breathing animation
    const modal = document.getElementById('moodTrackerModal');
    const content = document.getElementById('moodTrackerContent');
    
    content.innerHTML = `
        <div class="breathing-exercise">
            <h4>Box Breathing Exercise</h4>
            <div class="breathing-circle" id="breathingCircle">
                <span>Breathe In</span>
            </div>
            <div class="breathing-timer">
                <span id="breathPhase">Inhale</span>
                <span id="breathTimer">4</span>
            </div>
            <button class="tool-btn" onclick="stopBreathing()">Stop</button>
        </div>
    `;
    
    modal.classList.add('active');
    startBreathingTimer();
}

let breathingInterval;
function startBreathingTimer() {
    let phase = 'inhale';
    let time = 4;
    const circle = document.getElementById('breathingCircle');
    const phaseText = document.getElementById('breathPhase');
    const timer = document.getElementById('breathTimer');
    
    breathingInterval = setInterval(() => {
        timer.textContent = time;
        
        if (time === 0) {
            if (phase === 'inhale') {
                phase = 'hold';
                time = 4;
                phaseText.textContent = 'Hold';
                circle.style.transform = 'scale(1.2)';
                circle.style.backgroundColor = '#4cc9f0';
            } else if (phase === 'hold') {
                phase = 'exhale';
                time = 6;
                phaseText.textContent = 'Exhale';
                circle.style.transform = 'scale(1)';
                circle.style.backgroundColor = '#4361ee';
            } else {
                phase = 'inhale';
                time = 4;
                phaseText.textContent = 'Inhale';
                circle.style.transform = 'scale(1.5)';
                circle.style.backgroundColor = '#3a0ca3';
            }
        }
        
        time--;
    }, 1000);
}

function stopBreathing() {
    clearInterval(breathingInterval);
    closeModal('moodTrackerModal');
}

function openJournal() {
    const modal = document.getElementById('moodTrackerModal');
    const content = document.getElementById('moodTrackerContent');
    
    const savedEntry = localStorage.getItem('journalEntry') || '';
    
    content.innerHTML = `
        <div class="journal">
            <h4>Digital Journal</h4>
            <textarea id="journalText" placeholder="Write your thoughts here..." rows="10">${savedEntry}</textarea>
            <div class="journal-buttons">
                <button class="tool-btn" onclick="saveJournal()">Save</button>
                <button class="tool-btn secondary" onclick="clearJournal()">Clear</button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

function saveJournal() {
    const text = document.getElementById('journalText').value;
    localStorage.setItem('journalEntry', text);
    alert('Journal saved!');
}

function clearJournal() {
    if (confirm('Clear journal entry?')) {
        localStorage.removeItem('journalEntry');
        document.getElementById('journalText').value = '';
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Event Listeners
function setupEventListeners() {
    // No chatbot listeners needed
}

// Smooth Scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                
                // Scroll to element
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Active nav link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        if (scrollPos > section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            const id = section.getAttribute('id');
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
});