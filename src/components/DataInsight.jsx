import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Grid } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import data1 from "../assets/images/data-1.webp";
import data2 from "../assets/images/data-2.webp";
import data3 from "../assets/images/data-3.webp";
import data4 from "../assets/images/data-4.webp";
import data5 from "../assets/images/data-5.webp";
import data6 from "../assets/images/data-6.webp";
import niansLogo from "../assets/images/nians_logo.webp";

gsap.registerPlugin(ScrollTrigger);

export default function DataInsight() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(section.querySelectorAll(".d-flex > ul:not(.mt)"), {
        y: -220,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(section.querySelector(".center_logo"), {
        y: 20,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.to(section.querySelectorAll(".d-flex > ul.mt"), {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Desktop version */}
      <section className="always_do d-none d-md-block" ref={sectionRef}>
        <div className="container">
          <div className="row">
            <div className="col-md-7 mx-auto">
              <div className="heading-wrap align-center">
                <h2 className="heading">
                  <span className="word">Data That Turns</span>
                  <span className="line line-2">
                    <p>
                      <span className="word yellow_text">Insight</span>{" "}
                      <span className="word fw-400">Into Real</span>
                    </p>
                    <span className="word fw-400"> Revenue.</span>
                  </span>
                </h2>
                <div className="hero-subheading-wrap">
                  <p className="txt-32 text-center" style={{ fontSize: 25, margin: "auto", textAlign: "center" }}>
                    Every campaign we run lives and breathes through data.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-12 chart_list">
              <div className="row">
                <div className="col-md-4 p-2 mt-lg-5">
                  <div className="d-flex gap-2 justify-content-end">
                    <ul>
                      <li><img src={data2} alt="stat" className="img-fluid" loading="lazy" /></li>
                      <li><img src={data5} alt="stat" className="img-fluid" loading="lazy" /></li>
                    </ul>
                    <ul className="mt">
                      <li><img src={data6} alt="stat" className="img-fluid" loading="lazy" /></li>
                    </ul>
                  </div>
                </div>

                <div className="col-md-4 p-2">
                  <div className="center_logo d-flex flex-column align-items-center">
                    <img
                      src={niansLogo}
                      alt="Nians Logo"
                      className="img-fluid"
                      style={{ width: 210, maxWidth: 210, display: "flex", alignItems: "center", justifyContent: "center", margin: "50px auto auto", height: "auto" }}
                      loading="lazy"
                    />
                    <div className="starting-balls-container d-flex flex-row justify-content-center gap-3">
                      <div className="three-ball-hide bg-red"></div>
                      <div className="three-ball-hide bg-blue"></div>
                      <div className="three-ball-hide bg-purple"></div>
                    </div>
                  </div>
                </div>

                <div className="col-md-4 p-2 mt-lg-5">
                  <div className="d-flex gap-2 justify-content-start">
                    <ul className="mt">
                      <li><img src={data3} alt="stat" className="img-fluid" loading="lazy" /></li>
                    </ul>
                    <ul>
                      <li><img src={data1} alt="stat" className="img-fluid" loading="lazy" /></li>
                      <li><img src={data4} alt="stat" className="img-fluid" loading="lazy" /></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile version */}
      <section className="always_do d-block d-md-none" style={{ backgroundColor: "#042446", padding: "50px 0", color: "#fff" }}>
        <div className="container">
          <div className="row">
            <div className="col-md-7 mx-auto">
              <div className="heading-wrap align-center text-center">
                <h2 className="heading fw-bold" style={{ fontSize: 30 }}>
                  <span className="word text-uppercase">Data That Turns</span>
                  <br />
                  <span className="yellow_text" style={{ fontSize: 36 }}>Insight</span>{" "}
                  <span className="word fw-400 text-uppercase">Into Real Revenue.</span>
                </h2>
                <div className="hero-subheading-wrap mt-3">
                  <p className="txt-32 text-center" style={{ fontSize: 18, margin: "auto" }}>
                    Every campaign we run lives and breathes through data.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 px-0">
              <Swiper
                className="alwaysDoSwiper"
                modules={[Pagination, Grid]}
                slidesPerView={2}
                grid={{ rows: 2, fill: "row" }}
                spaceBetween={5}
                pagination={{ clickable: true }}
              >
                {[data6, data5, data4, data3, data2, data1].map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="d-flex p-1">
                      <div className="mobile-chart-box">
                        <img src={img} alt="stat" className="img-fluid w-100" loading="lazy" />
                      </div>
                    </div>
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
