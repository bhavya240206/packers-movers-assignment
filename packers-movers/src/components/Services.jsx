import { FaTruck, FaHome, FaCar } from "react-icons/fa";

function Services() {
  return (
    <section className="services" id="services">
      <h2>Our Services</h2>

      <div className="service-container">

        <div className="service-card">
          <FaHome className="icon" />
          <h3>House Shifting</h3>
          <p>
            Secure and hassle-free home relocation services.
          </p>
        </div>

        <div className="service-card">
          <FaTruck className="icon" />
          <h3>Office Relocation</h3>
          <p>
            Professional office moving with minimal downtime.
          </p>
        </div>

        <div className="service-card">
          <FaCar className="icon" />
          <h3>Vehicle Transport</h3>
          <p>
            Safe car and bike transportation services nationwide.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Services;