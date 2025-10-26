import "./About.css";
import Highlight from "../components/Highlights.jsx";

const About = () => {
  const sections = [
    {
      title: "Food",
      image:
        "https://static.vecteezy.com/system/resources/previews/035/320/450/original/ai-generated-cake-on-plate-isolated-on-transparent-background-png.png",
      description:
        "Savor the true essence of Italy with our handcrafted dishes, made using authentic ingredients and traditional recipes. Every bite offers a perfect balance of taste, aroma, and comfort.",
    },
    {
      title: "Drinks",
      image:
        "https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg",
      description:
        "Enjoy our refreshing drinks — from rich, aromatic coffees to Italian-inspired cocktails that awaken your senses. Each sip is a celebration of flavor and craftsmanship.",
    },
    {
      title: "Atmosphere",
      image:
        "https://thumbs.dreamstime.com/b/coffee-cafe-good-atmosphere-beautiful-design-290502587.jpg",
      description:
        "Relax in our cozy, elegant setting where rustic charm meets modern design. Whether with friends or alone, our inviting space makes every moment warm and memorable.",
    },
  ];

  return (
    <>
      <div className="about-page">
        <section
          className="hero-section"
          style={{
            backgroundImage:
              "url(https://www.10wallpaper.com/wallpaper/3840x2400/1807/Urban_skyscraper_western_restaurant_night_view_3840x2400.jpg)",
          }}
        >
          <p className="sub-heading-hero">WE OFFER</p>
          <h1 className="main-heading-hero">
            Unforgettable
            <br />
            Dining Experience
          </h1>
        </section>

        <section className="about-description">
          <h2>About Us</h2>
          <p>
            Welcome to Cafe Italian – where coffee meets culinary art. We take
            pride in creating an unforgettable dining experience with
            exceptional food, drinks, and atmosphere. From classic Italian
            dishes to specialty coffees, every visit is crafted to delight your
            senses.
          </p>
        </section>

        {sections.map((sec, i) => (
          <section
            key={i}
            className="category-full"
            style={{ backgroundImage: `url(${sec.image})` }}
          >
            <div className="category-overlay">
              <div className="category-content">
                <h2>{sec.title}</h2>
                <p>{sec.description}</p>
              </div>
            </div>
          </section>
        ))}

        <section className="specials-section">
          <p className="sub-heading-specials">OUR MENU</p>
          <h2 className="main-heading-specials">Our Specials</h2>
          <div className="specials-gallery">
            <div className="special-item placeholder-left"></div>
            <div className="special-item featured-item">
              <div className="price-tag">€30</div>
              <img
                src="https://img.freepik.com/premium-photo/close-up-exquisite-serving-special-dish-from-chef-black-board_713163-3480.jpg"
                alt="Classic Ribeye Steak"
                className="special-image"
              />
              <h3 className="special-title">Classic Ribeye Steak</h3>
              <div className="dots-indicator">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
            <div className="special-item placeholder-right"></div>
          </div>
        </section>
      </div>
      <Highlight />
    </>
  );
};

export default About;
