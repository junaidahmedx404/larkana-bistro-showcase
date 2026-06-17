
import '../style/ChefSpecials.css';

const SPECIALS_DATA = [
  {
    id: 'cs1',
    title: 'The Smoked Bistro Karahi',
    price: 'Rs. 2,400',
    description: 'A premium, flame-grilled boneless chicken karahi infused with hickory wood smoke, fresh ginger juliennes, and an exclusive organic spice crust.',
    time: '25 Mins',
    serves: '2-3 Persons',
    spiceLevel: '🔥🔥',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cs2',
    title: 'Stuffed Florentine Chicken',
    price: 'Rs. 1,650',
    description: 'Pan-seared chicken breasts stuffed with creamy ricotta, wilted spinach, and sun-dried tomatoes, drizzled with a decadent garlic-parmesan reduction.',
    time: '20 Mins',
    serves: '1 Person',
    spiceLevel: '🔥',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=600'
  }
];

const ChefSpecials = () => {
  return (
    <section className="chef-specials" id="specials">
      <div className="container">
        
        {/* Section Heading */}
        <div className="specials-header">
          <span className="specials-tagline">Tonight’s Masterpieces</span>
          <h2 className="specials-heading">Chef’s Live Selection</h2>
          <p className="specials-subtext">
            Hand-crafted culinary experiences designed by our master chefs. Available in limited quantities daily.
          </p>
        </div>

        {/* Feature Cards Grid Layout */}
        <div className="specials-flex-layout">
          {SPECIALS_DATA.map((dish) => (
            <div key={dish.id} className="special-spotlight-card">
              
              {/* Image Left Block */}
              <div className="special-image-container">
                <img src={dish.image} alt={dish.title} className="special-img" />
                <span className="premium-spotlight-badge">Signature Special</span>
              </div>

              {/* Text Context Right Block */}
              <div className="special-info-container">
                <div className="special-title-price-row">
                  <h3 className="special-dish-title">{dish.title}</h3>
                  <span className="special-dish-price">{dish.price}</span>
                </div>
                
                <p className="special-dish-desc">{dish.description}</p>
                
                {/* Visual Preparation Performance Metrics */}
                <div className="dish-metadata-grid">
                  <div className="meta-box">
                    <span className="meta-label">Prep Time</span>
                    <span className="meta-value">⏱️ {dish.time}</span>
                  </div>
                  <div className="meta-box">
                    <span className="meta-label">Portion Size</span>
                    <span className="meta-value">🍽️ {dish.serves}</span>
                  </div>
                  <div className="meta-box">
                    <span className="meta-label">Spice Meter</span>
                    <span className="meta-value">{dish.spiceLevel}</span>
                  </div>
                </div>

                <button 
                  className="btn-special-order"
                  onClick={() => window.open(`https://wa.me/923001234567?text=Hi, I want to reserve tonight's special: ${dish.title}`, '_blank')}
                >
                  Reserve This Dish Live
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ChefSpecials;