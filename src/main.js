import './style.css'

document.addEventListener("DOMContentLoaded", () => {
  
  // --- CINEMATIC SCROLLYTELLING MATH ---
  const climbSeq = document.getElementById('climb-sequence')
  const video = document.getElementById('climber-video')
  
  const text1 = document.getElementById('text-1')
  const text2 = document.getElementById('text-2')
  const text3 = document.getElementById('text-3')
  const text4 = document.getElementById('text-4')
  const text5 = document.getElementById('text-5')

  let ticking = false
  let p = 0; // globally accessible progress across loops
  
  // LERP Variables for buttery smooth video scrubbing
  let targetTime = 0;
  let currentTime = 0;
  let isVideoReady = false;

  if (video) {
    video.muted = true; // explicitly ensure muted for autoplay tracking
    video.pause();
    
    // Check if enough video data is loaded to safely manipulate time
    video.addEventListener('loadedmetadata', () => {
      isVideoReady = true;
    });
    // Fallback if cached
    if (video.readyState >= 2) isVideoReady = true;

    const renderLoop = () => {
      if (isVideoReady && !isNaN(video.duration)) {
        
        // INTERACTIVE SCRUBBING ANIMATION
        if (!video.paused) {
          video.pause(); 
        }
        
        // Snappy transition: high factor = fast, responsive frame catchup
        currentTime += (targetTime - currentTime) * 0.25; 
        
        // 24 FPS QUANTIZATION (Unburdens the browser decoder)
        const frameLength = 1 / 24; // the video is 24fps
        const snapTime = Math.round(currentTime / frameLength) * frameLength;
        
        // High precision frame update threshold
        if (Math.abs(snapTime - video.currentTime) > 0.01) {
          video.currentTime = snapTime;
        }
      }
      requestAnimationFrame(renderLoop);
    };
    renderLoop();
  }
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        
        // Calculate progress exactly within the 800vh container
        const rect = climbSeq.getBoundingClientRect()
        const maxScroll = rect.height - window.innerHeight
        let rawProgress = -rect.top / maxScroll
        p = Math.max(0, Math.min(1, rawProgress))

        // PARALLAX VIDEO SCRUBBING TARGET
        if (video && isVideoReady && !isNaN(video.duration) && p > 0) {
            const p1End = 0.25; 
            const p2End = 0.75; 
            
            if (p <= p1End) {
                targetTime = (p / p1End) * 2.0;
            } else if (p <= p2End) {
                const ratio = (p - p1End) / (p2End - p1End);
                targetTime = 2.0 + (ratio * 1.0);
            } else {
                const ratio = (p - p2End) / (1.0 - p2End);
                const remainder = (video.duration > 3.0) ? (video.duration - 3.0) : 0;
                targetTime = 3.0 + (ratio * remainder);
            }
            targetTime = Math.min(targetTime, video.duration - 0.01);
        }

        // TEXT FADE CHOREOGRAPHY
        if (text1) {
          text1.style.setProperty('--text-opacity', p >= 0.0 && p < 0.15 ? '1' : '0')
          text1.style.setProperty('--text-y', String(-Math.max(0, p) * 200))
        }
        if (text2) {
          text2.style.setProperty('--text-opacity', p >= 0.2 && p < 0.35 ? '1' : '0')
          text2.style.setProperty('--text-y', String(-(p - 0.2) * 200))
        }
        if (text3) {
          text3.style.setProperty('--text-opacity', p >= 0.4 && p < 0.55 ? '1' : '0')
          text3.style.setProperty('--text-y', String(-(p - 0.4) * 200))
        }
        if (text4) {
          text4.style.setProperty('--text-opacity', p >= 0.6 && p < 0.75 ? '1' : '0')
          text4.style.setProperty('--text-y', String(-(p - 0.6) * 200))
        }
        if (text5) {
          text5.style.setProperty('--text-opacity', p >= 0.8 && p <= 1.0 ? '1' : '0')
          text5.style.setProperty('--text-y', String(-(p - 0.8) * 200))
        }

        ticking = false
      })
      ticking = true
    }
  })

  // --- PANEL REVEAL OBSERVER (For destination section) ---
  const panels = document.querySelectorAll('.panel')
  const observerOptions = { threshold: 0.1, rootMargin: "0px" }

  const panelObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.animate([
          { opacity: 0, transform: 'translateY(50px) scale(0.95) rotate(-2deg)' },
          { opacity: 1, transform: 'translateY(0) scale(1) rotate(0)' }
        ], {
          duration: 900,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
          fill: 'forwards'
        })
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  panels.forEach(panel => {
    panel.style.opacity = '0'
    panelObserver.observe(panel)
  })

  // Trigger initial scroll calculation to position elements correctly on load
  window.dispatchEvent(new Event('scroll'))
})
