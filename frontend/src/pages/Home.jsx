import "./Home.css";

function Home() {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-inner">
        <h1 className="welcome">Welcome To</h1>
        <h1 className="hero-title">Cafe Italia</h1>
        <button className="square-btn">
          View Menu <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
}

export default Home;
