import './globals.css'

export default function Home() {
  return (
    <>
      <header className="header">
        <nav className="nav container">
          <a href="#" className="logo">🍕 Bella Napoli</a>
          <ul className="nav-links">
            <li><a href="#menu">Menu</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content container">
            <h1>Authentic Italian Pizza</h1>
            <p className="hero-subtitle">Hand-crafted with love, baked to perfection</p>
            <a href="#menu" className="cta-button">Order Now</a>
          </div>
        </section>

        <section className="features">
          <div className="container">
            <h2 className="section-title">Why Choose Us</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🔥</div>
                <h3>Wood-Fired Oven</h3>
                <p>Traditional brick oven imported from Naples, Italy for authentic flavor and perfect crust</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🌿</div>
                <h3>Fresh Ingredients</h3>
                <p>Only the finest locally-sourced ingredients and imported Italian products</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👨‍🍳</div>
                <h3>Master Pizzaiolos</h3>
                <p>Our chefs trained in Naples bring generations of pizza-making expertise</p>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="menu">
          <div className="container">
            <h2 className="section-title">Our Signature Pizzas</h2>
            <div className="menu-grid">
              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Margherita</h3>
                  <div className="menu-item-price">$14.99</div>
                  <p>Fresh mozzarella, San Marzano tomatoes, basil, extra virgin olive oil</p>
                </div>
              </div>

              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Pepperoni Classic</h3>
                  <div className="menu-item-price">$16.99</div>
                  <p>Premium pepperoni, mozzarella, house tomato sauce, oregano</p>
                </div>
              </div>

              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Quattro Formaggi</h3>
                  <div className="menu-item-price">$18.99</div>
                  <p>Mozzarella, gorgonzola, parmesan, fontina cheese blend</p>
                </div>
              </div>

              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Diavola</h3>
                  <div className="menu-item-price">$17.99</div>
                  <p>Spicy salami, hot peppers, mozzarella, chili oil</p>
                </div>
              </div>

              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Vegetariana</h3>
                  <div className="menu-item-price">$15.99</div>
                  <p>Grilled vegetables, mushrooms, olives, fresh mozzarella</p>
                </div>
              </div>

              <div className="menu-item">
                <div className="menu-item-image">🍕</div>
                <div className="menu-item-content">
                  <h3>Prosciutto e Rucola</h3>
                  <div className="menu-item-price">$19.99</div>
                  <p>Prosciutto di Parma, arugula, cherry tomatoes, parmesan shavings</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <div className="about-content">
              <h2 className="section-title" style={{color: 'white'}}>Our Story</h2>
              <p>
                Bella Napoli was founded in 2010 by the Russo family, who brought their authentic Neapolitan pizza recipes from Naples, Italy. Our passion is creating the perfect pizza using time-honored techniques passed down through generations.
              </p>
              <p>
                Every pizza is handmade with care, using only the finest ingredients. Our dough is prepared daily and allowed to rise naturally for 48 hours. We import our San Marzano tomatoes and buffalo mozzarella directly from Italy.
              </p>
              <p>
                Our wood-fired brick oven reaches temperatures of 900°F, creating that perfect crispy yet chewy crust that makes Neapolitan pizza world-famous. Come experience the taste of authentic Italy!
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2 className="section-title">Visit Us</h2>
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon">📍</div>
                <h3>Location</h3>
                <p>123 Main Street<br/>Downtown, NY 10001</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">📞</div>
                <h3>Phone</h3>
                <p><a href="tel:+15551234567">(555) 123-4567</a></p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">⏰</div>
                <h3>Hours</h3>
                <p>Mon-Thu: 11am - 10pm<br/>Fri-Sat: 11am - 11pm<br/>Sunday: 12pm - 9pm</p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">✉️</div>
                <h3>Email</h3>
                <p><a href="mailto:info@bellanapoli.com">info@bellanapoli.com</a></p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Bella Napoli Pizzeria. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
