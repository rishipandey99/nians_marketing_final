import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import star from "../assets/images/star.webp";
import adityaBirla from "../assets/images/aditya-birla.webp";
import max from "../assets/images/max.webp";
import tata from "../assets/images/tata.webp";
import hero from "../assets/images/hero.webp";
import shl from "../assets/images/shl.webp";
import housing from "../assets/images/housing.webp";
import oyo from "../assets/images/oyo.webp";

const BRANDS = [
  { src: adityaBirla, alt: "Aditya Birla" },
  { src: max, alt: "Max Healthcare" },
  { src: tata, alt: "Tata" },
  { src: hero, alt: "Hero MotoCorp" },
  { src: shl, alt: "SHL" },
  { src: housing, alt: "Housing" },
  { src: oyo, alt: "OYO" },
];

export default function TrustedBrands() {
  return (
    <section className="global_brands">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mx-auto text-center">
            <ul className="star">
              {Array.from({ length: 5 }).map((_, i) => (
                <li key={i}>
                  <img src={star} alt="star" className="img-fluid" loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
          <div className="col-12 text-center">
            <h3>trusted by global brands</h3>

            {/* Desktop logos */}
            <ul className="brand_logos d-none d-md-flex">
              {BRANDS.map((brand) => (
                <li key={brand.alt}>
                  <img src={brand.src} alt={brand.alt} className="img-fluid" loading="lazy" />
                </li>
              ))}
            </ul>

            {/* Mobile swiper */}
            <div className="d-block d-md-none">
              <Swiper
                className="brand-swiper"
                modules={[Autoplay]}
                slidesPerView={2.3}
                spaceBetween={10}
                loop
                speed={1000}
                autoplay={{ delay: 2500 }}
                breakpoints={{
                  480: { slidesPerView: 3.3, spaceBetween: 10 },
                }}
              >
                {BRANDS.map((brand) => (
                  <SwiperSlide key={brand.alt}>
                    <img src={brand.src} alt={brand.alt} className="img-fluid" loading="lazy" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
