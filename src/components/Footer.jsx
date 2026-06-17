import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import twitterIcon from "../assets/images/twitter_new.webp";
import partner1 from "../assets/images/partner-1.webp";
import partner2 from "../assets/images/partner-2.webp";
import partner3 from "../assets/images/partner-3.webp";
import partner4 from "../assets/images/partner-4.webp";
import partner5 from "../assets/images/partner-5.webp";
import partner6 from "../assets/images/partner-6.webp";
import partner7 from "../assets/images/partner-7.webp";
import partner8 from "../assets/images/partner-8.webp";
import partner9 from "../assets/images/partner-9.webp";

const PARTNER_LOGOS = [partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner8, partner9];

const LOCATIONS = [
  {
    city: "Gurgaon",
    address: "1101, 11th Floor, Welldone Techpark, Sohna road, Sector 48, Gurgaon, Haryana, 122018",
  },
  {
    city: "Mumbai",
    address: "Technopolis Knowledge Park, 5th floor, Hanuman Nagar, Andheri East, Mumbai, Maharashtra, 400093",
  },
  {
    city: "Bengaluru",
    address: "Prestige Atlanta, 80 Feet Rd, Koramangala 1A Block, Bengaluru, KA 560034",
  },
];

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 mb-5 mb-lg-0">
            <h4 className="footer-title">Contact Details</h4>
            <div className="sub-title">Sales Queries</div>
            <div className="phone-box">
              <a href="tel:+919899920599" style={{ textDecoration: "none", color: "#212529" }}>
                9899920599
              </a>
            </div>

            <h4 className="footer-title mt-5">Stay Connected</h4>
            <div className="social-links">
              <a href="https://www.linkedin.com/company/nians/posts/?feedView=all" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://www.instagram.com/nians.official/" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="https://x.com/NiansOfficial" target="_blank" rel="noopener noreferrer">
                <img src={twitterIcon} alt="Twitter / X" style={{ height: 25, filter: "brightness(0)" }} loading="lazy" />
              </a>
              <a href="https://www.facebook.com/Nians.Official" target="_blank" rel="noopener noreferrer">
                <i className="fa-brands fa-facebook-f" style={{ fontSize: 28 }}></i>
              </a>
            </div>
          </div>

          <div className="col-lg-9">
            <h4 className="footer-title">Our Locations</h4>
            <div className="locations-container">
              <div className="row">
                {LOCATIONS.map((loc) => (
                  <div className="col-md-4 location-item" key={loc.city}>
                    <div className="location-name">
                      <i className="fa-solid fa-location-dot"></i> {loc.city}
                    </div>
                    <div className="address-text">{loc.address}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="partner-section">
              <h4 className="footer-title">Partner Ecosystem</h4>
              <Swiper
                className="footer_logo"
                modules={[Autoplay]}
                loop
                slidesPerView={3}
                spaceBetween={10}
                speed={1000}
                autoplay={{ delay: 3000 }}
                breakpoints={{
                  768: { slidesPerView: 5 },
                  1280: { slidesPerView: 5 },
                }}
              >
                {PARTNER_LOGOS.map((logo, i) => (
                  <SwiperSlide key={i} className="partner-logos">
                    <img src={logo} alt={`Partner ${i + 1}`} className="logo-item img-fluid" loading="lazy" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
