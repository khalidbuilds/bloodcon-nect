// BloodConnect - Main JavaScript

// ========================================
// DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initMobileMenu();
    initCounters();
    initDropdowns();
    initTooltips();
    initForms();
    initModals();
    initTables();
    initCharts();
});

// ========================================
// Navbar
// ========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            menuBtn.querySelector('i').classList.toggle('fa-bars');
            menuBtn.querySelector('i').classList.toggle('fa-times');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
                menuBtn.querySelector('i').classList.add('fa-bars');
                menuBtn.querySelector('i').classList.remove('fa-times');
            }
        });
    }
}

// ========================================
// Animated Counters
// ========================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    if (counters.length === 0) return;
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for triggering animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ========================================
// Dropdowns
// ========================================
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    document.addEventListener('click', function() {
        dropdowns.forEach(dropdown => {
            dropdown.querySelector('.dropdown-content').style.display = '';
        });
    });
}

// ========================================
// Tooltips
// ========================================
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.getAttribute('data-tooltip');
        document.body.appendChild(tooltip);
        
        element.addEventListener('mouseenter', function(e) {
            const rect = element.getBoundingClientRect();
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
            tooltip.classList.add('active');
        });
        
        element.addEventListener('mouseleave', function() {
            tooltip.classList.remove('active');
        });
    });
}

// ========================================
// Forms
// ========================================
function initForms() {
    // Form validation
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('.form-input, .form-select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(input);
            });
            
            input.addEventListener('input', function() {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    });
    
    // Password visibility toggle
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('.form-input, .form-select');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(input) {
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required validation
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (input.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-+()]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Password validation
    if (input.type === 'password' && value) {
        if (value.length < 6) {
            isValid = false;
            errorMessage = 'Password must be at least 6 characters';
        }
    }
    
    // Update UI
    const formGroup = input.closest('.form-group');
    const existingError = formGroup.querySelector('.error-message');
    
    if (existingError) {
        existingError.remove();
    }
    
    if (!isValid) {
        input.classList.add('error');
        input.classList.remove('valid');
        
        const errorDiv = document.createElement('span');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.color = 'var(--danger)';
        errorDiv.style.fontSize = '0.85rem';
        formGroup.appendChild(errorDiv);
    } else {
        input.classList.remove('error');
        input.classList.add('valid');
    }
    
    return isValid;
}

// ========================================
// Modals
// ========================================
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            openModal(modalId);
        });
    });
    
    // Close modal on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
    
    // Close modal on close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal-overlay');
            closeModal(modal.id);
        });
    });
    
    // Close modal on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay.active').forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ========================================
// Tables
// ========================================
function initTables() {
    // Sortable tables
    const sortableHeaders = document.querySelectorAll('.data-table th[data-sort]');
    
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const table = this.closest('table');
            const tbody = table.querySelector('tbody');
            const rows = Array.from(tbody.querySelectorAll('tr'));
            const index = Array.from(this.parentElement.children).indexOf(this);
            const isAscending = !this.classList.contains('asc');
            
            // Remove sort classes from all headers
            table.querySelectorAll('th').forEach(th => {
                th.classList.remove('asc', 'desc');
            });
            
            // Add sort class to current header
            this.classList.add(isAscending ? 'asc' : 'desc');
            
            // Sort rows
            rows.sort((a, b) => {
                const aValue = a.children[index].textContent.trim();
                const bValue = b.children[index].textContent.trim();
                
                if (isAscending) {
                    return aValue.localeCompare(bValue);
                } else {
                    return bValue.localeCompare(aValue);
                }
            });
            
            // Re-append sorted rows
            rows.forEach(row => tbody.appendChild(row));
        });
    });
    
    // Search functionality
    const tableSearchInputs = document.querySelectorAll('[data-table-search]');
    
    tableSearchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const tableId = this.getAttribute('data-table-search');
            const table = document.getElementById(tableId);
            const searchTerm = this.value.toLowerCase();
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });
}

// ========================================
// Charts (Simple Implementation)
// ========================================
function initCharts() {
    // Blood Requests Chart
    const requestsChart = document.getElementById('requestsChart');
    if (requestsChart) {
        renderRequestsChart(requestsChart);
    }
    
    // Blood Type Distribution Chart
    const bloodTypeChart = document.getElementById('bloodTypeChart');
    if (bloodTypeChart) {
        renderBloodTypeChart(bloodTypeChart);
    }
}

function renderRequestsChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = 250;
    
    const data = [
        { label: 'Mon', value: 12 },
        { label: 'Tue', value: 19 },
        { label: 'Wed', value: 8 },
        { label: 'Thu', value: 15 },
        { label: 'Fri', value: 22 },
        { label: 'Sat', value: 18 },
        { label: 'Sun', value: 10 }
    ];
    
    const maxValue = Math.max(...data.map(d => d.value));
    const barWidth = (width - 80) / data.length - 10;
    const startX = 50;
    const chartHeight = height - 50;
    
    // Draw bars
    data.forEach((item, index) => {
        const barHeight = (item.value / maxValue) * (chartHeight - 30);
        const x = startX + index * (barWidth + 10);
        const y = chartHeight - barHeight;
        
        // Gradient
        const gradient = ctx.createLinearGradient(x, y, x, chartHeight);
        gradient.addColorStop(0, '#e63946');
        gradient.addColorStop(1, '#ff6b6b');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
        ctx.fill();
        
        // Label
        ctx.fillStyle = '#666';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(item.label, x + barWidth / 2, height - 15);
        
        // Value
        ctx.fillStyle = '#333';
        ctx.font = 'bold 11px Inter';
        ctx.fillText(item.value, x + barWidth / 2, y - 8);
    });
}

function renderBloodTypeChart(canvas) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = 250;
    
    const data = [
        { label: 'A+', value: 35, color: '#e63946' },
        { label: 'A-', value: 15, color: '#c1121f' },
        { label: 'B+', value: 20, color: '#2a9d8f' },
        { label: 'B-', value: 10, color: '#1d6b5e' },
        { label: 'AB+', value: 12, color: '#7b2cbf' },
        { label: 'AB-', value: 5, color: '#5a189a' },
        { label: 'O+', value: 40, color: '#ff9f1c' },
        { label: 'O-', value: 18, color: '#e07b0f' }
    ];
    
    const total = data.reduce((sum, item) => sum + item.value, 0);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    let startAngle = -Math.PI / 2;
    
    data.forEach(item => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();
        
        startAngle += sliceAngle;
    });
    
    // Center circle (donut)
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    
    // Center text
    ctx.fillStyle = '#333';
    ctx.font = 'bold 24px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(total, centerX, centerY - 5);
    ctx.font = '12px Inter';
    ctx.fillStyle = '#666';
    ctx.fillText('Donors', centerX, centerY + 15);
}

// ========================================
// Toast Notifications
// ========================================
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fa-solid ${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ========================================
// Sidebar Toggle (Dashboard)
// ========================================
function initSidebar() {
    const toggleBtn = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            
            if (mainContent) {
                if (sidebar.classList.contains('collapsed')) {
                    mainContent.style.marginLeft = '70px';
                } else {
                    mainContent.style.marginLeft = '260px';
                }
            }
        });
    }
}

