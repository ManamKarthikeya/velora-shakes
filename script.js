document.addEventListener('DOMContentLoaded', () => {
    // GSAP Entrance Animations (Syncing with the video start)
    
    // Animate the Logo (Starts exactly at 1.0s, matching the main heading bounce)
    gsap.fromTo('.logo', 
        { scale: 0.5, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.5, ease: 'elastic.out(1, 0.4)', delay: 1.0 }
    );

    // Animate the Main Heading (Starts exactly at 1.0s)
    gsap.fromTo('.main-heading', 
        { scale: 0.5, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.5, ease: 'elastic.out(1, 0.4)', delay: 1.0 }
    );
    
    // Animate the Tilted Banner
    gsap.fromTo('.hero .banner-wrapper', 
        { scale: 0.5, opacity: 0, rotation: -10 }, 
        { scale: 1, opacity: 1, rotation: -2, duration: 1.5, ease: 'elastic.out(1, 0.5)', delay: 1.2 }
    );

    // Fade in and slide up the description
    gsap.fromTo('.description', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.6 }
    );

    // Pop in the CTA button
    gsap.fromTo('.cta-button', 
        { scale: 0.5, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.4)', delay: 1.8 }
    );

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 2 (Fuel Up)
    // -----------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Helper: Split text into words for a premium word-by-word reveal
    document.querySelectorAll('.fuel-heading .line').forEach(el => {
        const text = el.innerText.trim();
        el.innerHTML = '';
        text.split(' ').forEach(word => {
            const span = document.createElement('span');
            span.className = 'word';
            span.style.display = 'inline-block';
            span.innerHTML = word + '&nbsp;';
            el.appendChild(span);
        });
    });

    // Animate the text words flying up and tilting into place in a wave
    gsap.from('.fuel-heading .line .word', {
        scrollTrigger: {
            trigger: '.fuel-up-section',
            start: 'top 80%', 
            toggleActions: 'play reverse play reverse'
        },
        y: 80,
        opacity: 0,
        rotationZ: 8,
        duration: 1.2,
        stagger: 0.04,
        ease: 'power4.out'
    });

    // Dynamic snap-in for the yellow banner
    gsap.from('.fuel-up-section .banner-wrapper', {
        scrollTrigger: {
            trigger: '.fuel-up-section',
            start: 'top 75%',
            toggleActions: 'play reverse play reverse'
        },
        scale: 0.3,
        x: -50,
        opacity: 0,
        rotation: 20,
        duration: 1.5,
        ease: 'back.out(2)',
        delay: 0.2
    });

    // Slide up the description text
    gsap.from('.fuel-description', {
        scrollTrigger: {
            trigger: '.fuel-up-section',
            start: 'top 80%',
            toggleActions: 'play reverse play reverse'
        },
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Parallax/Turn effect for the background video as you scroll
    gsap.to('.bg-video', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
        },
        rotation: 4,     
        xPercent: 5,     
        ease: 'none'
    });

    // Scrub the faded (grey) text to white word-by-word as the user scrolls!
    gsap.to('.fuel-heading .faded .word', {
        scrollTrigger: {
            trigger: '.fuel-up-section',
            start: 'top 40%', 
            end: 'top 10%',   
            scrub: 1          
        },
        color: '#fdfbf7', 
        stagger: 0.1      
    });

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 3 (Horizontal Flavors)
    // -----------------------------------------------------
    
    // Modern, sliding-from-left entrance animation for the text
    gsap.from('.flavors-heading .line, .flavors-heading .banner-wrapper', {
        scrollTrigger: {
            trigger: '.flavors-section',
            start: 'top 80%',
            toggleActions: 'play reverse play reverse'
        },
        x: -80,
        opacity: 0,
        rotationZ: -2, // Slight tilt as it slides in for a modern dynamic feel
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    });
    
    // We need to calculate how far to scroll the container horizontally.
    let getScrollAmount = () => {
        let flavorsWrapper = document.querySelector('.flavors-wrapper');
        return -(flavorsWrapper.scrollWidth - window.innerWidth);
    };

    const tween = gsap.to('.flavors-wrapper', {
        x: getScrollAmount,
        ease: "none"
    });

    ScrollTrigger.create({
        trigger: ".flavors-section",
        start: "top top",
        end: () => `+=${getScrollAmount() * -1}`, // The scroll distance equals the width we need to move
        pin: true,
        animation: tween,
        scrub: 1,
        invalidateOnRefresh: true // Recalculates if the user resizes the window
    });

    // Subtle entrance animation for the cards as they come into view
    gsap.from('.flavor-card', {
        scrollTrigger: {
            trigger: ".flavors-section",
            start: "top top",
            end: () => `+=${getScrollAmount() * -1}`,
            scrub: 1
        },
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"
    });

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 4 (Body Good)
    // -----------------------------------------------------

    // Subtle parallax drip effect (moves down slightly as you enter)
    gsap.from('.liquid-drip', {
        scrollTrigger: {
            trigger: '.body-good-section',
            start: 'top bottom',
            end: 'top top',
            scrub: 1
        },
        yPercent: -20,
        ease: 'none'
    });

    // Left text slide in (matching Section 3)
    gsap.from('.body-heading .line, .body-heading .banner-wrapper', {
        scrollTrigger: {
            trigger: '.body-good-section',
            start: 'top 75%',
            toggleActions: 'play reverse play reverse'
        },
        x: -80,
        opacity: 0,
        rotationZ: -2,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    });

    // Background image fade and subtle scale-in
    gsap.from('.body-good-bg', {
        scrollTrigger: {
            trigger: '.body-good-section',
            start: 'top 75%',
            toggleActions: 'play reverse play reverse'
        },
        scale: 1.1,
        opacity: 0,
        duration: 2,
        ease: 'power2.out',
        delay: 0.1
    });

    // Right text slide in
    gsap.from('.nutrients-desc', {
        scrollTrigger: {
            trigger: '.body-good-section',
            start: 'top 75%',
            toggleActions: 'play reverse play reverse'
        },
        x: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.4
    });

    // Bottom nutrition pill bar slide up
    gsap.from('.nutrition-bar', {
        scrollTrigger: {
            trigger: '.body-good-section',
            start: 'top 60%',
            toggleActions: 'play reverse play reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.5
    });

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 5 (Advantages)
    // -----------------------------------------------------

    // Banners sliding in from opposite sides tied to scroll scrub
    gsap.from('.banner-1', {
        scrollTrigger: {
            trigger: '.advantages-section',
            start: 'top bottom',
            end: 'center center',
            scrub: 1
        },
        x: '-50vw',
        rotationZ: -10,
        ease: 'none'
    });

    gsap.from('.banner-2', {
        scrollTrigger: {
            trigger: '.advantages-section',
            start: 'top bottom',
            end: 'center center',
            scrub: 1
        },
        x: '50vw',
        rotationZ: 10,
        ease: 'none'
    });

    gsap.from('.banner-3', {
        scrollTrigger: {
            trigger: '.advantages-section',
            start: 'top bottom',
            end: 'center center',
            scrub: 1
        },
        x: '-50vw',
        rotationZ: -10,
        ease: 'none'
    });

    gsap.from('.banner-4', {
        scrollTrigger: {
            trigger: '.advantages-section',
            start: 'top bottom',
            end: 'center center',
            scrub: 1
        },
        x: '50vw',
        rotationZ: 10,
        ease: 'none'
    });

    // Top and bottom text fade in
    gsap.from('.adv-top-text p, .adv-bottom-text p', {
        scrollTrigger: {
            trigger: '.advantages-section',
            start: 'top 70%',
            toggleActions: 'play reverse play reverse'
        },
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 6 (Video Reveal)
    // -----------------------------------------------------

    const videoRevealTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.video-reveal-section',
            start: 'top top',    
            end: '+=150%',       // Scroll duration is 1.5x screen height to make it feel long and deliberate
            pin: true,           
            scrub: 1             // Smooth scrub
        }
    });

    // Expand the circular mask to reveal the full video
    videoRevealTl.to('.video-reveal-wrapper', {
        clipPath: 'circle(150vw at 50% 50%)', 
        webkitClipPath: 'circle(150vw at 50% 50%)',
        ease: 'power2.inOut'
    }, 0);

    // Fade out and scale up the play button text overlay
    videoRevealTl.to('.play-button-overlay', {
        opacity: 0,
        scale: 2,
        ease: 'power2.inOut'
    }, 0);

    // -----------------------------------------------------
    // ScrollTrigger Animations for Section 7 (Footer)
    // -----------------------------------------------------

    gsap.from('.chug-text', {
        scrollTrigger: {
            trigger: '.footer-section',
            start: 'top 80%',
            toggleActions: 'play reverse play reverse'
        },
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 1.5,
        ease: 'power3.out'
    });

    gsap.from('.social-icon', {
        scrollTrigger: {
            trigger: '.footer-section',
            start: 'top 60%',
            toggleActions: 'play reverse play reverse'
        },
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.5)'
    });

    gsap.from('.footer-col, .footer-right', {
        scrollTrigger: {
            trigger: '.footer-content',
            start: 'top 90%',
            toggleActions: 'play reverse play reverse'
        },
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.footer-bottom', {
        scrollTrigger: {
            trigger: '.footer-section',
            start: 'bottom bottom',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });

    // Play splash video exactly once when the footer comes into view
    ScrollTrigger.create({
        trigger: '.footer-section',
        start: 'top 60%',
        onEnter: () => {
            const splashVideo = document.getElementById('splash-video');
            if (splashVideo) {
                // Ensure it plays from the beginning and only once
                splashVideo.play();
            }
        }
    });

});
