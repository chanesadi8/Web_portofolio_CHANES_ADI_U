   document.addEventListener('DOMContentLoaded', () => {
            // --- 1. Navbar Glassmorphism saat Scroll ---
            const navbar = document.getElementById('navbar');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 20) {
                    navbar.classList.add('glass', 'shadow-sm');
                } else {
                    navbar.classList.remove('glass', 'shadow-sm');
                }
            });

            // --- 2. Menu Hamburger ---
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');
            
            mobileBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });

            // --- 3. Sistem Dark Mode ---
            const htmlTag = document.documentElement;
            const toggleDesktop = document.getElementById('theme-toggle');
            const toggleMobile = document.getElementById('theme-toggle-mobile');
            const iconDesktop = document.getElementById('theme-icon');
            const iconMobile = document.getElementById('theme-icon-mobile');

            function updateIcons(isDark) {
                if(isDark) {
                    iconDesktop.classList.replace('fa-moon', 'fa-sun');
                    iconMobile.classList.replace('fa-moon', 'fa-sun');
                } else {
                    iconDesktop.classList.replace('fa-sun', 'fa-moon');
                    iconMobile.classList.replace('fa-sun', 'fa-moon');
                }
            }

            if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                htmlTag.classList.add('dark');
                updateIcons(true);
            } else {
                htmlTag.classList.remove('dark');
                updateIcons(false);
            }

            function toggleTheme() {
                if (htmlTag.classList.contains('dark')) {
                    htmlTag.classList.remove('dark');
                    localStorage.setItem('theme', 'light');
                    updateIcons(false);
                } else {
                    htmlTag.classList.add('dark');
                    localStorage.setItem('theme', 'dark');
                    updateIcons(true);
                }
            }

            toggleDesktop.addEventListener('click', toggleTheme);
            toggleMobile.addEventListener('click', toggleTheme);

            // --- 4. Logika Slider / Carousel Proyek ---
            const slider = document.getElementById('slider');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const dots = document.querySelectorAll('.indicator-dot');
            let currentIndex = 0;
            const totalSlides = 3;

            function updateSlider() {
                slider.style.transform = `translateX(-${currentIndex * 100}%)`;
                
                dots.forEach((dot, index) => {
                    if (index === currentIndex) {
                        dot.classList.remove('bg-slate-300', 'dark:bg-slate-600');
                        dot.classList.add('bg-primary');
                    } else {
                        dot.classList.add('bg-slate-300', 'dark:bg-slate-600');
                        dot.classList.remove('bg-primary');
                    }
                });
            }

            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === totalSlides - 1) ? 0 : currentIndex + 1;
                updateSlider();
            });

            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex === 0) ? totalSlides - 1 : currentIndex - 1;
                updateSlider();
            });

            dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    currentIndex = parseInt(e.target.getAttribute('data-index'));
                    updateSlider();
                });
            });
        });