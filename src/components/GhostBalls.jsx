import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Renders no DOM of its own. Sets up the two "ghost ball" GSAP timelines
 * from the original page:
 *
 *  - Desktop: three small balls fly from each accordion header
 *    (.acc-header, in ServicesTabs) to the matching case-study logo
 *    (.case_study_box_ball1/2/3, in CaseStudy) as you scroll past the
 *    pinned accordion section.
 *  - Mobile: same effect, but bridging the mobile accordion blocks to the
 *    mobile case-study swiper slides.
 *
 * Must be mounted after ServicesTabs and CaseStudy so their DOM nodes
 * exist when this effect runs.
 */
export default function GhostBalls() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const colors = ["#002A54", "#FFA106", "#1DB7D1"];

      // ---------------- Desktop ----------------
      let mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const ghostBalls = [];
        const endTargets = [
          document.querySelector(".case_study_box1 .brand-logo"),
          document.querySelector(".case_study_box2 .brand-logo"),
          document.querySelector(".case_study_box3 .brand-logo"),
        ];
        const startTargets = document.querySelectorAll(".desktop-tabing .acc-header");

        if (startTargets.length === 0) return;

        const bridgeTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".tabing-scroll-track",
            start: "bottom 80%",
            endTrigger: endTargets[0] || ".tabing-scroll-track",
            end: "top 30%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        endTargets.forEach((endTarget, i) => {
          if (!endTarget) return;
          const startTarget = startTargets[i] || startTargets[startTargets.length - 1];

          const ball = document.createElement("div");
          ball.className = "ghost-ball";
          Object.assign(ball.style, {
            width: "30px",
            height: "30px",
            backgroundColor: colors[i % colors.length],
            position: "fixed",
            top: "0px",
            left: "0px",
            borderRadius: "7px",
            zIndex: "999999",
            opacity: "0",
            pointerEvents: "none",
          });
          document.body.appendChild(ball);
          ghostBalls.push(ball);

          bridgeTl.to(ball, { opacity: 1, duration: 0.01 }, 0);
          bridgeTl.fromTo(
            ball,
            {
              scale: 1,
              borderRadius: "7px",
              x: () => {
                const rect = startTarget.getBoundingClientRect();
                return rect.left + 30;
              },
              y: () => {
                const rect = startTarget.getBoundingClientRect();
                return rect.top + rect.height / 2 - 15;
              },
            },
            {
              scale: 1.5,
              borderRadius: "50%",
              x: () => {
                const rect = endTarget.getBoundingClientRect();
                return rect.left + rect.width / 2 - 15;
              },
              y: () => {
                const rect = endTarget.getBoundingClientRect();
                return rect.top - 10;
              },
              ease: "power1.out",
              duration: 2,
            },
            0
          );
          bridgeTl.to(ball, { opacity: 0, duration: 0.01 }, "-=0.15");
        });

        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", handleResize);

        return () => {
          ghostBalls.forEach((ball) => ball.parentNode && ball.parentNode.removeChild(ball));
          window.removeEventListener("resize", handleResize);
        };
      });

      // ---------------- Mobile ----------------
      mm.add("(max-width: 767px)", () => {
        const ghostBalls = [];
        for (let i = 0; i < 3; i++) {
          const ball = document.createElement("div");
          ball.className = "ghost-ball";
          Object.assign(ball.style, {
            width: "30px",
            height: "30px",
            backgroundColor: colors[i],
            position: "fixed",
            top: "0px",
            left: "0px",
            borderRadius: "50%",
            zIndex: "999999",
            opacity: "0",
            pointerEvents: "none",
          });
          document.body.appendChild(ball);
          ghostBalls.push(ball);
        }

        let bridgeTl;

        function initGhostTransition() {
          const caseBoxes = [
            document.querySelector(".caseStudySwiper .case_study_box1 .brand-logo"),
            document.querySelector(".caseStudySwiper .case_study_box2 .brand-logo"),
            document.querySelector(".caseStudySwiper .case_study_box3 .brand-logo"),
          ];
          const serviceBlocks = document.querySelectorAll(".mobile-services-section .mobile-service-block");
          if (!caseBoxes[0] || serviceBlocks.length < 3) return;

          const originBoxes = [
            serviceBlocks[0].querySelector(".dotted-slot"),
            serviceBlocks[1].querySelector(".dotted-slot"),
            serviceBlocks[2].querySelector(".dotted-slot"),
          ];
          if (!originBoxes[0]) return;

          bridgeTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".mobile-sticky-track",
              start: "100% bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: false,
            },
          });

          ghostBalls.forEach((ball, i) => {
            if (!caseBoxes[i] || !originBoxes[i]) return;

            bridgeTl.fromTo(ball, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.inOut" }, 0);
            bridgeTl.fromTo(
              ball,
              {
                scale: 1,
                x: () => {
                  const rect = originBoxes[i].getBoundingClientRect();
                  return rect.left + rect.width / 2 - 15;
                },
                y: () => {
                  const rect = originBoxes[i].getBoundingClientRect();
                  return rect.top + rect.height / 2 - 15;
                },
              },
              {
                scale: 1.5,
                x: () => {
                  const rect = caseBoxes[i].getBoundingClientRect();
                  return rect.left + rect.width / 2 - 15;
                },
                y: () => {
                  const rect = caseBoxes[i].getBoundingClientRect();
                  return rect.top + rect.height / 2 - 15;
                },
                ease: "power2.inOut",
                duration: 2,
              },
              0
            );
            bridgeTl.to(ball, { opacity: 0, duration: 0.2 }, 1.8);
          });
        }

        const timer = setTimeout(initGhostTransition, 600);

        return () => {
          clearTimeout(timer);
          if (bridgeTl) {
            bridgeTl.scrollTrigger && bridgeTl.scrollTrigger.kill();
            bridgeTl.kill();
          }
          ghostBalls.forEach((ball) => ball.parentNode && ball.parentNode.removeChild(ball));
        };
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