// ========================================
// Data Management (Local Storage)
// ========================================
const BloodConnectDB = {
    // Initialize default data
    init: function() {
        if (!localStorage.getItem('bc_users')) {
            const defaultUsers = [
                { id: 1, name: 'Admin User', email: 'admin@bloodconnect.com', password: 'admin123', role: 'admin', phone: '+1234567890' },
                { id: 2, name: 'City General Hospital', email: 'hospital@bloodconnect.com', password: 'hospital123', role: 'hospital', phone: '+1234567891' },
                { id: 3, name: 'Central Blood Bank', email: 'bloodbank@bloodconnect.com', password: 'bloodbank123', role: 'bloodbank', phone: '+1234567892' },
                { id: 4, name: 'John Donor', email: 'donor@bloodconnect.com', password: 'donor123', role: 'donor', phone: '+1234567893', blood_type: 'A+' }
            ];
            localStorage.setItem('bc_users', JSON.stringify(defaultUsers));
        }
        
        if (!localStorage.getItem('bc_hospitals')) {
            const defaultHospitals = [
                { id: 1, name: 'City General Hospital', location: '123 Medical Center Dr', contact_person: 'Dr. Sarah Johnson', phone: '+1234567891', email: 'citygeneral@hospital.com' },
                { id: 2, name: 'St. Mary Medical Center', location: '456 Health Ave', contact_person: 'Dr. Michael Chen', phone: '+1234567894', email: 'stmary@hospital.com' },
                { id: 3, name: 'Riverside Hospital', location: '789 River Rd', contact_person: 'Dr. Emily Brown', phone: '+1234567895', email: 'riverside@hospital.com' }
            ];
            localStorage.setItem('bc_hospitals', JSON.stringify(defaultHospitals));
        }
        
        if (!localStorage.getItem('bc_bloodbanks')) {
            const defaultBloodBanks = [
                { id: 1, name: 'Central Blood Bank', location: '100 Blood Center Blvd', contact: 'Dr. James Wilson', phone: '+1234567892', email: 'central@bloodbank.com' },
                { id: 2, name: 'Red Cross Blood Bank', location: '200 Aid Lane', contact: 'Mary Anderson', phone: '+1234567896', email: 'redcross@bloodbank.com' },
                { id: 3, name: 'LifeStream Blood Bank', location: '300 Hope Street', contact: 'Robert Taylor', phone: '+1234567897', email: 'lifestream@bloodbank.com' }
            ];
            localStorage.setItem('bc_bloodbanks', JSON.stringify(defaultBloodBanks));
        }
        
        if (!localStorage.getItem('bc_inventory')) {
            const defaultInventory = [
                { id: 1, blood_bank_id: 1, blood_type: 'A+', units_available: 25, expiry_date: '2026-04-15' },
                { id: 2, blood_bank_id: 1, blood_type: 'A-', units_available: 8, expiry_date: '2026-04-20' },
                { id: 3, blood_bank_id: 1, blood_type: 'B+', units_available: 18, expiry_date: '2026-04-18' },
                { id: 4, blood_bank_id: 1, blood_type: 'B-', units_available: 5, expiry_date: '2026-04-22' },
                { id: 5, blood_bank_id: 1, blood_type: 'AB+', units_available: 12, expiry_date: '2026-04-16' },
                { id: 6, blood_bank_id: 1, blood_type: 'AB-', units_available: 4, expiry_date: '2026-04-21' },
                { id: 7, blood_bank_id: 1, blood_type: 'O+', units_available: 30, expiry_date: '2026-04-14' },
                { id: 8, blood_bank_id: 1, blood_type: 'O-', units_available: 10, expiry_date: '2026-04-19' },
                { id: 9, blood_bank_id: 2, blood_type: 'A+', units_available: 20, expiry_date: '2026-04-17' },
                { id: 10, blood_bank_id: 2, blood_type: 'O+', units_available: 35, expiry_date: '2026-04-15' },
                { id: 11, blood_bank_id: 3, blood_type: 'B+', units_available: 15, expiry_date: '2026-04-18' },
                { id: 12, blood_bank_id: 3, blood_type: 'AB-', units_available: 6, expiry_date: '2026-04-20' }
            ];
            localStorage.setItem('bc_inventory', JSON.stringify(defaultInventory));
        }
        
        if (!localStorage.getItem('bc_donors')) {
            const defaultDonors = [
                { id: 1, name: 'John Smith', blood_type: 'A+', location: 'Downtown', phone: '+1234567893', last_donation: '2026-01-15', email: 'john@email.com' },
                { id: 2, name: 'Sarah Davis', blood_type: 'O+', location: 'Westside', phone: '+1234567898', last_donation: '2026-02-20', email: 'sarah@email.com' },
                { id: 3, name: 'Mike Johnson', blood_type: 'B+', location: 'Northgate', phone: '+1234567899', last_donation: '2026-01-10', email: 'mike@email.com' },
                { id: 4, name: 'Emily Wilson', blood_type: 'AB-', location: 'Eastview', phone: '+1234567900', last_donation: null, email: 'emily@email.com' },
                { id: 5, name: 'David Brown', blood_type: 'O-', location: 'Southpark', phone: '+1234567901', last_donation: '2026-03-01', email: 'david@email.com' }
            ];
            localStorage.setItem('bc_donors', JSON.stringify(defaultDonors));
        }
        
        if (!localStorage.getItem('bc_requests')) {
            const defaultRequests = [
                { id: 1, hospital_id: 1, blood_type: 'A+', units_required: 3, urgency_level: 'high', status: 'fulfilled', created_at: '2026-03-10T10:30:00', hospital_name: 'City General Hospital' },
                { id: 2, hospital_id: 2, blood_type: 'O+', units_required: 5, urgency_level: 'critical', status: 'fulfilled', created_at: '2026-03-12T14:15:00', hospital_name: 'St. Mary Medical Center' },
                { id: 3, hospital_id: 1, blood_type: 'B+', units_required: 2, urgency_level: 'medium', status: 'matched', created_at: '2026-03-14T09:00:00', hospital_name: 'City General Hospital' },
                { id: 4, hospital_id: 3, blood_type: 'AB-', units_required: 1, urgency_level: 'high', status: 'pending', created_at: '2026-03-15T08:45:00', hospital_name: 'Riverside Hospital' }
            ];
            localStorage.setItem('bc_requests', JSON.stringify(defaultRequests));
        }
    },
    
    // User authentication
    login: function(email, password) {
        const users = JSON.parse(localStorage.getItem('bc_users') || '[]');
        return users.find(u => u.email === email && u.password === password);
    },
    
    // Get current user
    getCurrentUser: function() {
        return JSON.parse(localStorage.getItem('bc_current_user') || 'null');
    },
    
    // Set current user
    setCurrentUser: function(user) {
        localStorage.setItem('bc_current_user', JSON.stringify(user));
    },
    
    // Logout
    logout: function() {
        localStorage.removeItem('bc_current_user');
        window.location.href = '../index.html';
    },
    
    // Get hospitals
    getHospitals: function() {
        return JSON.parse(localStorage.getItem('bc_hospitals') || '[]');
    },
    
    // Get blood banks
    getBloodBanks: function() {
        return JSON.parse(localStorage.getItem('bc_bloodbanks') || '[]');
    },
    
    // Get donors
    getDonors: function() {
        return JSON.parse(localStorage.getItem('bc_donors') || '[]');
    },
    
    // Get inventory
    getInventory: function(bloodBankId = null) {
        const inventory = JSON.parse(localStorage.getItem('bc_inventory') || '[]');
        if (bloodBankId) {
            return inventory.filter(i => i.blood_bank_id === bloodBankId);
        }
        return inventory;
    },
    
    // Get requests
    getRequests: function(hospitalId = null) {
        const requests = JSON.parse(localStorage.getItem('bc_requests') || '[]');
        if (hospitalId) {
            return requests.filter(r => r.hospital_id === hospitalId);
        }
        return requests;
    },
    
    // Create request
    createRequest: function(request) {
        const requests = JSON.parse(localStorage.getItem('bc_requests') || '[]');
        const hospitals = this.getHospitals();
        const hospital = hospitals.find(h => h.id === request.hospital_id);
        
        const newRequest = {
            id: requests.length + 1,
            ...request,
            status: 'pending',
            created_at: new Date().toISOString(),
            hospital_name: hospital ? hospital.name : 'Unknown'
        };
        
        requests.push(newRequest);
        localStorage.setItem('bc_requests', JSON.stringify(requests));
        
        return newRequest;
    },
    
    // Update inventory
    updateInventory: function(bloodBankId, bloodType, units) {
        const inventory = JSON.parse(localStorage.getItem('bc_inventory') || '[]');
        const item = inventory.find(i => i.blood_bank_id === bloodBankId && i.blood_type === bloodType);
        
        if (item) {
            item.units_available = Math.max(0, item.units_available + units);
            localStorage.setItem('bc_inventory', JSON.stringify(inventory));
        }
    },
    
    // Add donor
    addDonor: function(donor) {
        const donors = JSON.parse(localStorage.getItem('bc_donors') || '[]');
        const newDonor = {
            id: donors.length + 1,
            ...donor,
            last_donation: null
        };
        
        donors.push(newDonor);
        localStorage.setItem('bc_donors', JSON.stringify(donors));
        
        // Also add as user
        const users = JSON.parse(localStorage.getItem('bc_users') || '[]');
        users.push({
            id: users.length + 1,
            name: donor.name,
            email: donor.email,
            phone: donor.phone,
            password: donor.password || 'donor123',
            role: 'donor'
        });
        localStorage.setItem('bc_users', JSON.stringify(users));
        
        return newDonor;
    },
    
    // Get blood type stats
    getBloodTypeStats: function() {
        const donors = this.getDonors();
        const stats = {};
        
        donors.forEach(donor => {
            if (!stats[donor.blood_type]) {
                stats[donor.blood_type] = 0;
            }
            stats[donor.blood_type]++;
        });
        
        return stats;
    }
};

// Initialize database
BloodConnectDB.init();

// Export for use in other scripts
window.BloodConnectDB = BloodConnectDB;
window.showToast = showToast;
