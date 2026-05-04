// Hero Parallax Effect
const heroBg = document.querySelector('.hero-bg');
const missionSection = document.querySelector('.mission');

window.addEventListener('scroll', () => {
    if (heroBg) {
        const scroll = window.scrollY;
        // Move bg at half speed
        heroBg.style.transform = `translateY(${scroll * 0.5}px)`;
    }
});

// Mission Reveal Effect
let particleSystem;
if (missionSection) {
    const canvas = document.querySelector('.mission-particles');
    
    missionSection.addEventListener('mousemove', (e) => {
        const rect = missionSection.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        missionSection.style.setProperty('--mouse-x', `${x}px`);
        missionSection.style.setProperty('--mouse-y', `${y}px`);
        
        if (particleSystem) {
            particleSystem.mouse.x = x;
            particleSystem.mouse.y = y;
        }
    });

    // Particle System Class
    class ParticleSystem {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.particles = [];
            this.mouse = { x: -1000, y: -1000 };
            this.resize();
            this.init();
            this.animate();
            window.addEventListener('resize', () => this.resize());
        }

        resize() {
            this.canvas.width = this.canvas.offsetWidth;
            this.canvas.height = this.canvas.offsetHeight;
        }

        init() {
            this.particles = [];
            // Extreme density
            const count = (this.canvas.width * this.canvas.height) / 1500;
            for (let i = 0; i < count; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    baseX: 0,
                    baseY: 0,
                    size: Math.random() * 0.8 + 0.3, // Even smaller particles
                    vx: 0,
                    vy: 0
                });
                this.particles[i].baseX = this.particles[i].x;
                this.particles[i].baseY = this.particles[i].y;
            }
        }

        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach(p => {
                // Calculation for pushing particles
                let dx = this.mouse.x - p.x;
                let dy = this.mouse.y - p.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let maxDistance = 550; // Increased radius to match reveal
                let force = (maxDistance - distance) / maxDistance;
                
                if (distance < maxDistance) {
                    p.vx -= forceDirectionX * force * 3.5;
                    p.vy -= forceDirectionY * force * 3.5;
                }
                
                // Keep particles in bounds roughly
                if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;



                // Return to base position
                p.vx += (p.baseX - p.x) * 0.05;
                p.vy += (p.baseY - p.y) * 0.05;

                // Friction
                p.vx *= 0.9;
                p.vy *= 0.9;

                p.x += p.vx;
                p.y += p.vy;

                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            });

            requestAnimationFrame(() => this.animate());
        }
    }

    particleSystem = new ParticleSystem(canvas);
}


// Accordion Logic
const accordionRows = document.querySelectorAll('.service-row');

accordionRows.forEach(row => {
    row.addEventListener('click', () => {
        // Remove active class from all other rows
        accordionRows.forEach(r => {
            if (r !== row) {
                r.classList.remove('active');
            }
        });

        // Toggle active class on clicked row
        row.classList.toggle('active');
    });
});

// Header scroll effect - transforms to hamburger after hero
const header = document.querySelector('header');
const menuToggle = document.querySelector('.menu-toggle');

window.addEventListener('scroll', () => {
    // Transform when scrolling past 80% of the viewport height (hero height)
    if (window.scrollY > window.innerHeight * 0.8) {
        document.body.classList.add('scrolled');
    } else {
        document.body.classList.remove('scrolled');
        document.body.classList.remove('menu-open'); 
    }
});

// Menu Toggle Logic
menuToggle.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
});


// Projects Slider Logic
const sliderWrapper = document.querySelector('.projects-wrapper');
const navDots = document.querySelectorAll('.nav-dot');
let currentProject = 0;
const totalProjects = 5;

function updateSlider(index) {
    if (index < 0) index = totalProjects - 1;
    if (index >= totalProjects) index = 0;
    
    currentProject = index;
    
    // Move wrapper
    sliderWrapper.style.transform = `translateX(-${currentProject * 100}%)`;
    
    // Update dots
    navDots.forEach(dot => dot.classList.remove('active'));
    navDots[currentProject].classList.add('active');
}

// Click events for dots
navDots.forEach(dot => {
    dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        updateSlider(index);
    });
});

// Auto-play (Optional but nice)
setInterval(() => {
    updateSlider(currentProject + 1);
}, 8000); // 8 seconds per slide


// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
    });
});

// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});
