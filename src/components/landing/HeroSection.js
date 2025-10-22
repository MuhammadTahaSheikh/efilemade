import React, { useEffect, useRef } from "react";
import "./HeroParallaxExact.css";

const HeroSection = ({ 
  onEnterApp,
  imageUrl = "https://www.efilemadeeasy.com/wp-content/uploads/2019/06/desat-laptop1-1500x1000.jpg",
  onGetStarted = () => {},
  // tweakables if you ever need:
  heightDesktop = 520,       // exact desktop height (px) to match the reference
  overlayOpacity = 0.45,     // darker wash so white text matches screenshot
}) => {
  const heroRef = useRef(null);

  // JS parallax so it also feels right on iOS
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = el.getBoundingClientRect().top;
      el.style.backgroundPosition = `center calc(50% + ${y * 0.35}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleGetStarted = () => {
    if (onEnterApp) {
      onEnterApp();
    }
    if (onGetStarted) {
      onGetStarted();
    }
  };

  return (
    <section
      ref={heroRef}
      className="hero-exact"
      style={{
        // fixed height on desktop for pixel parity
        height: `${heightDesktop}px`,
        backgroundImage: `linear-gradient(rgba(0,0,0,${overlayOpacity}), rgba(0,0,0,${overlayOpacity})), url(${imageUrl})`,
      }}
    >
      {/* content band */}
        <div className="hero-exact__inner">
          {/* logo (top-left) */}
          {/* <img
            className="hero-exact__logo"
            src="https://www.efilemadeeasy.com/wp-content/uploads/2018/04/logosite.png"
            alt="eFileMadeEasy"
          /> */}

          {/* headline */}
          <div className="hero-exact__copy">
          <h1 className="hero-exact__title"><b>
  The easiest way to eFile and
 
  focus on <br /> your practice.
 
  Features included: REPORTING
  </b>
</h1>


            {/* slider tick/line */}
            <div className="hero-exact__sliderline">
              <span className="hero-exact__slidertick" />
              <span className="hero-exact__sliderbar" />
            </div>
          </div>

          {/* right-side CTA block */}
          <div className="hero-exact__cta">
            <button className="hero-exact__button" onClick={handleGetStarted}>
              <span className="hero-exact__star">★</span> Get Started
            </button>
          </div>
        </div>

      {/* animated scroll-down chevron */}
      <a href="#next-section" className="hero-exact__scrolldown" aria-label="Scroll down">
      </a>
    </section>
  );
};

export default HeroSection;

