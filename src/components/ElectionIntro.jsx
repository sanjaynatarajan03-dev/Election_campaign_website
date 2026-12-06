import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import hyundaiLogo from '../../assets/hyundai-logo.jpg';
import '../styles/ElectionIntro.css';

const PARTICLES = [
  { top: '18%', left: '16%', size: 3 },
  { top: '28%', left: '82%', size: 2.5 },
  { top: '42%', left: '12%', size: 2 },
  { top: '54%', left: '86%', size: 3 },
  { top: '68%', left: '22%', size: 2.5 },
  { top: '76%', left: '74%', size: 2 },
  { top: '22%', left: '54%', size: 2 },
  { top: '62%', left: '48%', size: 2.5 },
];

export default function ElectionIntro() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 0–1s: Scene A — Cinematic background opening
      tl.to('.intro-blackout', {
        opacity: 0,
        duration: 0.9,
        ease: 'power2.inOut',
      })
        .to(
          '.intro-center-glow',
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: 'power2.out',
          },
          0.15
        )
        .to(
          '.intro-light-rays',
          {
            opacity: 1,
            duration: 1.0,
          },
          0.35
        )
        .to(
          '.intro-particles',
          {
            opacity: 0.85,
            duration: 1.0,
          },
          0.45
        );

      // 1–2s: Scene B — Hyundai logo reveal
      tl.fromTo(
        '.logo-block',
        { opacity: 0, scale: 0.88, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        1.0
      ).fromTo(
        '.logo-sweep',
        { x: '-60%', opacity: 0 },
        {
          x: '260%',
          opacity: 0.9,
          duration: 0.95,
          ease: 'power2.inOut',
        },
        1.25
      );

      // 2–3s: Scene C (part 1) — UUHE & ELECTION reveal
      tl.fromTo(
        '.title-uuhe',
        { opacity: 0, scale: 0.9, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.65 },
        2.0
      ).fromTo(
        '.title-election',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.65 },
        2.35
      );

      // 3–4s: Scene C (part 2) — 2027 – 2029 & Tamil union title + tagline
      tl.fromTo(
        '.title-years',
        { opacity: 0, scale: 0.94, y: 10 },
        { opacity: 1, scale: 1, y: 0, duration: 0.65 },
        3.0
      ).fromTo(
        '.tamil-feature',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7 },
        3.35
      );

      // 4–5s: Scene D — VOTE stamp enters and impacts
      tl.fromTo(
        '.vote-stamp',
        {
          opacity: 0,
          scale: 2.35,
          y: -70,
          rotation: -18,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: -6,
          duration: 0.42,
          ease: 'power4.in',
        },
        4.05
      )
        // Impact shockwave ring
        .fromTo(
          '.stamp-shockwave',
          { opacity: 0.85, scale: 0.92, rotation: -6 },
          {
            opacity: 0,
            scale: 1.38,
            duration: 0.55,
            ease: 'power2.out',
          },
          4.47
        )
        // Subtle screen shake on impact
        .to(
          '.intro-stage',
          {
            keyframes: [
              { x: -3, y: 3, duration: 0.045 },
              { x: 3, y: -2, duration: 0.045 },
              { x: -2, y: 2, duration: 0.045 },
              { x: 1, y: -1, duration: 0.045 },
              { x: 0, y: 0, duration: 0.06 },
            ],
            ease: 'none',
          },
          4.47
        )
        // Short settle bounce on stamp
        .to(
          '.vote-stamp',
          {
            scale: 1.04,
            duration: 0.12,
            yoyo: true,
            repeat: 1,
            ease: 'power1.out',
          },
          4.47
        );

      // 5–6s: Scene E — Scroll indicator settles in
      tl.fromTo(
        '.scroll-indicator',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        5.25
      );

      // Ambient looping motion (lightweight GPU transforms)
      gsap.to('.light-ray--1', {
        x: 18,
        opacity: 0.85,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.light-ray--2', {
        x: -16,
        opacity: 0.75,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.utils.toArray('.particle').forEach((dot, idx) => {
        gsap.to(dot, {
          y: -16 - (idx % 3) * 6,
          x: idx % 2 === 0 ? 8 : -8,
          opacity: 0.35 + (idx % 3) * 0.2,
          duration: 4 + (idx % 4),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: idx * 0.25,
        });
      });

      // After 6s: gentle looping scroll arrow
      gsap.to('.scroll-arrow', {
        y: 5,
        duration: 1.15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 6.0,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="election-intro"
      aria-label="UUHE Election 2027 to 2029 Introduction"
    >
      {/* Scene A: Cinematic Background */}
      <div className="intro-blackout" aria-hidden="true" />
      <div className="intro-center-glow" aria-hidden="true" />
      <div className="intro-light-rays" aria-hidden="true">
        <div className="light-ray light-ray--1" />
        <div className="light-ray light-ray--2" />
      </div>
      <div className="intro-particles" aria-hidden="true">
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      {/* Main Vertical Mobile Composition */}
      <div className="intro-stage">
        {/* Scene B: Hyundai Logo */}
        <div className="logo-block">
          <div className="logo-glow" aria-hidden="true" />
          <div className="logo-sweep" aria-hidden="true" />
          <img
            src={hyundaiLogo}
            alt="Hyundai Official Logo"
            className="hyundai-logo"
          />
        </div>

        {/* Scene C: Election Title */}
        <div className="title-block">
          <h1 className="title-uuhe">UUHE</h1>
          <p className="title-election">ELECTION</p>
          <p className="title-years">2027 – 2029</p>
          <div className="tamil-feature" lang="ta">
            <span className="tamil-rule" aria-hidden="true" />
            <p className="title-tamil">தொழிலாளர் சங்கம்</p>
            <span className="tamil-rule" aria-hidden="true" />
          </div>
        </div>

        {/* Scene D: VOTE Stamp Impact */}
        <div className="stamp-zone">
          <div className="stamp-shockwave" aria-hidden="true" />
          <div className="vote-stamp" aria-label="Vote">
            <span className="vote-stamp-text">VOTE</span>
          </div>
        </div>
      </div>

      {/* Scene E: Scroll Indicator */}
      <div className="scroll-indicator">
        <span className="scroll-label">SCROLL TO MEET YOUR CANDIDATE</span>
        <span className="scroll-arrow" aria-hidden="true">
          <ChevronDown size={20} strokeWidth={2.2} />
        </span>
      </div>
    </section>
  );
}
