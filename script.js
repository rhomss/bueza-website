document.addEventListener("DOMContentLoaded", () => {
    
    const artistCards = document.querySelectorAll('.artist-media');
    // Get modal elements
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".modal .close");

// Attach click to all zoomable images
document.querySelectorAll(".zoomable").forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src; // show clicked image in modal
    });
});

// Close modal when X is clicked
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close modal when clicking outside the image
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});


    artistCards.forEach(card => {
        const video = card.querySelector('video');
        card.addEventListener('mouseenter', () => {
            video.play();
        });
        card.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0; // reset to start
        });
    });
});
    const links = document.querySelectorAll("nav a");
    const content = document.getElementById("content");
    const navLine = document.querySelector(".nav-line");
    const toggleButton = document.getElementById('darkModeToggle');
    const toggleIcon = toggleButton.querySelector('i');

    // ---------- DARK MODE ----------
    toggleButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            toggleIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            toggleIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // ---------- PAGES ----------
    const pages = {
        home: `<div class="info">
                <h1 class="home-title">Welcome to My Website</h1>
                <p>This is my personal website where you can explore my profile, interests, projects, achievements and contact information.</p>
               </div>`,

        about: `<div class="info about-container">
                <div class="about-text">
                <div class="about-img-container">
                 <img src="photo.jpg" alt="Main Photo">
                 <img src="photo2.jpg" alt="Alternate Photo"
                 class="hover-img">
                    </div>
                    <h2>About Me</h2>
                    <p><strong>Name:</strong> Romel J. Bueza Jr.</p>
                    <p><strong>Birthday:</strong> June 4, 2007</p>
                    <p><strong>Current Address:</strong> Rizal, Laguna</p>
                    <p><strong>Hometown:</strong> Pasig City, Metro Manila</p>
                    <p><strong>Course:</strong> BS Information Technology</p>
                    <p><strong>School:</strong> Laguna State Polytechnic University – San Pablo City Campus</p>
                    <p>I am a first-year BSIT student who enjoys coding, learning new technologies, and improving my skills.</p>
                </div>
                <div class="about-fun-fact">
                    <button id="moreAboutBtn">Click to know more about me</button>
                    <p id="moreAboutText" style="display:none; margin-top:12px;">
                        I’m someone who has always been curious and eager to learn, especially when it comes to coding and technology. I love discovering new things in the world of programming, experimenting with different ideas, and challenging myself to improve my skills every day. Outside of coding, one of my favorite ways to relax is with a good iced coffee—salted caramel and matcha are my go-to flavors because they perfectly balance sweetness and richness. I grew up in Pasig City, but for senior high school, I moved to Rizal, Laguna, an experience that helped me adapt to new environments and meet different kinds of people. Gaming has been a huge part of my life since 2018, particularly Mobile Legends, where I’ve spent countless hours honing my skills and even participating in several tournaments. These experiences have taught me discipline, teamwork, and perseverance. Whether it’s exploring new coding techniques, competing in games, or enjoying a perfectly brewed iced coffee, I love immersing myself in the things I’m passionate about and constantly pushing myself to grow.
                    </p>
                </div>
               </div>`,

        favorite: `<div class="favorites">
                    <h2><i class="fas fa-utensils"></i> Foods</h2>
                    <ul><li>Adobo</li><li>Shawarma</li><li>Takoyaki</li></ul>
                    <h2><i class="fas fa-gamepad"></i> Hobbies</h2>
                    <ul><li>Playing online games</li><li>Coding</li><li>Watching Movies/Series</li></ul>
                    <h2><i class="fas fa-film"></i> Movies/Series</h2>
    <div class="movies-grid">
        <a href="https://www.imdb.com/title/tt0944947/" target="_blank" class="movie-card">
            <img src="got.jpg" alt="Game of Thrones">
            <p>Game of Thrones</p>
        </a>
        <a href="https://www.imdb.com/title/tt4052886/" target="_blank" class="movie-card">
            <img src="lucifer poster.jpg" alt="Lucifer">
            <p>Lucifer</p>
        </a>
        <a href="https://www.imdb.com/title/tt2442560/" target="_blank" class="movie-card">
            <img src="pb.jpg" alt="Peaky Blinders">
            <p>Peaky Blinders</p>
        </a>
        <a href="https://www.imdb.com/title/tt6966692/" target="_blank" class="movie-card">
            <img src="gb.jpg" alt="Green Book">
            <p>Green Book</p>
        </a>
</div>
                    <h2><i class="fas fa-music"></i> Music</h2>
<ul class="music-list">
    <li>
        <iframe class="spotify-embed"
            src="https://open.spotify.com/embed/track/6VwBbL8CzPiC4QV66ay7oR"
            frameborder="0" allow="encrypted-media"></iframe>
    </li>
    <li>
        <iframe class="spotify-embed"
            src="https://open.spotify.com/embed/track/7hjkiW4k2xa7YbsoJcOBla"
            frameborder="0" allow="encrypted-media"></iframe>
    </li>
    <li>
        <iframe class="spotify-embed"
            src="https://open.spotify.com/embed/track/0Ot6e3wYVQQ1Us9PM977jE"
            frameborder="0" allow="encrypted-media"></iframe>
    </li>
    <h2 class="favorite-artist-title"><i class="fas fa-user"></i> Favorite Artist</h2>
<div class="favorite-artist">
    <div class="artist-card">
        <div class="artist-media">
            <img src="theweekend.jpg" alt="Favorite Artist">
            <video src="weeknd.mp4" muted loop></video>
        </div>
        <p>The Weeknd</p>
    </div>
</ul>

                   </div>`,

        projects: `<div class="projects-section">
                    <div class="projects-section">
    <h2 class="section-title">My Projects</h2>

    <div class="projects-grid">

        <!-- Project 1 -->
        <div class="project-card">
            <span class="status completed">Completed</span>
            <h3>Personal Portfolio Website</h3>
            <p>
                A responsive personal website showcasing my profile, projects,
                favorites, and contact information.
            </p>

            <p class="tech">HTML • CSS • JavaScript</p>

            <p class="learning">
                What I learned: DOM manipulation, page transitions, UI animations.
            </p>

            <div class="project-buttons">
                <a href="" target="_blank" class="btn">View</a>
                <a href="https://github.com/rhomss/bueza-website.git" target="_blank" class="btn outline">Source</a>
            </div>
        </div>

        <!-- Project 2 -->
        <div class="project-card">
            <span class="status completed">Completed</span>
            <h3>Research Project</h3>
            <p>
                Vehicle-Induced Wind and Vibration into Usable Power.
            </p>

            <p class="tech">Research • Data Analysis • Documentation • Experimental</p>

            <p class="learning">
                What I learned: Research methods, teamwork, technical writing.
            </p>

            <div class="project-buttons">
                <a href="research.docx" download class="btn">Download</a>
            </div>
        </div>

    </div>
</div>

                   </div>`,

        achievements: `<div class="achievements-section">
    <h2>Achievements</h2>
    <div class="achievements-container">
        <!-- Achievement 1 -->
        <div class="achievement-card">
            <img src="achv.jpg" alt="Consistent Honor Student">
            <h3>Consistent Honor Student</h3>
        </div>

        <!-- Achievement 2 -->
        <div class="achievement-card">
            <img src="mos.jpg" alt="Passed MOS Exam">
            <h3>Passed MOS Exam</h3>
        </div>

        <!-- Achievement 3 -->
        <div class="achievement-card">
            <img src="certi.jpg" alt="Completed Python Essentials 1">
            <h3>Completed Python Essentials 1</h3>

            <div id="imgModal" class="modal">
    <span class="close">&times;</span>
    <img class="modal-content" id="modalImg">
</div>

        </div>
    </div>
</div>`,

        contact: `<div class="contact">
                    <h2>Contact Info</h2>
                    <p><i class="fas fa-envelope"></i> <strong>Email:</strong> <a href="mailto:romelbueza04@gmail.com">romelbueza04@gmail.com</a></p>
                    <p><i class="fas fa-phone"></i> <strong>Phone:</strong> <a href="tel:+639063263427">+63 906-326-3427</a></p>
                    <p><strong>Social Media:</strong></p>
                    <p>
                        <a href="https://www.facebook.com/share/1DTTJwxYQi/" target="_blank"><i class="fab fa-facebook"></i> Facebook</a> |
                        <a href="https://www.tiktok.com/@rhommss?_r=1&_t=ZS-92XsK5C4NmL" target="_blank"><i class="fab fa-tiktok"></i> TikTok</a> |
                        <a href="https://www.instagram.com/rhomssssss?igsh=MXV6dWdxZzAxeWI4Zg==" target="_blank"><i class="fab fa-instagram"></i> Instagram</a>
                    </p>
                    <div class="feedback">
    <h2>Send Feedback</h2>
    <form action="https://formspree.io/f/mzdbbaov" method="POST">
        <label for="name">Name:</label><br>
        <input type="text" id="name" name="name" required><br><br>

        <label for="email">Email:</label><br>
        <input type="email" id="email" name="_replyto" required><br><br>

        <label for="message">Message:</label><br>
        <textarea id="message" name="message" rows="4" required></textarea><br><br>

        <button type="submit">Send</button>
    </form>
</div>

                   </div>`
    };

    function loadPage(page) {
    // Fade out current content
    content.classList.add("fade-out");

    // Wait for fade-out to finish before changing content
    setTimeout(() => {
        // Change content
        content.innerHTML = pages[page];
        if (page === "favorite") {
    const artistCards = document.querySelectorAll('.artist-media');
    artistCards.forEach(card => {
        const video = card.querySelector('video');
        card.addEventListener('mouseenter', () => video.play());
        card.addEventListener('mouseleave', () => {
            video.pause();
            video.currentTime = 0;
        });
    });
}


        // Set active nav link
        links.forEach(l => l.classList.remove("active"));
        const activeLink = document.querySelector(`nav a[data-page="${page}"]`);
        if (activeLink) activeLink.classList.add("active");

        // Move nav underline
        moveNavLine(activeLink);

        // Attach "More About Me" button if About page
        if (page === "about") {
            const moreBtn = document.getElementById("moreAboutBtn");
            const moreText = document.getElementById("moreAboutText");
            if (moreBtn && moreText) {
                moreBtn.addEventListener("click", () => {
                    const isHidden = moreText.style.display === "none";
                    moreText.style.display = isHidden ? "block" : "none";
                    moreBtn.textContent = isHidden ? "Show Less" : "More About Me";
                });
            }
        }
        if (page === "achievements") {
        const modal = document.getElementById("imgModal");
        const modalImg = document.getElementById("modalImg");
        const closeBtn = document.querySelector(".modal .close");

        document.querySelectorAll(".zoomable").forEach(img => {
            img.addEventListener("click", () => {
                modal.style.display = "block";
                modalImg.src = img.src;
            });
        });

        closeBtn.addEventListener("click", () => modal.style.display = "none");
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.style.display = "none";
        });
    }
        // Fade in new content
        content.classList.remove("fade-out");
    }, 300); // match roughly with CSS transition
}
        
    // ---------- NAV UNDERLINE ----------
    function moveNavLine(active) {
        if (!active) return;
        const rect = active.getBoundingClientRect();
        const navRect = active.parentElement.getBoundingClientRect();
        navLine.style.width = rect.width + "px";
        navLine.style.left = rect.left - navRect.left + "px";
    }

    // ---------- NAV LINK CLICK EVENTS ----------
    links.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            loadPage(link.dataset.page);
        });
    });

    // ---------- INITIAL LOAD ----------
    loadPage("home"); // show home immediately
    window.addEventListener('resize', () => {
        const active = document.querySelector(".navbar a.active");
        if (active) moveNavLine(active);
    });
