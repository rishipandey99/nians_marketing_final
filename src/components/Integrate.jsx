import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import megaphone from "../assets/images/megaphone.webp";
import mail from "../assets/images/mail.webp";
import photo from "../assets/images/photo.webp";
import brand2 from "../assets/images/brand-2.webp";
import crm from "../assets/images/crm.webp";
import chatAi from "../assets/images/chat-ai.webp";
import ticket from "../assets/images/ticket.webp";
import mediaLogo from "../assets/images/media-removebg.webp";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_CARDS = [
  { img: megaphone, alt: "Ads", label: "Ads" },
  { img: mail, alt: "Email distribution", label: <>Email <br /> distribution</> },
  { img: photo, alt: "Social media", label: <>Social <br /> media</> },
  { img: crm, alt: "CRM", label: "CRM" },
  { img: chatAi, alt: "Chat bot", label: "Chat bot" },
  { img: ticket, alt: "Tickets operator", label: <>Tickets <br /> operator</> },
];

export default function Integrate() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".integrate-section .brand-center-img", {
        y: -120,
        opacity: 0,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".integrate-section",
          start: "top 60%",
          end: "top 20%",
          scrub: 1.5,
        },
      });
      gsap.from(".card-ads, .card-email, .card-social", {
        x: -160,
        opacity: 0,
        stagger: 0.15,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".integrate-section",
          start: "top 60%",
          end: "top 10%",
          scrub: 1.5,
        },
      });
      gsap.from(".card-crm, .card-chat, .card-tickets", {
        x: 160,
        opacity: 0,
        stagger: 0.15,
        ease: "power1.out",
        scrollTrigger: {
          trigger: ".integrate-section",
          start: "top 60%",
          end: "top 10%",
          scrub: 1.5,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Desktop version */}
      <section className="integrate integrate-section d-none d-md-block">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-7 text-center mx-auto">
              <h1>Stop Juggling Channels.</h1>
              <p>Start Running a System.</p>
            </div>
          </div>

          {/* Cards + lottie area */}
          <div className="integrate-stage" id="brand_logo">
            {/* Lottie animated lines */}
            <dotlottie-wc
              src="/lottie/integrate.lottie"
              id="brandLogoLottie"
              speed="2"
              loop
              autoplay
              loading="lazy"
            ></dotlottie-wc>

            {/* Left cards */}
            <div className="svc-card card-ads">
              <img src={megaphone} alt="Ads" className="img-fluid" loading="lazy" />
              <span>Ads</span>
            </div>
            <div className="svc-card card-email">
              <img src={mail} alt="Email distribution" className="img-fluid" loading="lazy" />
              <span>Email<br />distribution</span>
            </div>
            <div className="svc-card card-social">
              <img src={photo} alt="Social media" className="img-fluid" loading="lazy" />
              <span>Social<br />media</span>
            </div>

            {/* Center brand card */}
            <div className="brand-center">
              <img src={brand2} alt="Your Brand" className="img-fluid brand-center-img" loading="lazy" />
            </div>

            {/* Right cards */}
            <div className="svc-card card-crm">
              <img src={crm} alt="CRM" className="img-fluid" loading="lazy" />
              <span>CRM</span>
            </div>
            <div className="svc-card card-chat">
              <img src={chatAi} alt="Chat bot" className="img-fluid" loading="lazy" />
              <span>Chat bot</span>
            </div>
            <div className="svc-card card-tickets">
              <img src={ticket} alt="Tickets operator" className="img-fluid" loading="lazy" />
              <span>Tickets<br />operator</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile version */}
      <section className="integrate d-block d-md-none" style={{ backgroundColor: "#f8f9fa", padding: "40px 0" }}>
        <div className="container-fluid">
          <div className="row g-2 text-center px-2">
            {MOBILE_CARDS.slice(0, 3).map((s) => (
              <div className="col-4" key={s.alt}>
                <div className="mobile_service_card">
                  <img src={s.img} alt={s.alt} className="img-fluid" loading="lazy" />
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
            <div className="col-12 my-2">
              <div className="mobile_brand_card">
                <img src={mediaLogo} alt="Brand Logo" className="img-fluid" loading="lazy" />
              </div>
            </div>
            {MOBILE_CARDS.slice(3, 6).map((s) => (
              <div className="col-4" key={s.alt}>
                <div className="mobile_service_card">
                  <img src={s.img} alt={s.alt} className="img-fluid" loading="lazy" />
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
