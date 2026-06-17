import { useState } from 'react';
import '../style/InteractiveMenu.css';

const MENU_DATA = {
  starters: [
    {
      id: 's1',
      title: 'Crispy Dynamite Prawns',
      price: 'Rs. 890',
      description: 'Golden fried prawns tossed in our signature creamy, tangy sauce with a hint of spice.',
      tag: 'Popular',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 's2',
      title: 'Stuffed Mushroom Caps',
      price: 'Rs. 650',
      description: 'Baked button mushrooms filled with herb-infused cream cheese and molten mozzarella.',
      tag: 'Vegetarian',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 's3',
      title: 'Fiery BBQ Wings',
      price: 'Rs. 580',
      description: 'Glazed chicken wings tossed in a rich, smoky barbecue sauce served with house ranch.',
      tag: 'Spicy',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 's4',
      title: 'Cheesy Garlic Pull-Apart',
      price: 'Rs. 490',
      description: 'Artisan sourdough loaf stuffed with roasted garlic butter, parsley, and melted provolone.',
      tag: 'Trending',
      image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=500'
    }
  ],
  mains: [
    {
      id: 'm1',
      title: 'Sizzling Tarragon Chicken',
      price: 'Rs. 1,290',
      description: 'Char-grilled chicken fillets served on a smoking skillet with creamy tarragon sauce and herb rice.',
      tag: 'Chef Choice',
      image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca3e8?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'm2',
      title: 'The Bistro Gourmet Burger',
      price: 'Rs. 950',
      description: 'Prime beef smash patty, sharp cheddar, caramelized onions, and secret artisan sauce on brioche.',
      tag: 'Trending',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'm3',
      title: 'Alfredo Pasta Supreme',
      price: 'Rs. 1,150',
      description: 'Fettuccine pasta tossed in rich parmesan cream sauce, topped with sliced grilled chicken breast.',
      tag: 'Popular',
      image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'm4',
      title: 'Premium Ribeye Steak',
      price: 'Rs. 2,450',
      description: '250g prime cut beef steak grilled to your liking, served with mushroom jus and garlic mash.',
      tag: 'Premium',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500'
    }
  ],
  drinks: [
    {
      id: 'd1',
      title: 'Mint Margarita Fusion',
      price: 'Rs. 320',
      description: 'Blended fresh mint leaves, lime juice, and crushed ice with a fizzy premium finish.',
      tag: 'Refreshing',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'd2',
      title: 'Lotus Biscoff Shake',
      price: 'Rs. 550',
      description: 'Thick premium vanilla ice cream base blended with authentic Lotus Biscoff spread and crumbs.',
      tag: 'Sweet',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'd3',
      title: 'Peach Iced Tea',
      price: 'Rs. 280',
      description: 'House-brewed black tea chilled perfectly and infused with sweet aromatic organic peach pulp.',
      tag: 'Refreshing',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=500'
    },
    {
      id: 'd4',
      title: 'Molten Lava Cake',
      price: 'Rs. 590',
      description: 'Rich chocolate cake with a soft, liquid chocolate center, served warm with premium vanilla gelato.',
      tag: 'Must Try',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=500'
    }
  ]
};

const InteractiveMenu = () => {
  const [activeTab, setActiveTab] = useState('mains');

  return (
    <section className="bistro-menu" id="menu">
      <div className="container">
        
        {/* Header Block */}
        <div className="menu-header">
          <span className="menu-tagline">Our Specialties</span>
          <h2 className="menu-heading">Explore Our Menu</h2>
          <p className="menu-subtext">
            Sourced freshly, prepared meticulously, and plated with artistry. Toggle the tabs below to view our curated dishes.
          </p>
        </div>

        {/* Tab Selection Filter */}
        <div className="menu-tabs">
          <button 
            className={`tab-btn ${activeTab === 'starters' ? 'active' : ''}`}
            onClick={() => setActiveTab('starters')}
          >
            Starters
          </button>
          <button 
            className={`tab-btn ${activeTab === 'mains' ? 'active' : ''}`}
            onClick={() => setActiveTab('mains')}
          >
            Signature Mains
          </button>
          <button 
            className={`tab-btn ${activeTab === 'drinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('drinks')}
          >
            Drinks & Desserts
          </button>
        </div>

        {/* Dynamic Items Image-Card Grid */}
        <div className="menu-grid">
          {MENU_DATA[activeTab].map((item) => (
            <div key={item.id} className="menu-card">
              
              {/* Image Frame Container */}
              <div className="card-image-frame">
                <img src={item.image} alt={item.title} className="menu-item-img" />
                {item.tag && (
                  <span className={`item-badge-tag ${item.tag.toLowerCase().replace(' ', '-')}`}>
                    {item.tag}
                  </span>
                )}
                <div className="item-price-tag">{item.price}</div>
              </div>

              {/* Text Context Area */}
              <div className="card-body-details">
                <h3 className="item-title">{item.title}</h3>
                <p className="item-description">{item.description}</p>
                
                {/* Action Trigger for Digital Orders */}
                <button 
                  className="btn-order-trigger"
                  onClick={() => window.open(`https://wa.me/923001234567?text=Hi, I would like to order ${item.title}`, '_blank')}
                >
                  Order via WhatsApp 💬
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InteractiveMenu;