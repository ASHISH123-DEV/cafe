import "./Contact.css";
import FollowUs from "../components/Follow.jsx";

const Contact = () => {
  return (
    <>
      <FollowUs />
      <section className="contact-section">
        <div className="connect-text">CONNECT WITH US</div>
        <h2 className="contact-us-title">Contact Us</h2>
        <div className="contact-details-grid">
          <div className="contact-box">
            <div className="box-title">BOOKING REQUEST</div>
            <div className="box-content">0161 795 5502</div>
          </div>

          <div className="contact-box">
            <div className="box-title">LOCATION</div>
            <div className="box-content location-content">
              2, Bury Old Road,
              <br />
              Manchester, M8 9JN
            </div>
          </div>

          <div className="contact-box">
            <div className="box-title">OPENING HOURS</div>
            <div className="box-content hours-content">
              <p>Mon-Sat: 11:00am - 11:30pm</p>
              <p>Sunday: 12:00pm - 11:00pm</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
