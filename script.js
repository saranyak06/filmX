/* ========================
   FlimX - Core Logic
   ======================== */

// Movie Database
const movies = [
    {
        id: 1,
        title: "RRR",
        category: "Action",
        year: 2022,
        rating: "U/A",
        duration: "3h 7m",
        poster: "https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg",
        youtubeId: "NgBoMJy386M",
        description: "A fearless revolutionary and an officer in the British force join forces against the British Empire."
    },
    {
        id: 2,
        title: "Pushpa: The Rise",
        category: "Action",
        year: 2021,
        rating: "U/A",
        duration: "2h 59m",
        poster: "https://image.tmdb.org/t/p/w500/vK6WloyjSlALpLz4eua0YeE4hI1.jpg",
        youtubeId: "Qdx59o7j3qY",
        description: "A laborer rises in the world of red sandalwood smuggling, facing off against a corrupt cop."
    },
    {
        id: 3,
        title: "Baahubali 2",
        category: "Action",
        year: 2017,
        rating: "U/A",
        duration: "2h 47m",
        poster: "https://image.tmdb.org/t/p/w500/v7dEjOwMGxYssZdmS5gMIekvt6T.jpg",
        youtubeId: "G2HYYM48uEw",
        description: "Shiva learns about his heritage and seeks answers in the Mahishmati Kingdom."
    },
    {
        id: 4,
        title: "Salaar",
        category: "Action",
        year: 2023,
        rating: "U/A",
        duration: "2h 55m",
        poster: "https://image.tmdb.org/t/p/w500/8JQDoJzP3fNkLUYSZLaNP9IOmRw.jpg",
        youtubeId: "sCQFL0KB0vI",
        description: "Two friends-turned-foes fight for power in a violently contested kingdom."
    },
    {
        id: 5,
        title: "Interstellar",
        category: "Sci-Fi",
        year: 2014,
        rating: "U/A",
        duration: "2h 49m",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        youtubeId: "zSWdZVtXT7E",
        description: "Explorers travel through a wormhole in space to ensure humanity's survival."
    },
    {
        id: 6,
        title: "The Dark Knight",
        category: "Action",
        year: 2008,
        rating: "U/A",
        duration: "2h 32m",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        youtubeId: "EXeTwQWrcwY",
        description: "Batman must accept one of the greatest tests to fight injustice against the Joker."
    },
    {
        id: 7,
        title: "Avatar: Way of Water",
        category: "Sci-Fi",
        year: 2022,
        rating: "U/A",
        duration: "3h 12m",
        poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        youtubeId: "d9MyW72ELq0",
        description: "Jake Sully lives with his family on Pandora until a familiar threat returns."
    },
    {
        id: 8,
        title: "Manjummel Boys",
        category: "Adventure",
        year: 2024,
        rating: "U/A",
        duration: "2h 15m",
        poster: "https://image.tmdb.org/t/p/w500/tPh0OaLCxJmzE6nZnL7CXQbfgXC.jpg",
        youtubeId: "AkfFdQwLxKg",
        description: "Friends embark on a daring rescue mission in a mysterious pit."
    },
    {
        id: 9,
        title: "Vikram",
        category: "Action",
        year: 2022,
        rating: "U/A",
        duration: "2h 55m",
        poster: "https://image.tmdb.org/t/p/w500/yYLUMZtZK5lOhUBDsNBfT2ZCmK6.jpg",
        youtubeId: "OKBMCL-frPU",
        description: "A black ops team tracks down a gang of masked murderers."
    },
    {
        id: 10,
        title: "Jawan",
        category: "Action",
        year: 2023,
        rating: "U/A",
        duration: "2h 50m",
        poster: "https://image.tmdb.org/t/p/w500/xT9Y8xDQGOCHECAbsAbELb2AQZ1.jpg",
        youtubeId: "CEEjq4YNA_g",
        description: "A man's emotional journey to rectify the wrongs in society."
    }
];

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    renderAllRows();
    initModal();
    initTheme();
});

// Navbar Scroll Effect
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Render Movie Rows
function renderAllRows() {
    const categories = ['Trending Now', 'Action Hits', 'Sci-Fi Specials', 'Recommended'];
    const container = document.getElementById('rows-container');

    // Clear and render
    container.innerHTML = '';

    categories.forEach((cat, index) => {
        const row = document.createElement('section');
        row.className = 'movie-row';

        // Pick some movies for this row
        let shuffled = [...movies].sort(() => 0.5 - Math.random());
        let rowMovies = shuffled.slice(0, 5);

        row.innerHTML = `
            <div class="row-header">
                <h2 class="row-title">${cat}</h2>
            </div>
            <div class="movie-grid">
                ${rowMovies.map(movie => createMovieHTML(movie)).join('')}
            </div>
        `;
        container.appendChild(row);
    });
}

// Create Movie HTML
function createMovieHTML(movie) {
    return `
        <div class="movie-card" onclick="playVideo('${movie.youtubeId}')">
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
            <div class="card-play-icon">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <div class="card-overlay">
                <h3 class="card-title">${movie.title}</h3>
                <div class="card-info">
                    <span>${movie.year}</span>
                    <span>${movie.rating}</span>
                </div>
            </div>
        </div>
    `;
}

// Video Modal Logic
function initModal() {
    const modal = document.getElementById('video-modal');
    const closeBtn = document.getElementById('modal-close');

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.getElementById('player-iframe').src = '';
        document.body.style.overflow = 'auto';
    });

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBtn.click();
        }
    });
}

function playVideo(youtubeId) {
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('player-iframe');

    iframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&modestbranding=1&rel=0`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Theme Toggle
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update icon if needed (optional)
        themeBtn.innerHTML = newTheme === 'dark' ? '🌙' : '☀️';
    });

    themeBtn.innerHTML = savedTheme === 'dark' ? '🌙' : '☀️';
}

// Search Logic (Simple)
const searchBtn = document.querySelector('.fa-search');
if (searchBtn) {
    searchBtn.parentElement.addEventListener('click', () => {
        const query = prompt("Search for movies...");
        if (query) {
            const filtered = movies.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
            if (filtered.length > 0) {
                renderSearchResults(filtered, query);
            } else {
                alert("No results found for: " + query);
            }
        }
    });
}

function renderSearchResults(results, query) {
    const container = document.getElementById('rows-container');
    container.innerHTML = `
        <section class="movie-row">
            <div class="row-header">
                <h2 class="row-title">Search Results for: "${query}"</h2>
                <button onclick="renderAllRows()" class="btn btn-more" style="font-size: 0.8rem">Clear Search</button>
            </div>
            <div class="movie-grid">
                ${results.map(movie => createMovieHTML(movie)).join('')}
            </div>
        </section>
    `;
    window.scrollTo({ top: 500, behavior: 'smooth' });
}
