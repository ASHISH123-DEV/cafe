import "./Reviews.css";

const ReviewSection = () => {
  const reviews = [
    {
      name: "Sofia R.",
      text: "An absolutely wonderful experience! The food was delicious and the ambiance made it truly special. Highly recommended for any celebration.",
    },
    {
      name: "Rahul M.",
      text: "The private dining setup was perfect for our family dinner. Great service, warm lighting, and a personal touch that made the night memorable.",
    },
    {
      name: "Emily W.",
      text: "I loved the cozy atmosphere and elegant design. The staff was attentive, and the dishes were beautifully presented.",
    },
  ];

  return (
    <section className="review-section">
      <h2 className="review-heading">Hear Our Guests</h2>
      <div className="review-grid">
        {reviews.map((rev, i) => (
          <div key={i} className="review-card">
            <p className="review-text">“{rev.text}”</p>
            <p className="review-name">– {rev.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
