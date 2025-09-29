// js/index.js
document.addEventListener("DOMContentLoaded", () => {
  // Splash screen
  setTimeout(() => {
    document.getElementById("splash-screen").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("splash-screen").style.display = "none";
    }, 500);
  }, 1000);

  // Tab switching
  const tabButtons = document.querySelectorAll(".tab-button");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      tabButtons.forEach(btn => btn.classList.remove("active"));
      tabContents.forEach(tab => tab.classList.remove("active"));

      button.classList.add("active");
      document.getElementById(button.dataset.tab).classList.add("active");
    });
  });

  // Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeIcon.classList.toggle("fa-moon");
    themeIcon.classList.toggle("fa-sun");
  });
});






// building cards
// Load building cards dynamically
fetch('data/buildings.json')
  .then(response => response.json())
  .then(buildings => {
    const gallery = document.getElementById('building-gallery');
    buildings.forEach(building => {
      const card = document.createElement('div');
      card.className = 'building-card';
      card.innerHTML = `
        <img src="assets/Images/${building.image}" alt="${building.name}">
        <p><strong>${building.name}</strong></p>
        <p style="font-size: 12px; color: #6b7280;">${building.description}</p>
      `;
      gallery.appendChild(card);
    });
  });













  













  




// Theme functionality
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleSwitch = document.getElementById('theme-toggle-switch');
    const body = document.getElementById('app-body');
    const storedTheme = localStorage.getItem('nekede-smartnav-theme');

    // Set initial theme from localStorage or default to light
    if (storedTheme === 'dark' || (!storedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        activateDarkMode();
    } else {
        activateLightMode();
    }

    // Toggle theme when button is clicked
    themeToggleBtn.addEventListener('click', toggleTheme);
    themeToggleSwitch.addEventListener('change', toggleTheme);

    function toggleTheme() {
        if (body.classList.contains('dark')) {
            activateLightMode();
        } else {
            activateDarkMode();
        }
    }

    function activateDarkMode() {
        body.classList.add('dark');
        body.classList.add('bg-gray-900', 'text-white');
        body.classList.remove('bg-gray-100', 'text-gray-900');
        themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggleSwitch.checked = true;
        localStorage.setItem('nekede-smartnav-theme', 'dark');
    }

    function activateLightMode() {
        body.classList.remove('dark');
        body.classList.remove('bg-gray-900', 'text-white');
        body.classList.add('bg-gray-100', 'text-gray-900');
        themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggleSwitch.checked = false;
        localStorage.setItem('nekede-smartnav-theme', 'light');
    }
}

// Form handling
function initForms() {
    const suggestionForm = document.getElementById('suggestion-form');
    const submissionSuccess = document.getElementById('submission-success');

    suggestionForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const topic = document.getElementById('suggestion-topic').value.trim();
        const category = document.getElementById('suggestion-category').value;
        const message = document.getElementById('suggestion-message').value.trim();

        // Simple form validation
        if (!topic || !category || !message) {
            alert('Please fill in all fields.');
            return;
        }

        // Simulate form submission
        // In the real app, this would send data to the backend
        suggestionForm.reset();
        submissionSuccess.classList.remove('hidden');

        // Hide success message after 5 seconds
        setTimeout(() => {
            submissionSuccess.classList.add('hidden');
        }, 5000);
    });

    // Handle notices refresh button
    const refreshNoticesBtn = document.getElementById('refresh-notices');
    refreshNoticesBtn.addEventListener('click', () => {
        const noticesContainer = document.getElementById('notices-list');

        // Add loading effect
        refreshNoticesBtn.classList.add('animate-spin');

        // Simulate refresh delay
        setTimeout(() => {
            refreshNoticesBtn.classList.remove('animate-spin');

            // Add a new notice
            const newNotice = document.createElement('div');
            newNotice.className = 'border border-gray-200 dark:border-gray-700 rounded-lg p-3 slide-in';
            newNotice.innerHTML = `
    <div class="flex justify-between mb-2">
      <span class="text-purple-600 dark:text-purple-400 font-semibold">UPDATE</span>
      <span class="text-xs text-gray-500 dark:text-gray-400">Just now</span>
    </div>
    <h3 class="font-medium">Wi-Fi Maintenance Notice</h3>
    <p class="text-sm text-gray-600 dark:text-gray-400">Campus Wi-Fi will undergo maintenance tonight from 11PM to 2AM. Expect intermittent connectivity.</p>
  `;

            // Insert at the top of the list
            noticesContainer.insertBefore(newNotice, noticesContainer.firstChild);
        }, 1500);
    });
}