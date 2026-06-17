import whiteLogo from "../assets/images/white_logo.webp";

export default function Header() {
  return (
    <>
      <a href="#headerform" className="sticky-cta-btn">
        <span>Request a Consultation</span>
      </a>

      <header className="site-header">
        <div className="container d-flex justify-content-between align-items-center">
          <ul>
            <li>
              <a href="#">
                <img src={whiteLogo} alt="Logo" loading="lazy" />
              </a>
            </li>
          </ul>
          <div className="header-contact">
            <a href="tel:+919899920599">
              <i className="fa-solid fa-phone"></i>
              <span>+91 9899920599</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
