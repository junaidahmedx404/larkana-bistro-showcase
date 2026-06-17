import "../style/AboutStory.css";

const AboutStory = () => {
  return (
    <section className="bistro-about" id="about">
      <div className="container about-grid">
        {/* Left Side: Layered Image Composition */}
        <div className="about-visual-side">
          <div className="image-stack-wrapper">
            <div className="main-image-box">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=600"
                alt="Chef plating signature dish"
                className="about-img-main"
              />
            </div>
            <div className="offset-image-box">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400"
                alt="Fresh farm ingredients"
                className="about-img-offset"
              />
            </div>
            {/* Experience Counter Badge */}
            <div className="experience-badge">
              <span className="exp-years">12+</span>
              <span className="exp-text">
                Years of <br />
                Culinary Mastery
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Narrative & Performance Stats */}
        <div className="about-content-side">
          <span className="about-tagline">Our Heritage</span>
          <h2 className="about-heading">
            Crafting Extraordinary Moments From{" "}
            <span className="text-orange">Local Roots</span>
          </h2>
          <p className="about-paragraph">
            At The Larkana Bistro, we believe dining is more than just a
            meal—it’s an art form. Every dish we prepare tells a story of
            authentic flavors, premium ingredients sourced daily from local
            farms, and unyielding kitchen discipline.
          </p>
          <p className="about-paragraph highlight-box">
            From our sizzling, fire-roasted appetizers to masterfully balanced
            signature platters, we combine traditional culinary values with a
            clean, contemporary execution.
          </p>

          {/* Business Authority Stats */}
          <div className="about-stats-row">
            <div className="stat-item">
              <h3 className="stat-number">4.9</h3>
              <p className="stat-label">Google Rating</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">25+</h3>
              <p className="stat-label">Signature Recipes</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Hygiene Certified</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;
