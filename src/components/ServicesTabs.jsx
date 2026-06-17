import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: "paid-ads",
    title: "Paid Ads",
    color: "#FF4D4D",
    ballClass: "bg-red",
    items: ["Meta Ads", "Google Ads", "Programmatic Ads", "Brand Awareness", "Lead Generation", "OTT Ads"],
    lottie: "dm.lottie",
  },
  {
    id: "seo",
    title: "SEO",
    color: "#4D4DFF",
    ballClass: "bg-blue",
    items: ["AEO", "Traffic", "Improve Ranking", "Organic Growth", "Landing Page Optimization"],
    lottie: "seo.lottie",
  },
  {
    id: "smm",
    title: "SMM",
    color: "#A020F0",
    ballClass: "bg-purple",
    items: ["UGC Marketing", "Meme & Trend Marketing", "ORM", "Automation", "Organic Marketing", "Influencer Marketing"],
    lottie: "smm.lottie",
  },
];

function LottiePlaceholder({ file, className = "" }) {
  // dotlottie-wc is a web component loaded globally via <script type="module">
  // in index.html. We render it directly so it works without extra React wrappers.
  return (
    <dotlottie-wc
      src={`/lottie/${file}`}
      speed="1"
      loop
      autoplay
      style={{ width: "100%", maxWidth: 700, height: "420px" }}
      className={`mx-auto d-block ${className}`}
    ></dotlottie-wc>
  );
}

