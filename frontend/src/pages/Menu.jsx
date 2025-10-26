import "./Menu.css";

function Menu() {
  const items = [
    {
      title: "Italian Dishes",
      img: "https://www.cuisineseeker.com/wp-content/uploads/2024/09/Top-10-Italian-Cuisine-Dishes-You-Must-Try-Near-You.jpg",
    },
    {
      title: "Pastry",
      img: "https://wallpapercave.com/wp/wp7580496.jpg",
    },
    {
      title: "Coffee",
      img: "https://i1.wp.com/lakesandlattes.com/wp-content/uploads/2018/06/cafe-coffee-coffee-cup-373948.jpg?fit=5472%2C3648",
    },
  ];

  return (
    <section className="menu-page">
      <div className="menu-heading-section">
        <h1 className="menu-main-heading">
          Explore <span>Menu</span>
        </h1>
      </div>

      <div className="menu-grid">
        {items.map((item, i) => (
          <div key={i} className="menu-card">
            <img src={item.img} alt={item.title} className="menu-card-img" />
            <div className="menu-card-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <button className="square-btn menu-main-btn">View Menu →</button>
    </section>
  );
}

export default Menu;
