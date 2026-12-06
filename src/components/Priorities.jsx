import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Priorities.css';

gsap.registerPlugin(ScrollTrigger);

const PRIORITIES = [
  {
    num: '01',
    taWords: ['பணியாளர்களின்', 'நலன்', 'மற்றும்', 'உரிமைகள்', 'பாதுகாப்பு'],
    en: "Workers' Welfare & Rights",
    glow: 'gold',
  },
  {
    num: '02',
    taWords: ['வேலைவாய்ப்பின்', 'நிலைத்தன்மை', 'மற்றும்', 'பாதுகாப்பு'],
    en: 'Job Stability & Security',
    glow: 'blue',
  },
  {
    num: '03',
    taWords: ['சிறந்த', 'பணிச்சூழல்', 'உருவாக்கம்'],
    en: 'A Better Working Environment',
    glow: 'none',
  },
  {
    num: '04',
    taWords: ['கூட்டு', 'வளர்ச்சியும்', 'ஒற்றுமையும்'],
    en: 'Collective Growth & Unity',
    glow: 'gold',
  },
];

const BG_PARTICLES = [
  { top: '12%', left: '14%', size: 2.5 },
  { top: '24%', left: '86%', size: 3 },
  { top: '48%', left: '8%', size: 2 },
  { top: '66%', left: '90%', size: 2.5 },
  { top: '86%', left: '18%', size: 2 },
];

export default function Priorities() {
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

      // Scene 01: Opening
      tl.to('.priorities-particles', { opacity: 0.85, duration: 0.8 })
        .fromTo(
          '.priorities-eyebrow',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45 },
          0.1
        )
        .fromTo(
          '.priorities-heading',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55 },
          0.2
        )
        .fromTo(
          '.priorities-heading-sweep',
          { x: '-60%', opacity: 0 },
          { x: '280%', opacity: 0.9, duration: 0.8, ease: 'power2.inOut' },
          0.3
        )
        .fromTo(
          '.priorities-heading-ta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.45
        );

      // Scene 02: Priority 01
      tl.fromTo(
        '.priority-item--01 .priority-num',
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 0.45 },
        0.75
      )
        .to(
          '.priority-item--01 .priority-line',
          { scaleX: 1, duration: 0.5, ease: 'power2.out' },
          0.85
        )
        .fromTo(
          '.priority-item--01 .priority-word',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.09 },
          0.9
        )
        .fromTo(
          '.priority-item--01 .priority-en',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          1.25
        );

      // Scene 03: Priority 02
      tl.fromTo(
        '.priority-item--02 .priority-num',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45 },
        1.45
      )
        .fromTo(
          '.priority-item--02 .priority-num-v-sweep',
          { y: '0%', opacity: 0 },
          { y: '280%', opacity: 0.9, duration: 0.65, ease: 'power2.inOut' },
          1.5
        )
        .to(
          '.priority-item--02 .priority-line',
          { scaleX: 1, duration: 0.5, ease: 'power2.out' },
          1.55
        )
        .fromTo(
          '.priority-item--02 .priority-word',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.09 },
          1.6
        )
        .fromTo(
          '.priority-item--02 .priority-en',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          1.95
        );

      // Scene 04: Priority 03 (soft pulse + blur-to-sharp)
      tl.fromTo(
        '.priority-item--03 .priority-num',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.45 },
        2.15
      )
        .to(
          '.priority-item--03 .priority-num',
          {
            scale: 1.07,
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          },
          2.35
        )
        .to(
          '.priority-item--03 .priority-line',
          { scaleX: 1, duration: 0.5, ease: 'power2.out' },
          2.25
        )
        .fromTo(
          '.priority-item--03 .priority-word',
          { opacity: 0, y: 10, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.45,
            stagger: 0.12,
          },
          2.3
        )
        .fromTo(
          '.priority-item--03 .priority-en',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          2.65
        );

      // Scene 05: Priority 04 (four converging particles)
      tl.fromTo(
        '.unity-dot--1',
        { opacity: 0, x: -16, y: -12 },
        { opacity: 1, x: 0, y: 0, duration: 0.45 },
        2.85
      )
        .fromTo(
          '.unity-dot--2',
          { opacity: 0, x: 16, y: -12 },
          { opacity: 1, x: 0, y: 0, duration: 0.45 },
          2.85
        )
        .fromTo(
          '.unity-dot--3',
          { opacity: 0, x: -16, y: 12 },
          { opacity: 1, x: 0, y: 0, duration: 0.45 },
          2.85
        )
        .fromTo(
          '.unity-dot--4',
          { opacity: 0, x: 16, y: 12 },
          { opacity: 1, x: 0, y: 0, duration: 0.45 },
          2.85
        )
        .to('.unity-dot', { opacity: 0, duration: 0.25 }, 3.25)
        .fromTo(
          '.priority-item--04 .priority-num',
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 0.45 },
          2.95
        )
        .to(
          '.priority-item--04 .priority-line',
          { scaleX: 1, duration: 0.5, ease: 'power2.out' },
          3.0
        )
        .fromTo(
          '.priority-item--04 .priority-word',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          3.05
        )
        .fromTo(
          '.priority-item--04 .priority-en',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.4 },
          3.4
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="priorities-section"
      aria-label="Our Priorities"
    >
      <div className="priorities-particles" aria-hidden="true">
        {BG_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="priorities-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      <div className="priorities-stage">
        <header className="priorities-header">
          <p className="priorities-eyebrow">UUHE ELECTION 2027–2029</p>
          <div className="priorities-heading-wrap">
            <span className="priorities-heading-sweep" aria-hidden="true" />
            <h2 className="priorities-heading">OUR PRIORITIES</h2>
          </div>
          <p className="priorities-heading-ta" lang="ta">
            நமது முன்னுரிமைகள்
          </p>
        </header>

        <div className="priorities-list">
          {PRIORITIES.map((item) => (
            <article
              key={item.num}
              className={`priority-item priority-item--${item.num}`}
            >
              {item.glow === 'gold' && (
                <div className="priority-glow--gold" aria-hidden="true" />
              )}
              {item.glow === 'blue' && (
                <div className="priority-glow--blue" aria-hidden="true" />
              )}

              <div className="priority-num-row">
                <span
                  className={
                    item.num === '02'
                      ? 'priority-num priority-num--sweep'
                      : 'priority-num'
                  }
                >
                  {item.num}
                  {item.num === '02' && (
                    <span className="priority-num-v-sweep" aria-hidden="true" />
                  )}
                </span>

                {item.num === '04' && (
                  <span className="unity-particles" aria-hidden="true">
                    <span className="unity-dot unity-dot--1" />
                    <span className="unity-dot unity-dot--2" />
                    <span className="unity-dot unity-dot--3" />
                    <span className="unity-dot unity-dot--4" />
                  </span>
                )}

                <span className="priority-line" aria-hidden="true" />
              </div>

              <p className="priority-ta" lang="ta">
                {item.taWords.map((word, idx) => (
                  <span key={idx} className="priority-word">
                    {word}
                  </span>
                ))}
              </p>

              <p className="priority-en">{item.en}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
