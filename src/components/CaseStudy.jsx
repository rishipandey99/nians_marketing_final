import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import jkMaxLogo from "../assets/images/logo-jk-max.webp";
import jkMaxx from "../assets/images/jk-maxx.webp";
import artboard from "../assets/images/artboard-1-1.webp";
import freedo from "../assets/images/freedo-1-1.webp";
import housingComLogo from "../assets/images/housing-com-logo.webp";
import housing1 from "../assets/images/housing-1.webp";

gsap.registerPlugin(ScrollTrigger);

const CASE_STUDIES = [
  {
    id: "case_study_box1",
    logo: jkMaxLogo,
    image: jkMaxx,
    imageAlt: "JK Maxx Paints Campaign",
    stats: [
      { value: "1.17B", label: "Impressions" },
      { value: "246M", label: "Total Reach" },
      { value: "1B+", label: "Views" },
      { value: "5.3M", label: "Clicks" },
    ],
  },
  {
    id: "case_study_box2",
    logo: artboard,
    image: freedo,
    imageAlt: "Freedo campaign",
    stats: [
      { value: "310K+", label: "App Installs" },
      { value: "57,554", label: "Total Bookings" },
      { value: "3.6M", label: "Traffic Generated" },
      { value: "1.3M", label: "New Users Acquired" },
    ],
  },
  {
    id: "case_study_box3",
    logo: housingComLogo,
    image: housing1,
    imageAlt: "Housing.com campaign",
    stats: [
      { value: "1653%", label: "Increment in Traffic" },
      { value: "14k+", label: "Increase in Backlinks" },
      { value: "2400+", label: "Keywords in top 3" },
      { value: "5000+", label: "Keywords in Top 10" },
    ],
  },
];

function CaseStudyCard({ study }) {
  return (
    <div className={`case_study_box ${study.id}`}>
      <img src={study.logo} alt={study.imageAlt} className="img-fluid brand-logo" loading="lazy" />
      <div className="campaign_stats row text-center mt-3 mb-3">
        {study.stats.map((stat) => (
          <div className="col-6 mb-3" key={stat.label}>
            <h4 className="fw-bold mb-0">{stat.value}</h4>
            <span className="text-muted small">{stat.label}</span>
          </div>
        ))}
      </div>
      <img src={study.image} alt={study.imageAlt} className="img-fluid" loading="lazy" />
    </div>
  );
}

export default function CaseStudy() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Bubble color-fill reveal on desktop
      gsap.fromTo(
        ".case-study .case_study_box",
        { "--bubble-size": "0%" },
        {
          "--bubble-size": "150%",
          ease: "none",
          scrollTrigger: {
            trigger: ".case-study.desktop-case-study",
            start: "top 60%",
            end: "center 40%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );

      // Mobile equivalent
      let mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          ".mobile-case-study-section .case_study_box",
          { "--bubble-size": "0%" },
          {
            "--bubble-size": "150%",
            ease: "none",
            scrollTrigger: {
              trigger: ".mobile-case-study-section",
              start: "top 90%",
              end: "center 40%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // in-view toggle for image fade-in
      ScrollTrigger.create({
        trigger: ".case-study.desktop-case-study",
        start: "top 55%",
        end: "bottom 0%",
        onEnter: (self) => self.trigger.classList.add("in-view"),
        onLeaveBack: (self) => self.trigger.classList.remove("in-view"),
      });

      // Floating bubbles moving into the case study cards on scroll-out
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".case-study.desktop-case-study",
          start: "bottom 10%",
          end: "bottom 0%",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      tl.to(".bubble1", { x: "30.3vw", y: "15vh", duration: 3, ease: "power2.inOut" }, "move")
        .to(".bubble2", { x: "0vw", y: "15vh", duration: 3, ease: "power2.inOut" }, "move")
        .to(".bubble3", { x: "-33.3vw", y: "15vh", duration: 3, ease: "power2.inOut" }, "move")
        .to(".bubble", { backgroundColor: "#ffffff", opacity: 1, duration: 5, ease: "power2.out" }, "move");
      tl.to(".bubble", { backgroundColor: "#ffffff", opacity: 1, duration: 0.2, ease: "power2.out" });
      tl.to(".bubble", { opacity: 0, scale: 0.5, duration: 1, ease: "power2.out" });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Desktop version */}
      <section className="case-study desktop-case-study pt-0 position-relative d-none d-md-block" style={{ background: "#fff" }}>
        <div className="container-fluid">
          <div className="row">
            {CASE_STUDIES.map((study, i) => (
              <div className={`col-md-4 p-1 ${i === 0 ? "ps-0" : ""} ${i === 2 ? "pe-0" : ""}`} key={study.id}>
                <CaseStudyCard study={study} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating bubbles */}
      <div className="bubble-wrapper d-none d-md-block">
        <div className="bubble bubble1"></div>
        <div className="bubble bubble2"></div>
        <div className="bubble bubble3"></div>
      </div>

      {/* Mobile version */}
      <section className="case-study pt-0 position-relative d-block d-md-none" style={{ background: "#fff" }}>
        <div className="container-fluid">
          <div className="mobile-case-study-section row">
            <div className="col-12 p-0">
              <Swiper
                className="caseStudySwiper"
                modules={[Pagination]}
                slidesPerView={1.15}
                spaceBetween={15}
                grabCursor
                pagination={{ clickable: true }}
              >
                {CASE_STUDIES.map((study) => (
                  <SwiperSlide key={study.id}>
                    <CaseStudyCard study={study} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
