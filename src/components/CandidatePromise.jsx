import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/CandidatePromise.css';

gsap.registerPlugin(ScrollTrigger);

const HEADING_TEXT = 'MY PROMISE';

const LINE_ONE_GROUPS = [
  'உங்கள் நம்பிக்கையைப்',
  'பெறுவது',
  'என் நோக்கம்;',
];

const LINE_TWO_GROUPS = [
  'நமது நலனுக்காக',
  'உழைப்பது',
  'என் கடமை.',
];

const CLOSING_WORDS = ['நம்பிக்கை', 'அர்ப்பணிப்பு', 'ஒற்றுமை'];

const PARTICLES = [
  { top: '16%', left: '18%', size: 2.5 },
  { top: '26%', left: '84%', size: 3 },
  { top: '44%', left: '10%', size: 2 },
  { top: '58%', left: '88%', size: 2.5 },
  { top: '74%', left: '20%', size: 3 },
  { top: '82%', left: '76%', size: 2 },
];

export default function CandidatePromise() {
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
          start: 'top 76%',
          once: true,
        },
      });

      // Scene 01: Atmospheric background
      tl.to('.promise-gold-source', {
        opacity: 1,
        scale: 1,
        duration: 1.0,
        ease: 'power2.out',
      })
        .to(
          '.promise-light-rays',
          { opacity: 1, duration: 0.9 },
          0.1
        )
        .to(
          '.promise-particles',
          { opacity: 0.85, duration: 0.9 },
          0.2
        )
        .fromTo(
          '.promise-eyebrow',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.15
        );

      // Scene 02: MY PROMISE staggered letter reveal + gold sweep + expanding lines
      tl.fromTo(
        '.promise-char',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power3.out',
        },
        0.45
      )
        .fromTo(
          '.promise-heading-sweep',
          { x: '-60%', opacity: 0 },
          { x: '280%', opacity: 0.9, duration: 0.85, ease: 'power2.inOut' },
          0.65
        )
        .to(
          '.promise-gold-line',
          { scaleX: 1, duration: 0.65, stagger: 0.1, ease: 'power2.out' },
          0.7
        );

      // Scene 03: First Tamil sentence (word groups, blur-to-sharp, white glow)
      tl.fromTo(
        '.promise-word-group',
        { opacity: 0, y: 16, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.22,
          ease: 'power2.out',
        },
        1.25
      );

      // Scene 04: Second Tamil sentence (Main emotional highlight)
      tl.fromTo(
        '.promise-beam',
        { x: '-40%', opacity: 0 },
        { x: '220%', opacity: 1, duration: 1.3, ease: 'power1.inOut' },
        2.15
      )
        .fromTo(
          '.promise-highlight-word',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.26,
            ease: 'power3.out',
          },
          2.25
        )
        .to(
          '.promise-highlight-word',
          {
            color: '#d8b66a',
            textShadow: '0 0 20px rgba(216, 182, 106, 0.55)',
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.inOut',
          },
          2.65
        )
        // Restrained impact scale on final word + brief background pulse
        .to(
          '.promise-highlight-word--final',
          {
            scale: 1.06,
            duration: 0.18,
            yoyo: true,
            repeat: 1,
            ease: 'power1.out',
          },
          3.05
        )
        .to(
          '.promise-gold-source',
          {
            scale: 1.08,
            opacity: 1,
            duration: 0.35,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          },
          3.05
        );

      // Scene 05: Closing words & gold separators
      tl.fromTo(
        '.closing-word, .closing-sep',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.14,
          ease: 'power2.out',
        },
        3.55
      );

      // Ambient subtle motion
      gsap.to('.promise-ray--1', {
        x: 16,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.promise-ray--2', {
        x: -16,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="candidate-promise"
      aria-label="Candidate Promise"
    >
      {/* Scene 01: Atmospheric Background */}
      <div className="promise-gold-source" aria-hidden="true" />
      <div className="promise-light-rays" aria-hidden="true">
        <div className="promise-ray promise-ray--1" />
        <div className="promise-ray promise-ray--2" />
      </div>
      <div className="promise-particles" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="promise-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      <div className="promise-stage">
        <p className="promise-eyebrow">UUHE ELECTION 2027–2029</p>

        {/* Scene 02: MY PROMISE */}
        <div className="promise-heading-wrap">
          <div className="promise-gold-line" aria-hidden="true" />
          <h2 className="promise-heading" aria-label={HEADING_TEXT}>
            <span className="promise-heading-sweep" aria-hidden="true" />
            {HEADING_TEXT.split('').map((char, idx) => (
              <span
                key={idx}
                className={
                  char === ' '
                    ? 'promise-char promise-char--space'
                    : 'promise-char'
                }
                aria-hidden="true"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h2>
          <div className="promise-gold-line" aria-hidden="true" />
        </div>

        {/* Scene 03: First Tamil Sentence */}
        <p className="promise-line-one" lang="ta">
          {LINE_ONE_GROUPS.map((group, idx) => (
            <span key={idx} className="promise-word-group">
              {group}
            </span>
          ))}
        </p>

        {/* Scene 04: Second Tamil Sentence (Main Emotional Highlight) */}
        <div className="promise-highlight-wrap">
          <div className="promise-beam" aria-hidden="true" />
          <p className="promise-line-two" lang="ta">
            {LINE_TWO_GROUPS.map((group, idx) => (
              <span
                key={idx}
                className={
                  idx === LINE_TWO_GROUPS.length - 1
                    ? 'promise-highlight-word promise-highlight-word--final'
                    : 'promise-highlight-word'
                }
              >
                {group}
              </span>
            ))}
          </p>
        </div>

        {/* Scene 05: Closing Composition */}
        <p className="promise-closing" lang="ta">
          {CLOSING_WORDS.map((word, idx) => (
            <span key={word} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span className="closing-word">{word}</span>
              {idx < CLOSING_WORDS.length - 1 && (
                <span className="closing-sep" aria-hidden="true">
                  •
                </span>
              )}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
