import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import candidatePhoto from '../../assets/candidate.jpg';
import '../styles/CandidateIntro.css';

gsap.registerPlugin(ScrollTrigger);

export default function CandidateIntro() {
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

      // 1 & 2. Eyebrow + MEET YOUR CANDIDATE reveal upward
      tl.fromTo(
        '.candidate-eyebrow',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          '.candidate-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65 },
          '-=0.35'
        )
        // 3. Candidate portrait fades in with subtle scale
        .fromTo(
          '.candidate-portrait-wrap',
          { opacity: 0, scale: 0.93, y: 16 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8 },
          '-=0.3'
        )
        // 4. Candidate name appears prominently
        .fromTo(
          '.candidate-name-ta',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.35'
        )
        // 5. Tamil & English designations reveal sequentially
        .fromTo(
          '.candidate-role-ta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.25'
        )
        .fromTo(
          '.candidate-role-en',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.25'
        )
        // 6. ID and department details appear last
        .fromTo(
          '.candidate-meta',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.55 },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="candidate-intro"
      aria-label="Meet Your Candidate"
    >
      <div className="candidate-ambient-glow" aria-hidden="true" />

      <div className="candidate-stage">
        <p className="candidate-eyebrow">UUHE ELECTION 2027–2029</p>
        <h2 className="candidate-heading">MEET YOUR CANDIDATE</h2>

        <div className="candidate-portrait-wrap">
          <div className="candidate-portrait-inner">
            <img
              src={candidatePhoto}
              alt="நடராஜன் குருபாதம் — துணை தலைவர்"
              className="candidate-portrait-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="candidate-identity">
          <h3 className="candidate-name-ta" lang="ta">
            நடராஜன் குருபாதம்
          </h3>
          <p className="candidate-role-ta" lang="ta">
            துணை தலைவர்
          </p>
          <p className="candidate-role-en">VICE PRESIDENT</p>
          <p className="candidate-meta">ID: 200140 | TRANSMISSION #1</p>
        </div>
      </div>
    </section>
  );
}
