import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import maxClient from "../assets/images/testi-max3.webp";
import maxLogo from "../assets/images/testi-max-logo.webp";
import mridul from "../assets/images/testi-mridul.webp";
import oyoLogo from "../assets/images/testi-oyo-logo.webp";
import nandani from "../assets/images/testi-nandani.webp";
import apolloLogo from "../assets/images/testi-apollo-logo.webp";
import augustine from "../assets/images/testi-augustine.webp";
import housingLogo from "../assets/images/testi-housing-logo.webp";
import munmun from "../assets/images/testi-munmun.webp";
import tataLogo from "../assets/images/testi-tata-logo.webp";
import suraj from "../assets/images/testi-suraj.jpg";
import baidyanathLogo from "../assets/images/testi-baidyanath-logo.webp";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    name: "Mohit Khatodiya",
    role: "Deputy Manager - Digital Marketing",
    avatar: maxClient,
    brandLogo: maxLogo,
    quoteTitle: "Highly recommended haven for Teamwork",
    quote:
      "Team Nians (formerly Technians) is a haven for teamwork where collaborative juices are constant inspirations to drive another set of positive results. While working with them we experienced professionalism and accurate project deliveries. The team strategized on our required achievements and studied the appropriate target audience. Through the acquired information, they placed us and our specialties in the healthcare community and satiated our curiosities. I would highly recommend The Agency Nians.",
  },
  {
    name: "MRIDUL RANJAN SAHU",
    role: "Marketing Manager",
    avatar: mridul,
    brandLogo: oyoLogo,
    quoteTitle: "Excellent team & on-time deliveries",
    quote:
      "The team was really supportive, no one hesitates to execute new things. You were a great support to get things done on time. Also, understanding the criticality of the situation and get things done out of the way was the best part of this team.",
  },
  {
    name: "Nandani Durgesh",
    role: "Lead- Marketing",
    avatar: nandani,
    brandLogo: apolloLogo,
    quoteTitle: "Stellar delivery of International Patient Services",
    quote:
      "Big kudos for the stellar execution of the International Patient Services section- it's looking incredible and already creating an impact. Truly a remarkable job by your team! The end result truly reflects the hard work, expertise, and creativity your team has poured into this project. It's already receiving great feedback, and we're thrilled with how it has turned out. Your team's ability to bring our vision to life while maintaining such high standards is commendable. It's been an absolute pleasure working with such a talented and committed group of professionals. Looking forward to collaborating on more exciting projects in the future and achieving even greater milestones together.",
  },
  {
    name: "Augustine S Lobo",
    role: "Manager - SEO & Marketing Grow",
    avatar: augustine,
    brandLogo: housingLogo,
    quoteTitle: "Splendid strategies & ideal execution",
    quote:
      "We worked with Nians (formerly Technians) for nearly a year. We sought their efforts and creativity for our Off-Page SEO activities. They did a splendid job with the plan. And they also went on to execute that plan for months in a great manner. The Off-Page strategies were totally white hat and user-focussed.",
  },
  {
    name: "Munmun Pal",
    role: "Additional Divisional Manager",
    avatar: munmun,
    brandLogo: tataLogo,
    quoteTitle: "Impressionable Website Delivery",
    quote:
      "It was a great experience working with Nians (formerly Technians). Aesthetic and systematic website design delivering to client requirements was professionally done. The team was agile, responsive and responded well to our delivery needs.",
  },
  {
    name: "Suraj Singh Kunwar",
    role: "Manager - Digital Marketing",
    avatar: suraj,
    brandLogo: baidyanathLogo,
    quoteTitle: "A Partnership That Transformed Our Digital Presence",
    quote:
      "Working with Nians (formerly Technians) has been transformative for our social media presence. They truly understand our brand's legacy and have consistently created engaging content that resonates with our audience. The creative strategies and innovative campaigns they bring to the table have significantly enhanced our online visibility and customer engagement. We're thrilled to have found a team that shares our vision and works tirelessly to bring it to life.",
  },
];

export default function Testimonials() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.innerWidth <= 767) {
        ScrollTrigger.normalizeScroll(true);
      }

      let mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 769px)",
          mobile: "(max-width: 768px)",
        },
        (context) => {
          const { mobile } = context.conditions;
          const cards = gsap.utils.toArray(".testimonial-card");

          cards.forEach((card, index) => {
            const startValue = mobile ? "center 10%" : "center -20%";
            const endValue = mobile ? "bottom 0%" : "bottom -40%";

            ScrollTrigger.create({
              trigger: card,
              start: startValue,
              end: endValue,
              onUpdate: (self) => {
                if (self.progress > 0.35) setActive(index);
              },
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            });
          });

          function setActive(activeIndex) {
            cards.forEach((card, i) => {
              gsap.killTweensOf(card);
              if (i === activeIndex) {
                gsap.to(card, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" });
              } else if (i === activeIndex - 1) {
                gsap.to(card, { opacity: 0.2, scale: 0.9, duration: 0.35, ease: "power2.out" });
              } else if (i < activeIndex - 1) {
                gsap.to(card, { opacity: 0, scale: 0.8, duration: 0.35, ease: "power2.out" });
              } else {
                gsap.to(card, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
              }
            });
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="testimonial">
      <div className="container">
        <h2 className="section-title">
          What Our
          <br />
          Clients <span>Say</span>
        </h2>
        <div className="stack-container" id="stack-wrapper">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                  <img src={t.avatar} alt={t.name} className="img-fluid" style={{ borderRadius: "50%" }} loading="lazy" />
                  <div>
                    <h3>{t.name}</h3>
                    <h6>{t.role}</h6>
                  </div>
                </div>
                <div className="text-end">
                  <img src={t.brandLogo} alt={`${t.name} brand`} className="img-fluid brand-logo" loading="lazy" />
                </div>
              </div>
              <div>
                <p>
                  <b>{t.quoteTitle}</b>
                </p>
                <p>"{t.quote}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
