import "./Follow.css";

const FollowUs = () => {
  const images = [
    "https://images.pexels.com/photos/6127022/pexels-photo-6127022.jpeg",
    "https://media.gettyimages.com/id/1948667514/photo/female-friends-ordering-meal.jpg?s=612x612&w=0&k=20&c=YRhATJTdiyTj9rAwSl84t5Q2pF5x5tVEpovksRcM74Q=",
    "https://media.gettyimages.com/id/488960908/photo/homemade-pasta.jpg?s=612x612&w=0&k=20&c=PHYysjDSuwh9D0KYNTqaoAdBD9ho7ksC72oweIjT0dE=",
    "https://media.gettyimages.com/id/2167164433/photo/slice-of-chocolate-cake-with-berries.jpg?s=612x612&w=0&k=20&c=ccw0eZaqNtrbc58ItBiOUnajdnN22tPpez8xlQZueJA=",
    "https://media.gettyimages.com/id/539246687/photo/belgian-waffles-with-assorted-berries-and-maple-syrup.jpg?s=612x612&w=0&k=20&c=BqmApWw_SCWEbNiKWbqtRk8idKyAjPE9L3VCX2Hv7HA=",
    "https://media.gettyimages.com/id/472188222/photo/chinese-take-out.jpg?s=612x612&w=0&k=20&c=1dt8kK9i95ZHiimEgvR9CX9sCPM7411-JGUPd3MYMgI=",
    "https://media.gettyimages.com/id/1218374936/photo/luxurious-restaurant-and-nightclub-in-bosporus-istanbul-turkey.jpg?s=612x612&w=0&k=20&c=9H_6Y1MWSJ5hxmvWtezWFCWn6HLCFTuRpRWVItWbgFY=",
    "https://media.gettyimages.com/id/689479485/photo/juniper-manhattan-cocktails.jpg?s=612x612&w=0&k=20&c=6zZecqBS3sCu4jMvBE3ET4z01QAZ0sKfMWDHqo9VOUM=",
  ];

  return (
    <section className="follow-section">
      <div className="follow-header">
        <p className="gallery-text">GALLERY</p>
        <h2 className="follow-title">Follow Us</h2>
        <button className="instagram-btn">
          <i className="fa fa-instagram"></i> CHECK OUT OUR INSTAGRAM
        </button>
      </div>

      <div className="gallery-grid">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Gallery ${index + 1}`}
            className="gallery-img"
          />
        ))}
      </div>
    </section>
  );
};

export default FollowUs;
