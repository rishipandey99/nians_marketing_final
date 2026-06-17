import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    id: "stage-0",
    title: "Strategic Discovery",
    desktopText:
      "We start by getting under the skin of your business. Through brand workshops and business analysis, we identify your strengths, growth opportunities and selling points. We then segment your market, map out customer pain points and buying behaviour and study the broader competitive landscape to make sure every move we make is rooted in reality, not assumptions.",
    mobileText:
      "We dig deep into your business through brand workshops and market analysis, uncovering strengths, customer pain points, buying behaviour and the competitive landscape.",
    lottie: "process-1.lottie",
  },
  {
    id: "stage-1",
    title: "Growth Blueprint",
    desktopText:
      "With discovery done, we identify the most profitable channels based on where your customers spend their time. Our creative team builds compelling assets while we construct a high-converting sales funnel around every stage of your customer's journey. Budget is allocated through a data-driven process, ensuring every rupee is mapped to both creative impact and performance potential.",
    mobileText:
      "With discovery done, we identify the most profitable channels for your audience, build compelling creative assets and construct a high-converting funnel for every stage of the customer journey.",
    lottie: "process-2.lottie",
  },
  {
    id: "stage-2",
    title: "Execute & Evolve",
    desktopText:
      "Once the strategy is signed off, we deploy the right mix of creative content, platforms and tools to launch campaigns built for peak performance. Our creative and performance teams work in sync, continuously refining messaging, visuals, targeting and budgets in real time. After every campaign, we review, learn and come back with sharper creative and stronger results. Continuous improvement isn't a promise, it's our process.",
    mobileText: null,
    lottie: "process-3.lottie",
  },
];

export default function OurProcess() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const sections = document.querySelectorAll(".our-process-section .content-section");
        const numbersTrack = document.querySelector(".our-process-section .numbers-track");
        const numItems = document.querySelectorAll(".our-process-section .num-item");
        const stepDistance = 290;

        function updateActiveStage(index) {
          gsap.to(numbersTrack, { y: -(index * stepDistance), duration: 0.5, ease: "power2.out", overwrite: "auto" });
          numItems.forEach((num, i) => num.classList.toggle("active", i === index));
        }

        const timer = setTimeout(() => {
          sections.forEach((section, index) => {
            ScrollTrigger.create({
              trigger: section,
              start: "top -50%",
              end: "bottom top",
              onToggle: (self) => {
                if (self.isActive) updateActiveStage(index);
              },
            });
          });
          ScrollTrigger.sort();
          ScrollTrigger.refresh();
        }, 100);

        return () => {
          clearTimeout(timer);
          if (numbersTrack) gsap.set(numbersTrack, { clearProps: "y" });
          numItems.forEach((num, i) => num.classList.toggle("active", i === 0));
        };
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="website-creation-stages our-process-section">
      <div className="container">
        <div className="row position-relative">
          <div className="col-lg-3 d-none d-lg-block">
            <h1 className="our_process">Our Process</h1>
            <div className="sticky-top" style={{ top: 50 }}>
              <div className="indicator-wrapper">
                <div className="bg-square"></div>
                <div className="numbers-track">
                  {STAGES.map((_, i) => (
                    <div className={`num-item ${i === 0 ? "active" : ""}`} key={i}>
                      {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-9 ps-lg-5">
            {STAGES.map((stage) => (
              <article className="content-section" id={stage.id} key={stage.id}>
                <h2 className="mb-4">{stage.title}</h2>
                {stage.mobileText ? (
                  <>
                    <p className="mb-5 d-none d-md-block">{stage.desktopText}</p>
                    <p className="mb-5 d-block d-md-none">{stage.mobileText}</p>
                  </>
                ) : (
                  <p className="mb-5">{stage.desktopText}</p>
                )}
                <dotlottie-wc
                  src={`/lottie/${stage.lottie}`}
                  speed="1"
                  loop
                  autoplay
                  style={{ width: "100%", maxWidth: 500, height: "350px" }}
                  className="mx-auto d-block"
                ></dotlottie-wc>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
