import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/CampaignClosing.css';

gsap.registerPlugin(ScrollTrigger);

const HEADING_WORDS = ['YOUR', 'TRUST.', 'OUR', 'STRENGTH.'];

const PARTICLES = [
  { top: '14%', left: '16%', size: 2.5 },
  { top: '24%', left: '84%', size: 3 },
  { top: '42%', left: '10%', size: 2 },
  { top: '62%', left: '88%', size: 2.5 },
  { top: '78%', left: '18%', size: 3 },
  { top: '86%', left: '78%', size: 2 },
];

export default function CampaignClosing() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      // Scene 01: Transition & atmospheric glow
      tl.to('.closing-royal-glow', {
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: 'power2.out',
      })
        .to('.closing-particles', { opacity: 0.85, duration: 0.8 }, 0.1)
        .fromTo(
          '.closing-eyebrow',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45 },
          0.15
        );

      // Scene 02: Main message
      tl.fromTo(
        '.closing-heading-word',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.1 },
        0.4
      )
        .fromTo(
          '.closing-heading-sweep',
          { x: '-60%', opacity: 0 },
          { x: '280%', opacity: 0.9, duration: 0.85, ease: 'power2.inOut' },
          0.65
        )
        .fromTo(
          '.closing-heading-ta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.8
        );

      // Scene 03: Candidate identity
      tl.fromTo(
        '.closing-name-ta',
        { opacity: 0, scale: 0.94, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.6 },
        1.2
      )
        .fromTo(
          '.closing-role-ta',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45 },
          1.45
        )
        .fromTo(
          '.closing-role-en',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          1.6
        )
        .fromTo(
          '.closing-meta',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45 },
          1.75
        );

      // Scene 04: Election identity
      tl.fromTo(
        '.closing-gold-ring',
        { opacity: 0, scale: 0.6 },
        { opacity: 0.85, scale: 1.15, duration: 0.9, ease: 'power2.out' },
        2.05
      )
        .fromTo(
          '.closing-uuhe',
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 0.55 },
          2.1
        )
        .fromTo(
          '.closing-years',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          2.3
        );

      // Scene 05: Final moment
      tl.fromTo(
        '.closing-finale-ta',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65 },
        2.65
      )
        .fromTo(
          '.closing-finale-sweep',
          { x: '-60%', opacity: 0 },
          { x: '280%', opacity: 0.95, duration: 0.95, ease: 'power2.inOut' },
          2.85
        )
        .to(
          '.closing-particles',
          { opacity: 0.35, duration: 1.2, ease: 'power1.out' },
          3.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="campaign-closing"
      aria-label="Campaign Closing"
    >
      <div className="closing-royal-glow" aria-hidden="true" />
      <div className="closing-particles" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="closing-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      <div className="closing-stage">
        <p className="closing-eyebrow">UUHE ELECTION 2027–2029</p>

        {/* Scene 02: Main Message */}
        <div className="closing-message-wrap">
          <h2 className="closing-heading">
            <span className="closing-heading-sweep" aria-hidden="true" />
            {HEADING_WORDS.map((word, idx) => (
              <span key={idx} className="closing-heading-word">
                {word}
              </span>
            ))}
          </h2>
          <p className="closing-heading-ta" lang="ta">
            உங்கள் நம்பிக்கையே நமது பலம்
          </p>
        </div>

        {/* Scene 03: Candidate Identity */}
        <div className="closing-candidate">
          <p className="closing-name-ta" lang="ta">
            நடராஜன் குருபாதம்
          </p>
          <p className="closing-role-ta" lang="ta">
            துணை தலைவர்
          </p>
          <p className="closing-role-en">VICE PRESIDENT</p>
          <p className="closing-meta">ID: 200140 | TRANSMISSION #1</p>
        </div>

        {/* Scene 04: Election Identity */}
        <div className="closing-identity">
          <div className="closing-gold-ring" aria-hidden="true" />
          <p className="closing-uuhe">UUHE</p>
          <p className="closing-years">2027 – 2029</p>
        </div>

        {/* Scene 05: Final Moment */}
        <div className="closing-finale-wrap">
          <span className="closing-finale-sweep" aria-hidden="true" />
          <p className="closing-finale-ta" lang="ta">
            ஒற்றுமையுடன் முன்னேறுவோம்!
          </p>
        </div>
      </div>
    </section>
  );
}
