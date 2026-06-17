import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import handshake from "../assets/images/handshake.webp";
import people from "../assets/images/people.webp";
import officeBuilding from "../assets/images/office-building.webp";

gsap.registerPlugin(ScrollTrigger);

export default function CreativeAgency() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const h2 = document.querySelector(".circle h2");
      const endEl = document.querySelector(".center_logo");
      const logoImg = document.querySelector(".center_logo img");
      if (!h2 || !endEl || !logoImg) return;

      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const bubbleBall = document.createElement("div");
        bubbleBall.className = "bubble-ball";
        h2.style.zIndex = "1";
        h2.prepend(bubbleBall);

        const getTargetDelta = () => {
          if (!endEl || !h2) return { x: 0, y: 0 };
          const startRect = h2.getBoundingClientRect();
          const endRect = endEl.getBoundingClientRect();
          const startX = startRect.left + startRect.width / 2;
          const startY = startRect.top + startRect.height / 2;
          const endX = endRect.left + endRect.width / 2;
          const endY = endRect.top + endRect.height / 2;
          return { x: endX - startX, y: endY - startY };
        };

        gsap.set(bubbleBall, {
          position: "absolute",
          top: "50%",
          left: "50%",
          xPercent: -50,
          yPercent: -50,
          width: 230,
          height: 230,
          opacity: 1,
          backgroundColor: "#32312f",
          borderRadius: "50%",
          zIndex: -1,
        });

        gsap.set(logoImg, {
          x: () => -getTargetDelta().x,
          y: () => -getTargetDelta().y,
          scale: 0.5,
          opacity: 0,
          position: "relative",
          zIndex: 30,
        });

        const tl = gsap.timeline({ paused: true });
        tl.to(bubbleBall, { x: () => getTargetDelta().x, y: () => getTargetDelta().y, scale: 1.6, ease: "power2.out", duration: 2.5 }, 0);
        tl.to(logoImg, { x: 0, y: 0, ease: "power2.out", duration: 3 }, 0);
        tl.to(bubbleBall, { borderRadius: "3%", ease: "power2.out", duration: 2.5 }, 0);
        tl.to(bubbleBall, { background: "#ffffff", ease: "none", duration: 0.6 }, 0);
        tl.to(logoImg, { opacity: 0.4, scale: 0.8, duration: 1.5, ease: "none" }, 0);
        tl.to(bubbleBall, { opacity: 0.4, duration: 1.2, ease: "none" }, 0);
        tl.to(logoImg, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 1.5);
        tl.to(bubbleBall, { opacity: 1, duration: 1.2, ease: "power3.out" }, 1.2);

        ScrollTrigger.create({
          trigger: ".circle",
          start: "bottom 50%",
          invalidateOnRefresh: true,
          onEnter: () => tl.timeScale(1).play(),
          onLeaveBack: () => tl.timeScale(4).reverse(),
        });

        return () => {
          bubbleBall.remove();
          gsap.set([logoImg, h2], { clearProps: "all" });
        };
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="creative_agency">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h1>
              We are a creative bold <span>agency</span> backed by technology.
            </h1>
          </div>
          <div className="col-md-6">
            <div className="row align-items-center">
              <div className="col-5">
                <div className="circle">
                  <h2>
                    20<sup>+</sup>
                  </h2>
                </div>
              </div>
              <div className="col-7">
                <h3 className="d-none d-md-block">
                  <span>20+ Years of Turning Strategy Into Revenue</span> We combine
                  creativity with hard data to deliver digital and design solutions that
                  don't just look good but perform even better.
                </h3>
                <h3 className="d-block d-md-none">
                  <span>20+ Years of Turning Strategy Into Revenue</span> We deliver
                  digital and design solutions that don't just look good but perform
                  even better
                </h3>
              </div>
            </div>
          </div>
          <div className="col-12">
            <ul className="work">
              <li>
                <h4>
                  <span>80%</span> Client Retention Rate
                </h4>
                <img src={handshake} alt="Client Retention Rate" className="img-fluid" loading="lazy" />
              </li>
              <li>
                <h4>
                  <span>100+</span> Strong &amp; Growing Team
                </h4>
                <img src={people} alt="Growing Team" className="img-fluid" loading="lazy" />
              </li>
              <li>
                <h4>
                  <span>50+</span> Industries Served
                </h4>
                <img src={officeBuilding} alt="Industries Served" className="img-fluid" loading="lazy" />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
