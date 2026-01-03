document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Logic
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));

    // 2. Typing Animation Logic
    const typingText = document.querySelector(".typing-text");
    const roles = ["Python Developer", "M.Tech Student"];
    let roleIdx = 0, charIdx = 0, isDeleting = false;

    function type() {
        const current = roles[roleIdx];
        typingText.textContent = isDeleting ? current.substring(0, charIdx--) : current.substring(0, charIdx++);
        
        let speed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIdx > current.length) {
            isDeleting = true; 
            speed = 2000; // Wait at end of string
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false; 
            roleIdx = (roleIdx + 1) % roles.length; 
            speed = 500; // Brief pause before starting new word
        }
        
        setTimeout(type, speed);
    }
    
    // Start typing effect
    type();

    // 3. Reveal on Scroll Logic (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, observerOptions);

    document.querySelectorAll(".hidden").forEach(el => observer.observe(el));
});