// Dashboard functionality
class Dashboard {
    constructor() {
        this.currentSection = 'home';
        this.init();
    }

    init() {
        // Initialize Lucide icons
        lucide.createIcons();

        // Setup event listeners
        this.setupEventListeners();

        // Start date/time updater
        this.startDateTimeUpdater();
    }

    setupEventListeners() {

        // Mobile menu toggle
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const overlay = document.getElementById('sidebar-overlay');

        if (mobileMenuButton) {
            mobileMenuButton.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }

        // Close mobile menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 1024) {
                this.closeMobileMenu();
            }
        });
    }

    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');

        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }

    closeMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');

        sidebar.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
    }

    setActiveNavItem(activeItem) {
        // Remove active class from all items
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to clicked item
        activeItem.classList.add('active');
    }

    // ✅ New method: updates the date and time everywhere
    startDateTimeUpdater() {
        const dateTimeEl = document.getElementById("date-time");

        if (!dateTimeEl) return; // safety check

        const update = () => {
            dateTimeEl.textContent =
                new Date().toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }) + " " +
                new Date().toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                });
        };

        update();               // run once immediately
        setInterval(update, 1000); // update every second
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new Dashboard();
});
