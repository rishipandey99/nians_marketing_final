import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import orangeGraph from "../assets/images/orange-graph.webp";
import lightBlueGraph from "../assets/images/light-blue-graph.webp";
import blueGraph from "../assets/images/blue-graph.webp";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChooseUs() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      let mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          isMobile: "(max-width: 767px)",
        },
        (context) => {
          const { isMobile } = context.conditions;
          const height1 = isMobile ? "210px" : "320px";
          const height2 = isMobile ? "280px" : "430px";
          const height3 = isMobile ? "360px" : "550px";
          const triggerStart = isMobile ? "top 50%" : "top bottom";
          const triggerEnd = isMobile ? "bottom 60%" : "bottom bottom";

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: "#stats-section",
              start: triggerStart,
              end: triggerEnd,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
          tl.fromTo(".bar-1", { height: "0px" }, { height: height1, ease: "none" }, 0)
            .fromTo(".bar-2", { height: "0px" }, { height: height2, ease: "none" }, 0)
            .fromTo(".bar-3", { height: "0px" }, { height: height3, ease: "none" }, 0);
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats-section" className="pt-5 pb-0 overflow-hidden graph_bar">
      <div className="container-fluid mt-5 ps-lg-5 ms-lg-5">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-5 mb-lg-0 position-relative stats-content">
            <div className="position-relative">
              <h2 className="section-title d-none d-md-block">
                WHY
                <br />
                CHOOSE <span>US</span>
              </h2>
              <h2 className="section-title d-block d-md-none">WHY CHOOSE US</h2>
            </div>
            <p>
              Most agencies give you deliverables. We give you growth. With 20+ years
              of experience, an AI-powered approach and a track record of reducing
              CAC by 40% while scaling revenue, we've built our reputation on results
              that are measurable, repeatable and real. We work as an extension of
              your team, not just a vendor, because we genuinely believe your growth
              is our growth.
            </p>
            <a href="#headerform" className="btn-custom">
              <div className="content vertical">
                <div className="text">Start Growing With Us →</div>
                <div className="hover-text">Start Growing With Us →</div>
              </div>
            </a>
          </div>

          <div className="col-lg-7">
            <div className="chart-wrapper">
              <div className="bar-container bar-1">
                <img src={orangeGraph} alt="Orange Bar" className="bar-img" loading="lazy" />
              </div>
              <div className="bar-container bar-2">
                <img src={lightBlueGraph} alt="Blue Bar" className="bar-img" loading="lazy" />
              </div>
              <div className="bar-container bar-3">
                <img src={blueGraph} alt="Green Bar" className="bar-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
