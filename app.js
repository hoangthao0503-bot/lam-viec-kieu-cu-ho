import episodes from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const episodeListEl = document.getElementById('episodeList');
    const contentAreaEl = document.getElementById('contentArea');

    // Initialize sidebar
    function renderSidebar() {
        episodeListEl.innerHTML = '';
        episodes.forEach((ep, index) => {
            const item = document.createElement('div');
            item.className = 'episode-item';
            if (index === 0) item.classList.add('active');
            
            // Extract a shorter title for sidebar
            const shortTitle = ep.title.split(': ')[1] || ep.title;
            const epNum = ep.title.split(': ')[0] || `Tập ${index + 1}`;

            item.innerHTML = `
                <span class="ep-id">${epNum}</span>
                <span class="ep-title">${shortTitle}</span>
            `;
            
            item.addEventListener('click', () => {
                // Remove active class from all
                document.querySelectorAll('.episode-item').forEach(el => el.classList.remove('active'));
                item.classList.add('active');
                renderContent(ep);
            });

            episodeListEl.appendChild(item);
        });
    }

    // Render main content
    function renderContent(episode) {
        // Trigger fade animation by removing and re-adding class
        contentAreaEl.style.animation = 'none';
        contentAreaEl.offsetHeight; // trigger reflow
        contentAreaEl.style.animation = 'fadeIn 0.6s ease-out forwards';

        contentAreaEl.innerHTML = `
            <div class="episode-header">
                <h2>${episode.title}</h2>
            </div>

            <div class="hero-image-container">
                <img src="${episode.image}" alt="Illustration for ${episode.title}" class="hero-image">
            </div>

            <div class="video-container">
                <iframe 
                    src="https://www.youtube.com/embed/${episode.videoId}?rel=0" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>

            <div class="content-grid">
                <div class="info-card accordion">
                    <div class="accordion-header">
                        <h3>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                            Chi Tiết Nội Dung
                        </h3>
                        <span class="icon">+</span>
                    </div>
                    <div class="accordion-content">
                        <div class="accordion-inner">
                            ${episode.detail}
                        </div>
                    </div>
                </div>

                <div class="info-card accordion">
                    <div class="accordion-header">
                        <h3>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                            Phân Tích & Đánh Giá
                        </h3>
                        <span class="icon">+</span>
                    </div>
                    <div class="accordion-content">
                        <div class="accordion-inner">
                            ${episode.analysis}
                        </div>
                    </div>
                </div>

                <div class="info-card lessons accordion">
                    <div class="accordion-header">
                        <h3>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                            Bài Học Thực Tế
                        </h3>
                        <span class="icon">+</span>
                    </div>
                    <div class="accordion-content">
                        <div class="accordion-inner">
                            ${episode.lesson}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Setup accordion logic
        const accordions = contentAreaEl.querySelectorAll('.accordion');
        accordions.forEach(acc => {
            const header = acc.querySelector('.accordion-header');
            header.addEventListener('click', () => {
                acc.classList.toggle('active');
            });
        });

        // Scroll to top
        document.querySelector('.main-content').scrollTo(0, 0);
    }

    // Initial render
    if (episodes.length > 0) {
        renderSidebar();
        renderContent(episodes[0]);
    }
});
