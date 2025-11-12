    const CORRECT_PASSWORD = '2328';
    
    let enteredPassword = '';
    let activeSection = null;

    // DOM Elements
    const designBar = document.getElementById('designBar')
    const loginSection = document.getElementById('loginSection');
    const hbGreetings = document.getElementById('hbGreetings');
    const mainContent = document.getElementById('mainContent');
    const passwordDisplay = document.getElementById('passwordDisplay');
    const errorMessage = document.getElementById('errorMessage');
    const numButtons = document.querySelectorAll('.num-btn');
    const clearBtn = document.getElementById('clearBtn');
    const submitBtn = document.getElementById('submitBtn');
    const menuButtons = document.querySelectorAll('.menu-btn');
    const collectBtn = document.getElementById('collectBtn');
    const previewImage = document.getElementById('previewImage');
    const readBtn = document.getElementById('readBtn');
    const letterText = document.getElementById('letterText');
    const backgroundMusic = new Audio('Images/YungKaiBlue.mp3');
    const tapefilms = [
        'Images/tapefilm1.png',
        'Images/tapefilm2.png',
        'Images/tapefilm3.png',
        'Images/tapefilm4.png'
    ];

    backgroundMusic.loop = true;
    backgroundMusic.volume = 1.0;

    let galleryExpanded = false;

    // Collect button event
    collectBtn.addEventListener('click', () => {
        if (!galleryExpanded) {
            // Open gallery
            galleryExpanded = true;
            
            backgroundMusic.play().catch(error => {
                console.log('Audio playback failed:', error);
            });


            // Create overlay
            const overlay = document.createElement('div');
            overlay.id = 'galleryOverlay';
            overlay.className = 'gallery-overlay';
            
            // Create gallery container
            const galleryContainer = document.createElement('div');
            galleryContainer.id = 'tapefilmGallery';
            galleryContainer.className = 'tapefilm-gallery';
            
            // Create close button
            const closeBtn = document.createElement('button');
            closeBtn.className = 'gallery-close-btn';
            closeBtn.innerHTML = '✕';
            closeBtn.onclick = closeGallery;
            
            // Create scroll container
            const scrollContainer = document.createElement('div');
            scrollContainer.className = 'tapefilm-scroll-container';
            
            // Add all tapefilm images
            tapefilms.forEach((filmSrc, index) => {
                const filmWrapper = document.createElement('div');
                filmWrapper.className = 'tapefilm-wrapper';
                
                const filmImg = document.createElement('img');
                filmImg.src = filmSrc;
                filmImg.className = 'tapefilm-image';
                filmImg.alt = `Tapefilm ${index + 1}`;
                
                filmWrapper.appendChild(filmImg);
                scrollContainer.appendChild(filmWrapper);
            });
            
            // Assemble gallery
            galleryContainer.appendChild(closeBtn);
            galleryContainer.appendChild(scrollContainer);
            overlay.appendChild(galleryContainer);
            document.body.appendChild(overlay);
            
            // Trigger animation
            setTimeout(() => {
                overlay.classList.add('active');
                galleryContainer.classList.add('active');
            }, 10);
            
            // Close on overlay click
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closeGallery();
                }
            });
            
        }
    });

    const wishesData = [
        {
            image: 'Images/login-screen-pic.jpg',
            message: 'I know doing this is a little off and might make my heart ache, but I feel like I have to make your birthday a little special, even just through these messages.'
        },
        {
            image: 'Images/loginpic2.jpg',
            message: 'I hope the universe is gentler with you this time – that it listens to your quiet prayers and gives you the things you\'ve been wishing for when no one was watching.'
        },
        {
            image: 'Images/content-box3.PNG',
            message: 'I hope this year feels lighter, softer, and kinder. That you find peace in the things that once HURT, and warmth in the people who choose to stay.'
        },
        {
            image: 'Images/content-box4.PNG',
            message: 'The world owes you nothing, but I still hope it gives you everything good.'
        },
        {
            image: 'Images/content-box5.PNG',
            message: 'Please keep your head up and be a little more patient, okay?'
        }
    ];
    
    let lastWishIndex = -1;
    
    // Update the Menu button functionality section
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            const contentArea = document.getElementById(`${section}Content`);
            
            // If clicking wishes button, show random wish
            if (section === 'profile') {
                if (activeSection === section) {
                    // Collapse
                    contentArea.classList.remove('expanded');
                    btn.classList.remove('active');
                    activeSection = null;
                } else {
                    // Show random wish
                    showRandomWish();
                    
                    // Collapse all sections
                    document.querySelectorAll('.content-area, .content-area-wishes').forEach(area => {
                        area.classList.remove('expanded');
                    });
                    document.querySelectorAll('.menu-btn').forEach(button => {
                        button.classList.remove('active');
                    });
                    
                    // Expand wishes section
                    contentArea.classList.add('expanded');
                    btn.classList.add('active');
                    activeSection = section;
                }
            } else {
                // Regular behavior for other buttons
                if (activeSection === section) {
                    contentArea.classList.remove('expanded');
                    btn.classList.remove('active');
                    activeSection = null;
                } else {
                    document.querySelectorAll('.content-area, .content-area-wishes').forEach(area => {
                        area.classList.remove('expanded');
                    });
                    document.querySelectorAll('.menu-btn').forEach(button => {
                        button.classList.remove('active');
                    });
                    
                    contentArea.classList.add('expanded');
                    btn.classList.add('active');
                    activeSection = section;
                }
            }
        });
    });
    
    function showRandomWish() {
        // Get random index different from last one
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * wishesData.length);
        } while (randomIndex === lastWishIndex && wishesData.length > 1);
        
        lastWishIndex = randomIndex;
        
        const wish = wishesData[randomIndex];
        const wishContainer = document.getElementById('profileContent');
        
        // Clear and update content
        wishContainer.innerHTML = `
            <img class="content-img" src="${wish.image}" alt="Wish image">
            <div class="content-box-wishes">
                <p>${wish.message}</p>
            </div>
        `;
    }

    function closeGallery() {
        const overlay = document.getElementById('galleryOverlay');
        const gallery = document.getElementById('tapefilmGallery');
        
        if (overlay && gallery) {
            backgroundMusic.pause();
            backgroundMusic.currentTime = 0;
            overlay.classList.remove('active');
            gallery.classList.remove('active');
            
            setTimeout(() => {
                overlay.remove();
                galleryExpanded = false;
            }, 300);
        }
    }

    document.addEventListener('keydown', (e) => {
        if (galleryExpanded && e.key === 'Escape') {
            closeGallery();
        }
    });

    numButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const num = btn.dataset.num;
            enteredPassword += num;
            updatePasswordDisplay();
            errorMessage.textContent = '';
        });
    });

    clearBtn.addEventListener('click', () => {
        enteredPassword = '';
        updatePasswordDisplay();
        errorMessage.textContent = '';
    });

    submitBtn.addEventListener('click', () => {
        if (enteredPassword === CORRECT_PASSWORD) {
            loginSection.classList.add('hidden');
            designBar.classList.add('hidden');
            mainContent.classList.add('active');
            hbGreetings.classList.add('active');
        } else {
            errorMessage.textContent = 'Incorrect password. Try again!';
            enteredPassword = '';
            updatePasswordDisplay();
        }
    });

    function updatePasswordDisplay() {
        passwordDisplay.textContent = '•'.repeat(enteredPassword.length);
    }

    readBtn.addEventListener('click', () => {
        letterText.classList.add('visible');
        readBtn.classList.add('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.menu-btn') && !e.target.closest('.content-area') && !e.target.closest('.content-area-wishes')) {
            document.querySelectorAll('.content-area, .content-area-wishes').forEach(area => {
                area.classList.remove('expanded');
            });
            document.querySelectorAll('.menu-btn').forEach(button => {
                button.classList.remove('active');
            });
            activeSection = null;
        }
    });