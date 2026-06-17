import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = document.querySelector(".cta-section");
      const btn = section.querySelector(".btn-custom");
      const overlay = section.querySelector(".cta-overlay");

      const createTrigger = (startPoint) => {
        ScrollTrigger.create({
          trigger: section,
          start: startPoint,
          onEnter: () => {
            overlay.classList.add("in-view");
            btn.classList.add("in-view");
          },
          onLeaveBack: () => {
            overlay.classList.remove("in-view");
            btn.classList.remove("in-view");
          },
        });
      };

      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => createTrigger("top -40%"));
      mm.add("(max-width: 767px)", () => createTrigger("top 70%"));
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="cta-section">
      <div className="cta-overlay"></div>
      <div className="container cta-content">
        <h2 className="cta-heading">Ready to Turn Strategy Into Revenue?</h2>
        <a href="#headerform" className="btn-custom">
          <div className="content vertical">
            <div className="text">Unlock Your Brand's Potential</div>
            <div className="hover-text">Unlock Your Brand's Potential</div>
          </div>
        </a>
      </div>
    </section>
  );
}
