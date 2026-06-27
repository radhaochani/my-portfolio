// Tab Switching Functionality
function switchTab(tabId) {
    // 1. Sare contents se 'active-tab' class remove karo
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active-tab');
    });

    // 2. Sirf clicked section ko show karo
    const activeSection = document.getElementById(tabId);
    if(activeSection) {
        activeSection.classList.add('active-tab');
    }

    // 3. Navbar links ki active design manage karo
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if(item.getAttribute('onclick').includes(tabId)) {
            item.classList.add('active');
        }
    });
}

// Light / Dark Theme Toggler Logic
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.querySelector('#theme-toggle i');
    
    body.classList.toggle('light-theme');
    
    if(body.classList.contains('light-theme')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}