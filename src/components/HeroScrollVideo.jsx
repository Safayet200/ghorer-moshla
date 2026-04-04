import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroScrollVideo.css';

export default function HeroScrollVideo() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  // Start drawing frame 1 (index 0)
  const currentFrameRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Constants
  const frameCount = 56;
  const currentFrameUrl = index => `/frames/ezgif-140faf28e93e3bbf-jpg/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        img.src = currentFrameUrl(i);
        img.onload = () => {
           loadedCount++;
           if (loadedCount === frameCount) {
              setIsVideoLoaded(true);
           }
        };
        imagesRef.current.push(img);
    }
  }, []);

  // Update Canvas Image
  const updateImage = (index) => {
    if (imagesRef.current[index] && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        const img = imagesRef.current[index];

        // Ensure canvas width and height matches image for drawing
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;

        // Cover logic for canvas (similar to object-fit: cover)
        const scale = Math.max(canvasRef.current.width / img.width, canvasRef.current.height / img.height);
        const x = (canvasRef.current.width / 2) - (img.width / 2) * scale;
        const y = (canvasRef.current.height / 2) - (img.height / 2) * scale;
        
        ctx.clearRect(0,0, canvasRef.current.width, canvasRef.current.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  // Draw initial frame
  useEffect(() => {
     if (isVideoLoaded) {
         updateImage(0);
     }
  }, [isVideoLoaded]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !canvasRef.current) return;
      
      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const scrollableDistance = height - windowHeight;
      let scrolled = -top;
      
      let progress = scrolled / scrollableDistance;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
      
      if (isVideoLoaded) {
        // Calculate the corresponding index
        const maxFrameIndex = frameCount - 1;
        const targetFrameIndex = Math.min(
            maxFrameIndex,
            Math.ceil(progress * maxFrameIndex)
        );

        if (targetFrameIndex !== currentFrameRef.current) {
             currentFrameRef.current = targetFrameIndex;
             // use requestAnimationFrame for smoother playback
             window.requestAnimationFrame(() => {
                 updateImage(targetFrameIndex);
             });
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once to initialize
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVideoLoaded]);


  return (
    <section className="scroll-video-section" ref={containerRef}>
      <div className="sticky-video-container">
        
       {/* Use Canvas instead of Video */}
       <canvas 
           ref={canvasRef}
           style={{ pointerEvents: 'none', zIndex: 1, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
       />
        
        {/* Overlays */}
        <div className="video-overlay"></div>

        <div className="video-content-wrapper">
          {/* Start text - visible early on */}
          <div className="text-overlay early-text" style={{
            opacity: scrollProgress < 0.3 ? 1 - (scrollProgress * 3.33) : 0,
            transform: `translateY(calc(-50% + ${scrollProgress * 100}px))`,
            left: '10%',
            width: 'auto',
            textAlign: 'left',
            padding: 0
          }}>
            <h1 className="hero-scroll-title bn-font">খাঁটি মশলা, <br/><span style={{ color: 'var(--chilli, #ff4757)' }}>খাঁটি স্বাদ</span></h1>
            <p className="hero-subtitle bn-font" style={{ color: '#ccc', fontSize: '1.5rem', marginTop: '1rem', marginLeft: '5px' }}>কোনো ভেজাল নেই — শুধু প্রকৃতির সেরাটুকু</p>
          </div>

          {/* Middle text - visible mid-to-late */}
          <div className="text-overlay mid-text" style={{
            opacity: scrollProgress > 0.35 && scrollProgress < 0.75 ? Math.sin(((scrollProgress - 0.35) / 0.4) * Math.PI) : 0,
            transform: `translate(-50%, -50%) scale(${scrollProgress > 0.35 && scrollProgress < 0.75 ? 0.9 + (scrollProgress * 0.2) : 1})`
          }}>
            <h2 className="hero-scroll-title bn-font">মাটি থেকে আপনার <br/><span className="text-gold">রান্নাঘরে</span></h2>
          </div>

          {/* End text and CTA button - visible at the end */}
          <div className="cta-overlay late-text" style={{
            opacity: scrollProgress > 0.8 ? (scrollProgress - 0.8) * 5 : 0,
            transform: `translateY(-50%) translateX(${scrollProgress > 0.85 ? 0 : -30}px)`,
            right: 'auto',
            left: '10%',
            alignItems: 'flex-start'
          }}>
             <h2 className="hero-scroll-title bn-font" style={{ fontSize: '3rem', marginBottom: '1.5rem', textAlign: 'left' }}>
                 ঘরের মশলা — <br/><span className="text-gold">সম্পূর্ণ খাঁটি</span>
             </h2>
             <Link to="/shop" className="btn btn-primary btn-lg gold-btn bn-font">
                এখনই অর্ডার করুন
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}>
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
             </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
