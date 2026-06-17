import '../style/FoodieReviews.css';

const REVIEWS_DATA = [
  {
    id: 'r1',
    name: 'Zainab Shah',
    status: 'Verified Foodie',
    rating: '⭐⭐⭐⭐⭐',
    review: 'The Tarragon Chicken here is an absolute game-changer! Sizzling hot, perfectly seasoned, and the herb rice was incredibly fragrant. Easily the best premium dining spot in Larkana right now.',
    tag: 'Highly Recommended'
  },
  {
    id: 'r2',
    name: 'Ahmed Raza',
    status: 'Local Guide',
    rating: '⭐⭐⭐⭐⭐',
    review: 'Blown away by the hygiene standards and speed of service. The Dynamite Prawns were exceptionally crispy and packed a punch. 10/10 will order via WhatsApp again.',
    tag: 'Top Quality'
  },
  {
    id: 'r3',
    name: 'Kamran Ali',
    status: 'Regular Guest',
    rating: '⭐⭐⭐⭐⭐',
    review: 'The Bistro Gourmet Burger is massive and worth every single rupee. Real smash patties, actual melted sharp cheddar, and a beautifully toasted bun. Found my absolute go-to burger joint.',
    tag: 'Best Burger'
  }
];

const FoodieReviews = () => {
  return (
    <section className="foodie-reviews" id="reviews">
      <div className="container">
        
        {/* Header Block */}
        <div className="reviews-header">
          <span className="reviews-tagline">Real Experiences</span>
          <h2 className="reviews-heading">Loved By Local Foodies</h2>
          <p className="reviews-subtext">
            Don’t just take our word for it. Here is what passionate local food lovers have to say about our flavors.
          </p>
        </div>

        {/* Reviews Cards Grid */}
        <div className="reviews-grid">
          {REVIEWS_DATA.map((item) => (
            <div key={item.id} className="review-card">
              
              {/* Top Row: User Meta */}
              <div className="review-top-row">
                <div className="user-profile-meta">
                  <div className="user-avatar-placeholder">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="user-name">{item.name}</h3>
                    <span className="user-status">{item.status}</span>
                  </div>
                </div>
                <span className="review-badge">{item.tag}</span>
              </div>

              {/* Rating and Review Text */}
              <div className="review-content-body">
                <div className="star-rating-row">{item.rating}</div>
                <p className="user-review-text">"{item.review}"</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FoodieReviews;