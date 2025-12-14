// Audio Player Functionality
class AudioPlayer {
    constructor() {
        this.audio = document.getElementById('projectAudio');
        this.playBtn = document.getElementById('playBtn');
        this.progress = document.getElementById('progress');
        this.currentTimeEl = document.getElementById('currentTime');
        this.durationEl = document.getElementById('duration');
        
        this.isPlaying = false;
        this.init();
    }
    
    init() {
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.setDuration());
        this.progress.parentElement.addEventListener('click', (e) => this.setTime(e));
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.togglePlay();
            }
        });
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.audio.pause();
            this.playBtn.querySelector('.pause-icon').style.display = 'none';
            this.playBtn.querySelector('.play-icon').style.display = 'block';
        } else {
            this.audio.play();
            this.playBtn.querySelector('.play-icon').style.display = 'none';
            this.playBtn.querySelector('.pause-icon').style.display = 'block';
        }
        this.isPlaying = !this.isPlaying;
    }
    
    updateProgress() {
        const progressPercent = (this.audio.currentTime / this.audio.duration) * 100;
        this.progress.style.width = `${progressPercent}%`;
        this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
    }
    
    setDuration() {
        this.durationEl.textContent = this.formatTime(this.audio.duration);
    }
    
    setTime(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        this.audio.currentTime = pos * this.audio.duration;
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

// Initialize audio player
document.addEventListener('DOMContentLoaded', () => {
    new AudioPlayer();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    });
    
    document.querySelectorAll('.content-card').forEach(card => {
        observer.observe(card);
    });
});
