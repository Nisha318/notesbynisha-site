import React, { useState, useEffect } from "react";
import { ArrowDown, Pause, Play } from "lucide-react";
import { site } from "../config/site";

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState("");
  const [showContent, setShowContent] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const role = site.roles[currentIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;

    const complete = displayText === role && !isDeleting;
    const delay = complete ? 2000 : isDeleting ? 100 : 150;
    const timer = setTimeout(() => {
      if (complete) {
        setIsDeleting(true);
      } else if (isDeleting) {
        setDisplayText(displayText.slice(0, -1));
        if (displayText.length === 1) {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % site.roles.length);
        }
      } else {
        setDisplayText(role.slice(0, displayText.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, role, isDeleting, paused, reducedMotion]);

  return (
    <section
      id="home"
      className="hero-glow min-h-screen pt-20 pb-20 md:pt-24 flex flex-col justify-center relative overflow-hidden bg-void"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-wakanda font-medium mb-4 animate-fadeIn">
            Hello, my name is
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-3 animate-fadeUp">
            {site.name}
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-ink mb-2">
            Security Engineer
          </h2>
          <div className="text-xl md:text-2xl text-vibranium-glow">
            {reducedMotion ? (
              <p>Cloud &amp; Identity Security | DevSecOps &amp; Security Automation</p>
            ) : (
              <div className="flex items-center justify-center gap-1">
                <p className="sr-only">{site.roles.join(", ")}</p>
                {/* Stack the phrases to reserve their maximum wrapped height. */}
                <div aria-hidden="true" className="grid items-center">
                  {site.roles.map((phrase) => (
                    <span key={phrase} className="invisible col-start-1 row-start-1">
                      {phrase}|
                    </span>
                  ))}
                  <span className="col-start-1 row-start-1">
                    {paused ? role : displayText}
                    <span className={paused ? "" : "animate-blink"}>{"\u2060|"}</span>
                  </span>
                </div>
                <button
                  type="button"
                  className="shrink-0 rounded-full p-2 text-silver hover:text-vibranium-glow focus-visible:outline-wakanda"
                  aria-label={paused ? "Resume typing animation" : "Pause typing animation"}
                  onClick={() => setPaused(!paused)}
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>
            )}
          </div>

          <div
            className={`transition-opacity duration-1000 ${
              showContent || reducedMotion ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="mt-4 text-silver text-lg leading-relaxed max-w-2xl mx-auto">
              {site.tagline}
            </p>

            <div className="mt-6 max-[360px]:mt-3 md:mt-10 flex flex-wrap items-center justify-center gap-4 max-[360px]:gap-2">
              <a
                href="#projects"
                className="px-6 max-[360px]:px-4 py-3 rounded-full bg-vibranium hover:bg-vibranium-deep text-white font-semibold transition-colors duration-200"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="px-6 max-[360px]:px-4 py-3 rounded-full border border-wakanda/60 text-wakanda hover:bg-wakanda/10 font-semibold transition-colors duration-200"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a href="#about" aria-label="Scroll to About" className={paused ? "block p-2" : "block p-2 animate-bounce"}>
          <ArrowDown size={24} className="text-silver/60" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
