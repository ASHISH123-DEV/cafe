import "./Highlights.css";

const menuItems = [
  {
    name: "Adana Kebab",
    price: "€ 120",
    image:
      "https://media.gettyimages.com/id/1676097087/photo/pastel-de-tres-leches-three-milk-cake-latin-america-bakery-with-strawberries.jpg?s=612x612&w=0&k=20&c=Qlop11AMkqJO7Lga20vfIN7FOiec_Pu3eGip7QzEV3w=",
  },
  {
    name: "Meze Platter",
    price: "€ 120",
    image:
      "https://media.gettyimages.com/id/1438323681/photo/traditional-italian-pesto-pasta-spaghetti-with-pine-nuts-garlic-basil-parmesan-cheese-light.jpg?s=612x612&w=0&k=20&c=-ZPpQg5Qp00ZQmq2vNsY6BlTTxgymSHXlv_ixovt9zw=",
  },
  {
    name: "Baklava",
    price: "€ 120",
    image:
      "https://media.gettyimages.com/id/2008400609/photo/blueberry-greek-yogurt-waffles.jpg?s=612x612&w=0&k=20&c=5HfzhVs2x54SfFYE-KViKsOkO_ipbYUc2drn77qMNek=",
  },
  {
    name: "Kebab Platter",
    price: "€ 120",
    image:
      "https://media.gettyimages.com/id/1296528457/photo/fresh-lemon-dill-salmon-skewers.jpg?s=612x612&w=0&k=20&c=Ve90P8jJTKNz-K2X_rCuSDov8LJo0GF_xOJO7DJGGPw=",
  },
];

export default function MonthlyHighlights() {
  return (
    <div className="monthly-highlights">
      <div className="highlights-header">
        <p className="subheading">OUR TOP PICKS THIS MONTH</p>
        <h1 className="heading">
          Monthly <span className="highlight-text">Highlights</span>
        </h1>
      </div>

      <div className="highlights-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="highlight-card">
            <img src={item.image} alt={item.name} />
            <div className="special-info">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>
            <span className="price-tag">{item.price}</span>
            <span className="highlight-badge">Top</span>
          </div>
        ))}
      </div>
    </div>
  );
}
