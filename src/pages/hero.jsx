import '../style/hero.css';

const RestaurantHero = () => {
  return (
    <section id='hero' className="bistro-hero">
      <div className="container bistro-grid">
        
        {/* Left: Punchy Text Content */}
        <div className="bistro-hero-text">
          <div className="bistro-alert-tag">🔥 Now Delivering Across Larkana</div>
          <h1 className="bistro-main-heading">
            Good Food. <br />
            Great Vibes. <br />
            <span className="bistro-highlight">Every Single Day.</span>
          </h1>
          <p className="bistro-subtext">
            Craving something extraordinary? From sizzling hot appetisers to our legendary signature mains, we serve fresh, bold flavours crafted to hit the spot perfectly.
          </p>
          
          <div className="bistro-cta-group">
            <a href="#menu" className="btn-bistro-action">View Full Menu</a>
            <a href="#reservation" className="btn-bistro-secondary">Reserve a Table</a>
          </div>

          {/* Quick Value Metrics */}
          <div className="bistro-mini-features">
            <div className="mini-feature">
              <span className="mini-icon">⏱️</span>
              <p>Super Fast Delivery</p>
            </div>
            <div className="mini-feature">
              <span className="mini-icon">👨‍🍳</span>
              <p>Expert Local Chefs</p>
            </div>
            <div className="mini-feature">
              <span className="mini-icon">🌙</span>
              <p>Open Late Night</p>
            </div>
          </div>
        </div>

        {/* Right: The Main Visual Hook */}
        <div className="bistro-hero-visual">
          <div className="bistro-circle-bg"></div>
          <img 
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=700" 
            alt="Delicious fresh signature food item" 
            className="bistro-hero-pizza-img"
          />
        </div>

      </div>
    </section>
  );
};

export default RestaurantHero;