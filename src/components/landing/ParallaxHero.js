import { useEffect, useRef } from "react";

/**
 * ParallaxHero
 *
 * Props:
 * - imageUrl: string (background image)
 * - title: string (use UPPERCASE for exact look)
 * - subtitle: string (subtitle text)
 * - highlight: string (word to bold within title, e.g., "EFILE")
 * - buttonText: string (default: "Get Started")
 * - onClick: function for CTA button
 */
export default function ParallaxHero({
  imageUrl = "https://www.efilemadeeasy.com/wp-content/uploads/2019/06/business-office-work2-1500x1001.jpeg",
  title = "THE NEW WAY TO EFILE",
  subtitle = "Time is money. This statement is particularly true in the practice of law. Saving time is the centerpiece of eFileMadeEasy.",
  highlight = "EFILE",
  buttonText = "Get Started",
  onClick = () => {},
}) {
  const heroRef = useRef(null);

  // JS-powered parallax for best cross-browser behavior (iOS + mobile)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      // Move background slightly slower than scroll (parallax factor)
      const offset = rect.top * 0.4; // tweak 0.3–0.6 for intensity
      el.style.backgroundPosition = `center calc(50% + ${offset}px)`;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Build title with: bold highlight + hard line break before the given word
  const pieces = title.split(new RegExp(`(${highlight})`, "i"));
  const withBold = pieces.map((chunk, i) =>
    chunk.toLowerCase() === highlight.toLowerCase() ? (
      <strong key={`b-${i}`}>{chunk}</strong>
    ) : (
      <span key={`t-${i}`}>{chunk}</span>
    )
  );

  // For "THE NEW WAY TO EFILE", we don't need line breaks, just return the bolded title
  const finalTitle = withBold;

  return (
    <section
      ref={heroRef}
      className="efile-parallax-hero"
      aria-label="EfileMadeEasy Parallax Hero"
      role="banner"
      style={{
        backgroundImage: `linear-gradient(rgba(22,28,36,0.72), rgba(22,28,36,0.72)), url(${imageUrl})`,
      }}
    >
      <div className="efile-parallax-hero__inner">
        <h1 className="efile-parallax-hero__title">{finalTitle}</h1>
        <p className="efile-parallax-hero__subtitle">{subtitle}</p>
        <button className="efile-parallax-hero__cta" onClick={onClick}>
          <span className="efile-parallax-hero__cta-icon">👤</span> {buttonText}
        </button>
      </div>

      {/* Component-scoped styles */}
      <style>{`
        .efile-parallax-hero {
          position: relative;
          width: 100%;
          min-height: 380px; /* closer to the original */
          display: grid;
          place-items: center;
          text-align: center;
          color: #ffffff;
          background-size: cover;
          background-repeat: no-repeat;
          background-position: center 45%;
          /* simple CSS parallax for desktop; JS scroll refines it */
          background-attachment: fixed;
        }
        .efile-parallax-hero__inner {
          padding: 64px 24px 76px;
          max-width: 1180px; /* constrains width to create the two-line wrap like the screenshot */
        }
        .efile-parallax-hero__title {
          margin: 0 0 28px;
          font-family: "Lato", "Helvetica Neue", Arial, sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          line-height: 1.15;
          font-weight: 600;
          font-size: clamp(20px, 3.5vw, 56px);
          /* Keep the heading to two lines max on large screens */
          display: inline-block;
        }
        .efile-parallax-hero__title strong { font-weight: 800; }

        .efile-parallax-hero__subtitle {
          margin: 0 0 28px;
          font-family: "Lato", "Helvetica Neue", Arial, sans-serif;
          font-size: clamp(16px, 2vw, 20px);
          font-weight: 400;
          line-height: 1.4;
          text-align: center;
          color: #ffffff;
          max-width: 600px;
        }

        .efile-parallax-hero__cta {
          appearance: none;
          border: none;
          cursor: pointer;
          font-family: inherit;
          font-size: clamp(12px, 1.1vw, 20px);
          font-weight: 400;
          padding: 12px 24px;
          border-radius: 8px;
          background: #6e98bd; /* steel blue like screenshot */
          color: #ffffff;
          box-shadow: 0 4px 0 rgba(0,0,0,0.15);
          transition: transform 120ms ease, filter 120ms ease, box-shadow 120ms ease;
        }
        .efile-parallax-hero__cta:hover { filter: brightness(1.05); }
        .efile-parallax-hero__cta:active {
          transform: translateY(1px);
          box-shadow: 0 2px 0 rgba(0,0,0,0.15);
        }

        .efile-parallax-hero__cta-icon {
          font-size: 16px;
          opacity: 0.9;
        }

        /* Smooth text rendering */
        .efile-parallax-hero, .efile-parallax-hero * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Mobile: allow natural wrapping, disable fixed attachment */
        @media (max-width: 768px) {
          .efile-parallax-hero { background-attachment: scroll; }
          .efile-parallax-hero__inner { max-width: 92%; }
        }
      `}</style>
    </section>
  );
}
