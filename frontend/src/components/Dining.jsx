import "./Dining.css";
import ReviewSection from "./Reviews.jsx";

function Dining() {
  return (
    <div className="dining-page">
      <section className="dining-hero">
        <div className="dining-overlay">
          <div className="dining-content">
            <h2>
              Private & <span>Group Dining</span>
            </h2>
            <p>
              Celebrate in style with our exclusive private and group dining
              experience. Enjoy personalized service, fine Italian cuisine, and
              a cozy ambiance designed to make every gathering unforgettable.
            </p>
            <button className="square-btn">
              Book Now <span className="arrow">→</span>
            </button>
          </div>
        </div>
      </section>

      <ReviewSection />
    </div>
  );
}

export default Dining;
