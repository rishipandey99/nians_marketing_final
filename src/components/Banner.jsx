import { useState } from "react";
import trophy from "../assets/images/trophy.webp";
import internetIcon from "../assets/images/internet-1.webp";

const SERVICE_OPTIONS = [
  "Digital Marketing",
  "Lead Generation",
  "SEO",
  "Social Media Marketing",
  "Performance Marketing",
  "E-Commerce Marketing",
  "CRM/ERP Solution",
];

export default function Banner() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    employees: "",
    services: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Frontend-only: hook this up to your backend / form service of choice.
    console.log("Form submitted:", form);
    setSubmitted(true);
  };

  return (
    <section className="banner" id="top">
      <div className="container">
        <div className="row align-items-center">
          {/* Left: heading + stats */}
          <div className="col-md-6">
            <div className="banner_data">
              <h4>MAXIMISE YOUR BUSINESS GROWTH WITH,</h4>
              <h1>
                India's Top <br /> Digital <span>Marketing</span> <br /> Agency
              </h1>
              <p className="d-none d-md-block">
                Armed with AI-driven strategies and a sharp data-first mindset, we
                tackle the toughest challenges in the digital marketing arena. Watch
                your CAC drop while your revenue climbs, because growth isn't luck,
                it's a system we've perfected.
              </p>
              <p className="d-block d-md-none">
                We tackle the toughest digital marketing challenges using AI-driven
                strategies and a data-first mindset
              </p>
              <ul>
                <li>
                  <div>
                    <span>80+</span>Industry <br /> Awards Won
                  </div>
                  <img src={trophy} alt="Industry Awards" className="img-fluid" loading="lazy" />
                </li>
                <li>
                  <div>
                    <span>700+</span>Brands Served <br /> Across the Globe
                  </div>
                  <img
                    src={internetIcon}
                    alt="Brands Served"
                    className="img-fluid globe"
                    loading="lazy"
                  />
                </li>
              </ul>
            </div>
          </div>

          {/* Right: lead form */}
          <div className="col-md-6">
            <div className="form_div" id="headerform">
              <h2>Ready to Grow? Let's Start With a Conversation.</h2>
              <p>Growth is Closer Than You Think. Let's Talk.</p>

              {submitted ? (
                <div className="alert alert-success mb-0" role="alert">
                  Thanks! We'll get back to you shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name*"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email*"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone No.*"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                    <select
                      name="employees"
                      value={form.employees}
                      onChange={handleChange}
                    >
                      <option value="">No. of employees</option>
                      <option value="Self-employed">Self-employed</option>
                      <option value="1-10 employees">1-10 employees</option>
                      <option value="11-50 employees">11-50 employees</option>
                      <option value="51-200 employees">51-200 employees</option>
                      <option value="201-500 employees">201-500 employees</option>
                      <option value="501-1000 employees">501-1000 employees</option>
                      <option value="1001-5000 employees">1001-5000 employees</option>
                      <option value="5001-10,000 employees">5001-10,000 employees</option>
                      <option value="10,001+ employees">10,001+ employees</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>

                  <select
                    name="services"
                    value={form.services}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Services</option>
                    {SERVICE_OPTIONS.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  <textarea
                    name="message"
                    placeholder="Message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                  ></textarea>

                  <button type="submit">Request a Free Consultation</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