export default function ServicesTabs() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function getAutoHeight(element) {
      gsap.set(element, { height: "auto" });
      const height = element.offsetHeight;
      gsap.set(element, { height: 0 });
      return height;
    }

    let masterTl;
    let dropTl;

    function initGSAP() {
      if (masterTl) {
        masterTl.scrollTrigger && masterTl.scrollTrigger.kill();
        masterTl.kill();
      }
      if (dropTl) {
        dropTl.scrollTrigger && dropTl.scrollTrigger.kill();
        dropTl.kill();
      }

      gsap.set(".ball, .acc-item, .acc-content, .acc-header > span, .visual-item, .desktop-tabing li, .dotted-slot, .three-ball-hide", {
        clearProps: "all",
      });
      gsap.set(".desktop-tabing .acc-item, .desktop-tabing .acc-header", { overflow: "visible" });
      gsap.set(".desktop-tabing .ball", { zIndex: 9999, position: "relative" });

      if (window.innerWidth <= 767) return;

      const accItems = track.querySelectorAll(".acc-item");
      const visuals = track.querySelectorAll(".visual-item");
      const balls = track.querySelectorAll(".ball");
      const hideBalls = document.querySelectorAll(".starting-balls-container .three-ball-hide");

      if (!accItems.length || !balls.length) return;

      const headerHeight = track.querySelector(".acc-header").offsetHeight;
      const accItemStyle = window.getComputedStyle(accItems[0]);
      const marginBottom = parseFloat(accItemStyle.marginBottom) || 0;
      const slideUpDistance = headerHeight + marginBottom;

      balls.forEach((ball, index) => {
        const ballRect = ball.getBoundingClientRect();
        let diffStartX = 0;
        let diffStartY = 0;
        if (hideBalls[index]) {
          const hideRect = hideBalls[index].getBoundingClientRect();
          diffStartX = hideRect.left + hideRect.width / 2 - (ballRect.left + ballRect.width / 2);
          diffStartY = hideRect.top + hideRect.height / 2 - (ballRect.top + ballRect.height / 2);
        }
        gsap.set(ball, { x: diffStartX, y: diffStartY, opacity: 0, scale: 0.4, borderRadius: "50%" });
      });

      dropTl = gsap.timeline({
        scrollTrigger: {
          trigger: track.querySelector(".personal-tabing-section"),
          start: "top 55%",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      dropTl
        .to(hideBalls, { opacity: 0, duration: 0.01 }, 0)
        .to(balls, { opacity: 1, duration: 0.01 }, 0)
        .to(balls, { x: 0, y: 0, scale: 1, borderRadius: "7px", duration: 1, ease: "power2.out" }, 0);

      masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      masterTl.addLabel("start");

      accItems.forEach((item, index) => {
        const content = item.querySelector(".acc-content");
        const lis = content.querySelectorAll("li");
        const h = getAutoHeight(content);
        const vis = visuals[index];
        const span = item.querySelector(".acc-header > span");
        const targetColor = item.getAttribute("data-color") || "#000";
        const phaseLabel = "phase" + index;

        if (index === 0) {
          masterTl
            .addLabel(phaseLabel, "start+=0.1")
            .to(span, { color: targetColor, duration: 0.3 }, phaseLabel)
            .to(content, { height: h, duration: 0.6, ease: "power2.inOut" }, phaseLabel)
            .to(vis, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, phaseLabel)
            .to(lis, { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" }, phaseLabel + "+=0.2");
        } else {
          const prevItem = accItems[index - 1];
          const prevContent = prevItem.querySelector(".acc-content");
          const prevLis = prevContent.querySelectorAll("li");
          const prevVis = visuals[index - 1];
          const prevSpan = prevItem.querySelector(".acc-header > span");
          const prevSlot = prevItem.querySelector(".dotted-slot");
          const prevBall = prevItem.querySelector(".ball");

          masterTl
            .addLabel(phaseLabel, "+=0.5")
            .to(prevLis, { opacity: 0, x: -20, duration: 0.3, stagger: -0.05 }, phaseLabel)
            .to(prevContent, { height: 0, duration: 0.6, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(prevSpan, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(prevSlot, { borderColor: "transparent", duration: 0.6, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(prevBall, { opacity: 0, duration: 0.1, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(prevItem, { marginTop: -slideUpDistance, duration: 0.6, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(prevVis, { opacity: 0, scale: 0.95, duration: 0.4 }, phaseLabel)
            .to(span, { color: targetColor, duration: 0.3 }, phaseLabel + "+=0.2")
            .to(content, { height: h, duration: 0.6, ease: "power2.inOut" }, phaseLabel + "+=0.2")
            .to(vis, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, phaseLabel + "+=0.2")
            .to(lis, { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: "power2.out" }, phaseLabel + "+=0.4");
        }
      });

      const lastIdx = accItems.length - 1;
      const lastItem = accItems[lastIdx];
      const lastContent = lastItem.querySelector(".acc-content");
      const lastLis = lastContent.querySelectorAll("li");
      const lastVis = visuals[lastIdx];
      const lastSpan = lastItem.querySelector(".acc-header > span");
      const lastSlot = lastItem.querySelector(".dotted-slot");

      masterTl
        .addLabel("outro", "+=0.5")
        .to(lastLis, { opacity: 1, x: -20, duration: 0.3, stagger: -0.05 }, "outro")
        .to(lastContent, { height: "auto", duration: 0.6, ease: "power2.inOut" }, "outro+=0.2")
        .to(lastSpan, { opacity: 1, duration: 0.6, ease: "power2.inOut" }, "outro+=0.2")
        .to(lastSlot, { borderColor: "transparent", duration: 0.6, ease: "power2.inOut" }, "outro+=0.2")
        .to(lastVis, { opacity: 1, scale: 0.95, duration: 0.4 }, "outro");
    }

    initGSAP();

    // -------------------- Mobile sticky accordion timeline --------------------
    let mobileTl;
    const mobileCtx = gsap.context(() => {
      let mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
        const stickyTrack = document.querySelector(".mobile-sticky-track");
        const mobileBlocks = document.querySelectorAll(".mobile-services-section .mobile-service-block");
        const mobileBalls = document.querySelectorAll(".mobile-services-section .ball");
        if (!stickyTrack || mobileBlocks.length === 0) return;

        const isIPhone = /iPhone/.test(navigator.userAgent);
        const dynamicStart = isIPhone ? "top -30%" : "top 40%";
        if (isIPhone) stickyTrack.style.minHeight = "450vh";

        gsap.set(mobileBalls, { display: "block", position: "relative", y: -600, x: 0, opacity: 0, scale: 0.5 });

        mobileBlocks.forEach((block) => {
          gsap.set(block.querySelector(".mobile-list"), { height: 0, autoAlpha: 0 });
          gsap.set(block.querySelector(".mobile-visual"), { height: 0, autoAlpha: 0, scale: 0.8, marginTop: 0 });
          gsap.set(block.querySelector(".acc-header span"), { color: "#000" });
          gsap.set(block.querySelectorAll(".mobile-list li"), { y: 15, autoAlpha: 0 });
        });

        const getAutoHeight = (el) => {
          gsap.set(el, { height: "auto" });
          const h = el.offsetHeight;
          gsap.set(el, { height: 0 });
          return h;
        };

        mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: stickyTrack,
            start: dynamicStart,
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Phase 1: balls drop in
        mobileTl.to(mobileBalls, { y: 0, x: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" }, "start");

        // Phase 2: first block opens
        const c1 = mobileBlocks[0].querySelector(".dotted-slot");
        const l1 = mobileBlocks[0].querySelector(".mobile-list");
        const v1 = mobileBlocks[0].querySelector(".mobile-visual");

        mobileTl
          .to(mobileBlocks[0].querySelector(".acc-header span"), { color: c1, duration: 0.4 }, "start+=0.5")
          .to(l1, { height: () => getAutoHeight(l1), autoAlpha: 1, duration: 0.4 }, "start+=0.5")
          .to(mobileBlocks[0].querySelectorAll(".mobile-list li"), { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.4, ease: "power2.out" }, "start+=0.6")
          .to(v1, { height: () => getAutoHeight(v1), autoAlpha: 1, scale: 1, marginTop: 24, duration: 0.4 }, "start+=0.5");

        mobileTl.addLabel("step2", isIPhone ? "+=10.5" : "+=0.5");

        // Phase 3: first closes, second opens
        const c2 = mobileBlocks[1].querySelector(".dotted-slot");
        const l2 = mobileBlocks[1].querySelector(".mobile-list");
        const v2 = mobileBlocks[1].querySelector(".mobile-visual");

        mobileTl
          .to(l1, { height: 0, autoAlpha: 0, duration: 0.4 }, "step2")
          .to(mobileBlocks[0].querySelectorAll(".mobile-list li"), { y: 15, autoAlpha: 0, duration: 0.2 }, "step2")
          .to(v1, { height: 0, autoAlpha: 0, scale: 0.8, marginTop: 0, duration: 0.4 }, "step2")
          .to(mobileBlocks[0].querySelector(".acc-header span"), { color: "#000", duration: 0.4 }, "step2")
          .to(mobileBlocks[1].querySelector(".acc-header span"), { color: c2, duration: 0.4 }, "step2")
          .to(l2, { height: () => getAutoHeight(l2), autoAlpha: 1, duration: 0.4 }, "step2")
          .to(mobileBlocks[1].querySelectorAll(".mobile-list li"), { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.4, ease: "power2.out" }, "step2+=0.1")
          .to(v2, { height: () => getAutoHeight(v2), autoAlpha: 1, scale: 1, marginTop: 24, duration: 0.4 }, "step2");

        mobileTl.addLabel("step3", isIPhone ? "+=10.5" : "+=0.5");

        // Phase 4: second closes, third opens
        const c3 = mobileBlocks[2].querySelector(".dotted-slot");
        const l3 = mobileBlocks[2].querySelector(".mobile-list");
        const v3 = mobileBlocks[2].querySelector(".mobile-visual");

        mobileTl
          .to(l2, { height: 0, autoAlpha: 0, duration: 0.4 }, "step3")
          .to(mobileBlocks[1].querySelectorAll(".mobile-list li"), { y: 15, autoAlpha: 0, duration: 0.2 }, "step3")
          .to(v2, { height: 0, autoAlpha: 0, scale: 0.8, marginTop: 0, duration: 0.4 }, "step3")
          .to(mobileBlocks[1].querySelector(".acc-header span"), { color: "#000", duration: 0.4 }, "step3")
          .to(mobileBlocks[2].querySelector(".acc-header span"), { color: c3, duration: 0.4 }, "step3")
          .to(l3, { height: () => getAutoHeight(l3), autoAlpha: 1, duration: 0.4 }, "step3")
          .to(mobileBlocks[2].querySelectorAll(".mobile-list li"), { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.4, ease: "power2.out" }, "step3+=0.1")
          .to(v3, { height: () => getAutoHeight(v3), autoAlpha: 1, scale: 1, duration: 0.4 }, "step3");

        mobileTl.addLabel("endPause", "+=0.5");
        mobileTl.to({}, { duration: 0.1 }, "endPause");
      });
    });

    const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 500);

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initGSAP();
        ScrollTrigger.refresh();
      }, 250);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(refreshTimer);
      mobileCtx.revert();
      if (masterTl) {
        masterTl.scrollTrigger && masterTl.scrollTrigger.kill();
        masterTl.kill();
      }
      if (dropTl) {
        dropTl.scrollTrigger && dropTl.scrollTrigger.kill();
        dropTl.kill();
      }
    };
  }, []);

  return (
    <>
      {/* Desktop pinned/scroll accordion */}
      <div ref={trackRef} className="tabing-scroll-track d-none d-md-block desktop-tabing" style={{ height: "180vh", position: "relative" }}>
        <section className="personal-tabing-section sticky-top vh-100 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-md-5">
                {SERVICES.map((service) => (
                  <div className="acc-item" data-color={service.color} key={service.id}>
                    <div className="acc-header">
                      <div className="dotted-slot" data-color={service.color}>
                        <div className={`ball ${service.ballClass}`}></div>
                      </div>
                      <span style={{ color: "#000" }}>{service.title}</span>
                    </div>
                    <div className="acc-content">
                      <ul>
                        {service.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              <div className="col-md-7">
                <div className="visual-container">
                  {SERVICES.map((service) => (
                    <div className="visual-item" key={service.id}>
                      <div className="image-container">
                        <LottiePlaceholder file={service.lottie} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile sticky accordion */}
      <div className="mobile-sticky-track d-block d-md-none" style={{ position: "relative", minHeight: "140vh" }}>
        <section
          className="mobile-services-section sticky-top bg-white personal-tabing-section"
          style={{ height: "auto", overflow: "hidden", paddingTop: 80 }}
        >
          <div className="container px-4">
            <div className="accordion-scroll-wrapper">
              {SERVICES.map((service) => (
                <div className="mobile-service-block acc-item" key={service.id}>
                  <div className="acc-header">
                    <div className="dotted-slot" data-color={service.color}>
                      <div className={`ball ${service.ballClass}`}></div>
                    </div>
                    <span style={{ color: "#000" }}>{service.title}</span>
                  </div>
                  <div className="acc-content">
                    <ul className="mobile-list">
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <div className="mobile-visual text-center">
                      <LottiePlaceholder file={service.lottie} className="mobile-lottie" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
