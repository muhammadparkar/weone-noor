import { useState, useEffect } from 'react'
import logoImg from './assets/logo.png'
import heroImg from './assets/hero.png'
import bulkImg from './assets/bulk.png'
import deliveryImg from './assets/delivery.png'

// SVGs and Icons
const Icons = {
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  Close: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  ),
  Truck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
  ),
  Award: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
  ),
  Heart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  ),
  ChevronDown: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707.707M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>
  )
}

// Product list data
const PRODUCTS = [
  {
    id: 'malabari-porotta',
    name: 'Classic Malabari Porotta',
    category: 'flatbreads',
    tag: 'Best Seller',
    feature: 'Perfect 12-Layer Flaky',
    desc: 'Super flaky, multi-layered traditional porottas made with premium flour and pure care. Golden-crisp on the outside, feather-soft on the inside. Baked fresh daily.',
    estimatedUnitPrice: 0.8, // QAR
  },
  {
    id: 'whole-wheat-chapathi',
    name: 'Stoneground Whole Wheat Chapathi',
    category: 'flatbreads',
    tag: 'Healthy & Soft',
    feature: '100% Atta No Preservatives',
    desc: 'Freshly prepared thin flatbreads using stoneground whole wheat. Baked on traditional iron griddles to retain natural nutrition and extreme 24-hour freshness.',
    estimatedUnitPrice: 0.6,
  },
  {
    id: 'vegetable-samosa',
    name: 'Spiced Golden Vegetable Samosa',
    category: 'snacks',
    tag: 'Popular Savory',
    feature: 'Perfect Crispy Crackle',
    desc: 'Crisp handmade triangular pastries filled with seasoned spiced potatoes, green peas, and fresh local herbs. A favorite for business meetings and families alike.',
    estimatedUnitPrice: 1.0,
  },
  {
    id: 'coconut-banana-chips',
    name: 'Turmeric Seasoned Banana Chips',
    category: 'snacks',
    tag: 'Traditional Munch',
    feature: '100% Premium Coconut Oil',
    desc: 'Sourced organic green plantains, sliced paper-thin, seasoned with fresh local turmeric and sea salt, and kettle-fried in pure coconut oil for that golden crunch.',
    estimatedUnitPrice: 5.0, // Per pack
  },
  {
    id: 'royal-gulab-jamun',
    name: 'Royal Cardamom Gulab Jamun',
    category: 'sweets',
    tag: 'Chef Special',
    feature: 'Melt-In-Mouth Milk Dumplings',
    desc: 'Succulent, golden milk-solid dumplings, fried gently and steeped in warm organic syrup infused with green cardamom, saffron, and pure rose water.',
    estimatedUnitPrice: 2.0,
  },
  {
    id: 'basbousa-cake',
    name: 'Almond Semolina Basbousa',
    category: 'sweets',
    tag: 'Qatari Tradition',
    feature: 'Bespoke Simple Syrup Soak',
    desc: 'Traditional Middle Eastern semolina cake baked with pure butter, soaked in authentic orange-blossom simple syrup and topped with hand-toasted split almonds.',
    estimatedUnitPrice: 3.5,
  },
  {
    id: 'corporate-sandwich-rolls',
    name: 'Catering Flatbread Rolls',
    category: 'custom',
    tag: 'Event Exclusive',
    feature: 'Bespoke Stuffing Options',
    desc: 'A premium assortment of flatbread wraps and mini rolls filled with high-grade proteins, fresh local greens, and traditional garlic toum sauces.',
    estimatedUnitPrice: 8.0,
  },
  {
    id: 'artisan-bakery-platter',
    name: 'Artisan Party Pastry Platter',
    category: 'custom',
    tag: 'Order 24h Prior',
    feature: 'Feeds 15-20 Guests',
    desc: 'A magnificent display platter of our finest sweet pastries, traditional snacks, and fresh baked goodies customized to your event theme and party size.',
    estimatedUnitPrice: 120.0, // Platter
  }
]

// FAQS
const FAQS = [
  {
    q: "How do I place a bulk order for my retail store or catering business?",
    a: "Placing a bulk order is simple! You can use our interactive Bulk Inquiry Form below, WhatsApp us directly at +974 5555 1234, or email order@alnoorbakery.qa. Our dedicated We One Group business executive will get back to you with custom contract pricing and delivery schedules."
  },
  {
    q: "Is there a minimum order quantity for your free delivery service?",
    a: "For household daily orders, our free delivery operates within designated routes in Doha and Al Rayyan with a low minimum order of 25 QAR. For corporate bulk orders and catering deliveries, we guarantee free on-time delivery across Qatar with flexible contract terms."
  },
  {
    q: "How do you guarantee the 'daily freshness' of your baked items?",
    a: "Our state-of-the-art commercial bakery operates 24/7. We employ overnight baking shifts to ensure that every single porotta, chapathi, and savory snack is baked, packed under strict hygiene conditions, and dispatched in temperature-controlled vans to arrive warm at dawn."
  },
  {
    q: "Can you customize recipes or sizing for wholesale commercial partners?",
    a: "Absolutely! We pride ourselves on consistency and client partnership. If your restaurant requires a specific thickness, diameter, or weight for porottas and chapathis to align with your menu style, our culinary QA team will curate a bespoke baking recipe exclusively for your brand."
  },
  {
    q: "What health and hygiene standards does Al Noor Tasty Bakery adhere to?",
    a: "As proud members of We One Group, we operate under uncompromising international hygiene guidelines. Our kitchen is regularly sanitized, our bakers undergo daily health checks, wear complete protective attire, and all raw ingredients are strictly quality-tested upon arrival."
  }
]

// Regions served in Qatar
const REGIONS = [
  "Doha Central", "Al Rayyan", "West Bay", "The Pearl-Qatar", "Lusail City",
  "Al Wakrah", "Al Khor", "Umm Salal", "Madinat ash Shamal"
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  
  // FAQ accordion tracking
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // Bulk Inquiry Form State
  const [bulkForm, setBulkForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    product: 'malabari-porotta',
    volume: '1000',
    frequency: 'daily',
    notes: ''
  })
  const [bulkFormSubmitted, setBulkFormSubmitted] = useState(false)
  const [bulkFormError, setBulkFormError] = useState('')

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [contactSubmitted, setContactSubmitted] = useState(false)

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)

  // Tracking page scroll to make floating header glassmorphic and update active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Check current active section for nav highlights
      const sections = ['home', 'about', 'products', 'bulk', 'catering', 'delivery', 'contact']
      const scrollPos = window.scrollY + 160 // offsets

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Filtered Products
  const filteredProducts = activeTab === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab)

  // Handle Bulk Form submit with dynamic calculations
  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!bulkForm.name || !bulkForm.phone || !bulkForm.company) {
      setBulkFormError('Please fill in your Name, Company, and Phone Number.')
      return
    }
    setBulkFormError('')
    setBulkFormSubmitted(true)
  }

  // Calculate dynamic quote estimation to impress the user
  const selectedProductObj = PRODUCTS.find(p => p.id === bulkForm.product)
  const estimatedUnitPrice = selectedProductObj ? selectedProductObj.estimatedUnitPrice : 1.0
  const dailyVolume = parseInt(bulkForm.volume) || 100
  
  // Apply a We One Group discount for high volume
  const discountMultiplier = dailyVolume >= 5000 ? 0.25 : dailyVolume >= 2000 ? 0.15 : dailyVolume >= 1000 ? 0.1 : 0.0
  const finalUnitPrice = estimatedUnitPrice * (1 - discountMultiplier)
  const finalDailyTotal = dailyVolume * finalUnitPrice
  const monthlyTotal = finalDailyTotal * (bulkForm.frequency === 'daily' ? 30 : bulkForm.frequency === 'weekly' ? 4 : 1)

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.phone || !contactForm.message) {
      alert('Please fill in Name, Phone, and Message.')
      return
    }
    setContactSubmitted(true)
  }

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newsletterEmail) return
    setNewsletterSubscribed(true)
    setNewsletterEmail('')
  }

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      const headerOffset = 80
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <>
      {/* 1. FLOATING NAVIGATION BAR */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }} className="logo-wrapper">
            <img src={logoImg} alt="Al Noor Tasty Bakery Circular Logo" className="logo-img" />
            <div className="logo-text">
              <span className="logo-name">AL NOOR</span>
              <span className="logo-tag">TASTY BAKERY</span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <nav className="desktop-nav">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }} className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About</a>
            <a href="#products" onClick={(e) => { e.preventDefault(); scrollTo('products') }} className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}>Products</a>
            <a href="#bulk" onClick={(e) => { e.preventDefault(); scrollTo('bulk') }} className={`nav-link ${activeSection === 'bulk' ? 'active' : ''}`}>Bulk Orders</a>
            <a href="#catering" onClick={(e) => { e.preventDefault(); scrollTo('catering') }} className={`nav-link ${activeSection === 'catering' ? 'active' : ''}`}>Catering</a>
            <a href="#delivery" onClick={(e) => { e.preventDefault(); scrollTo('delivery') }} className={`nav-link ${activeSection === 'delivery' ? 'active' : ''}`}>Delivery</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
          </nav>

          <div className="nav-cta">
            <button onClick={() => scrollTo('bulk')} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
              <span>Request Bulk Quote</span>
              <Icons.ArrowRight />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-links">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }} className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}>Home</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }} className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}>About Us</a>
          <a href="#products" onClick={(e) => { e.preventDefault(); scrollTo('products') }} className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}>Products</a>
          <a href="#bulk" onClick={(e) => { e.preventDefault(); scrollTo('bulk') }} className={`nav-link ${activeSection === 'bulk' ? 'active' : ''}`}>Bulk Orders</a>
          <a href="#catering" onClick={(e) => { e.preventDefault(); scrollTo('catering') }} className={`nav-link ${activeSection === 'catering' ? 'active' : ''}`}>Special Menus</a>
          <a href="#delivery" onClick={(e) => { e.preventDefault(); scrollTo('delivery') }} className={`nav-link ${activeSection === 'delivery' ? 'active' : ''}`}>Delivery Info</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact Us</a>
        </div>
        <button onClick={() => scrollTo('bulk')} className="btn btn-primary" style={{ width: '100%' }}>
          <span>Inquire Quote</span>
          <Icons.ArrowRight />
        </button>
      </div>

      {/* 2. HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-glow-1"></div>
        <div className="hero-glow-2"></div>
        <div className="container hero-content">
          <div className="grid-2">
            <div className="hero-text-side">
              <div className="hero-badge-container">
                <span className="badge">
                  <Icons.Sparkles />
                  Part of We One Group
                </span>
              </div>
              <h1>
                Taste You Can Trust
                <span>Every Single Day.</span>
              </h1>
              <p className="desc">
                Welcome to Al Noor Tasty Bakery, Qatar's trusted producer of hot, fresh traditional flatbreads, crispy porottas, soft chapathis, sweets, and savory snacks. Baking daily freshness and care since inception.
              </p>
              <div className="hero-actions">
                <button onClick={() => scrollTo('products')} className="btn btn-primary">
                  <span>Explore Our Menu</span>
                  <Icons.ArrowRight />
                </button>
                <button onClick={() => scrollTo('bulk')} className="btn btn-secondary">
                  <span>Request Wholesale</span>
                </button>
              </div>
              <div className="hero-trust-row">
                <div className="trust-item">
                  <div className="trust-icon"><Icons.Award /></div>
                  <div className="trust-text">
                    <h4>Daily Freshness</h4>
                    <p>Baked 24/7 in Qatar</p>
                  </div>
                </div>
                <div className="trust-item">
                  <div className="trust-icon"><Icons.Shield /></div>
                  <div className="trust-text">
                    <h4>Top Hygiene</h4>
                    <p>Certified Standards</p>
                  </div>
                </div>
                <div className="trust-item">
                  <div className="trust-icon"><Icons.Truck /></div>
                  <div className="trust-text">
                    <h4>Free Delivery</h4>
                    <p>On-Time Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="hero-image-side">
              <div className="hero-image-container">
                <div className="hero-img-border-circle"></div>
                <img src={heroImg} alt="Fresh warm flatbreads, crispy Malabari porotta and snacks from Al Noor Tasty Bakery" className="hero-img-main" />
                <div className="hero-badge-overlay">
                  <span className="hero-badge-icon">🥖</span>
                  <div className="hero-badge-info">
                    <h5>Daily Fresh Production</h5>
                    <p>Traditional Taste</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="section section-deep">
        <div className="container">
          <div className="grid-2">
            <div className="about-illustration">
              <img src={bulkImg} alt="Hygiene standards, bakers in commercial kitchen bulk preparing flatbreads" className="about-img-main" />
              <div className="about-floating-stamp">
                <h5>We One Group</h5>
                <p>Proudly backed by We One Group's powerful synergy in Qatar, ensuring reliability and massive production capacity.</p>
              </div>
            </div>

            <div className="about-text-side">
              <div className="section-header" style={{ textAlign: 'left', margin: '0 0 30px' }}>
                <span className="subtitle">Our Legacy & Values</span>
                <h2>Crafted With Care, <span>Baked to Perfection</span></h2>
                <p>Al Noor Tasty Bakery was born out of a commitment to bring the comforting aroma and taste of warm, fresh traditional flatbreads to every home, restaurant, and market in Qatar.</p>
              </div>
              <p style={{ color: 'var(--text-muted-light)', marginBottom: '24px' }}>
                Every dough is kneaded with the finest ingredients, using time-tested methods passed down through generations. Our partnership with We One Group enables us to scale operations without losing the local touch, maintaining consistent taste and impeccable quality whether baking 10 or 100,000 items.
              </p>

              <div className="about-features">
                <div className="about-feature-box">
                  <div style={{ color: 'var(--color-gold)', marginTop: '2px' }}><Icons.Heart /></div>
                  <div>
                    <h4>Commitment to Quality</h4>
                    <p>Only premium unbleached flours, filtered waters, and real ingredients enter our bakery lines.</p>
                  </div>
                </div>
                <div className="about-feature-box">
                  <div style={{ color: 'var(--color-gold)', marginTop: '2px' }}><Icons.Clock /></div>
                  <div>
                    <h4>Reliability & Consistency</h4>
                    <p>Every flatbread is structured perfectly to deliver exact size, taste, and consistency all year round.</p>
                  </div>
                </div>
              </div>

              <div className="about-badge-row">
                <span className="badge">100% Halal Production</span>
                <span className="badge">HACCP-Compliant Quality</span>
                <span className="badge">Local Qatar Operations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS & CATEGORIES SECTION */}
      <section id="products" className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Our Bakery Catalogue</span>
            <h2>Baked Warm <span>Fresh Every Morning</span></h2>
            <p>From the flakiest Malabari Porotta to sweet semolina cakes and crunchy snacks, explore our hand-crafted selections.</p>
            <div className="divider">
              <div className="divider-line"></div>
              <span className="divider-star">✦</span>
              <div className="divider-line"></div>
            </div>
          </div>

          {/* Dynamic Tabs */}
          <div className="products-tabs">
            <button onClick={() => setActiveTab('all')} className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}>
              <span>All Selections</span>
            </button>
            <button onClick={() => setActiveTab('flatbreads')} className={`tab-btn ${activeTab === 'flatbreads' ? 'active' : ''}`}>
              <span>Traditional Flatbreads</span>
            </button>
            <button onClick={() => setActiveTab('snacks')} className={`tab-btn ${activeTab === 'snacks' ? 'active' : ''}`}>
              <span>Savory Snacks</span>
            </button>
            <button onClick={() => setActiveTab('sweets')} className={`tab-btn ${activeTab === 'sweets' ? 'active' : ''}`}>
              <span>Sweets & Pastries</span>
            </button>
            <button onClick={() => setActiveTab('custom')} className={`tab-btn ${activeTab === 'custom' ? 'active' : ''}`}>
              <span>Custom & Event Orders</span>
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid-3">
            {filteredProducts.map((p) => (
              <article key={p.id} className="product-card">
                <div className="product-img-wrapper">
                  {/* Reuse beautiful generated images for categories */}
                  <img 
                    src={
                      p.category === 'flatbreads' ? heroImg 
                      : p.category === 'snacks' ? heroImg 
                      : p.category === 'sweets' ? heroImg 
                      : bulkImg
                    } 
                    alt={p.name} 
                    className="product-img" 
                  />
                  <span className="product-tag">{p.tag}</span>
                </div>
                <div className="product-info">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div className="product-meta-row">
                    <span className="product-feature-badge">
                      <Icons.Check />
                      {p.feature}
                    </span>
                    <a href="#bulk" onClick={(e) => { e.preventDefault(); scrollTo('bulk') }} className="product-action-link">
                      <span>Inquire Wholesale</span>
                      <Icons.ArrowRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Trust elements callout */}
          <div className="bakery-quote-banner">
            <div className="banner-glow-spot"></div>
            <h3>"Taste you can trust—every single day. Made with love and traditional recipes for families and businesses across Qatar."</h3>
            <p>— The Al Noor Baking Promise</p>
          </div>
        </div>
      </section>

      {/* 5. BULK ORDERS & CALCULATOR SECTION */}
      <section id="bulk" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Wholesale & Large-scale Supply</span>
            <h2>Bulk Bakery <span>Partnership for Businesses</span></h2>
            <p>Reliable supplies in perfect condition. Ideal for restaurants, retailers, supermarkets, corporate kitchens, and caterers.</p>
            <div className="divider">
              <div className="divider-line"></div>
              <span className="divider-star">✦</span>
              <div className="divider-line"></div>
            </div>
          </div>

          <div className="bulk-split">
            <div className="bulk-benefits">
              <div className="bulk-benefit-card">
                <div className="bulk-benefit-icon"><Icons.Award /></div>
                <div className="bulk-benefit-info">
                  <h3>Unmatched Quality & Consistency</h3>
                  <p>Our automated high-volume production lines ensure every single porotta and chapathi matches standard weight, size, soft texture, and traditional flakiness every day.</p>
                </div>
              </div>

              <div className="bulk-benefit-card">
                <div className="bulk-benefit-icon"><Icons.Clock /></div>
                <div className="bulk-benefit-info">
                  <h3>On-Time Daily Dispatch Guarantee</h3>
                  <p>Backed by We One Group fleet logistics, we run midnight dispatches so fresh batches reach your commercial kitchens, retail stores, or warehouses prior to opening hours.</p>
                </div>
              </div>

              <div className="bulk-benefit-card">
                <div className="bulk-benefit-icon"><Icons.Shield /></div>
                <div className="bulk-benefit-info">
                  <h3>Favorable Wholesale Contract Pricing</h3>
                  <p>Take advantage of tiered volume discounts. The higher your daily requirements, the greater We One Group subsidies. Our business packages protect your kitchen margins.</p>
                </div>
              </div>
            </div>

            {/* Interactive Dynamic Form */}
            <div className="inquiry-form-wrapper" id="bulk-calculator-box">
              {!bulkFormSubmitted ? (
                <form onSubmit={handleBulkSubmit}>
                  <h3>Get Instant Quote Estimation</h3>
                  <p>Select your selections and estimated quantities. Our engine calculates your estimated corporate package.</p>
                  
                  {bulkFormError && (
                    <div style={{ color: 'var(--color-error)', background: 'var(--color-error-bg)', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '0.85rem', fontWeight: 600 }}>
                      {bulkFormError}
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label" htmlFor="company">Company / Business Name</label>
                    <input 
                      type="text" 
                      id="company" 
                      placeholder="e.g. Al Rayyan Palace Restaurant" 
                      className="form-control" 
                      value={bulkForm.company}
                      onChange={(e) => setBulkForm({...bulkForm, company: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Your Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        placeholder="Contact Person" 
                        className="form-control" 
                        value={bulkForm.name}
                        onChange={(e) => setBulkForm({...bulkForm, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        placeholder="+974 5555 1234" 
                        className="form-control" 
                        value={bulkForm.phone}
                        onChange={(e) => setBulkForm({...bulkForm, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="product">Select Baked Product</label>
                    <select 
                      id="product" 
                      className="form-control"
                      value={bulkForm.product}
                      onChange={(e) => setBulkForm({...bulkForm, product: e.target.value})}
                    >
                      {PRODUCTS.map(p => (
                        <option key={p.id} value={p.id}>{p.name} (Est. {p.estimatedUnitPrice.toFixed(2)} QAR)</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="volume">Daily Volume (Units)</label>
                      <select 
                        id="volume" 
                        className="form-control"
                        value={bulkForm.volume}
                        onChange={(e) => setBulkForm({...bulkForm, volume: e.target.value})}
                      >
                        <option value="200">200 units / day</option>
                        <option value="500">500 units / day</option>
                        <option value="1000">1,000 units / day</option>
                        <option value="2500">2,500 units / day</option>
                        <option value="5000">5,000+ units / day</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="frequency">Delivery Frequency</label>
                      <select 
                        id="frequency" 
                        className="form-control"
                        value={bulkForm.frequency}
                        onChange={(e) => setBulkForm({...bulkForm, frequency: e.target.value})}
                      >
                        <option value="daily">Daily Deliveries</option>
                        <option value="weekly">Weekly Shipments</option>
                        <option value="event">One-Time Catering</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="notes">Special Kitchen Instructions</label>
                    <textarea 
                      id="notes" 
                      rows={3} 
                      placeholder="e.g. customized dimensions or specific packing requirements..." 
                      className="form-control"
                      value={bulkForm.notes}
                      onChange={(e) => setBulkForm({...bulkForm, notes: e.target.value})}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                    <span>Generate Estimated Contract Quote</span>
                    <Icons.ArrowRight />
                  </button>
                </form>
              ) : (
                <div className="form-success-card">
                  <div className="success-icon-anim">
                    <Icons.Check />
                  </div>
                  <h3>Estimation Prepared!</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted-light)' }}>
                    Thank you, <strong>{bulkForm.name}</strong> from <strong>{bulkForm.company}</strong>. We have generated an estimated wholesale package for you.
                  </p>

                  <div className="quote-preview-box">
                    <h4>Wholesale Estimate Summary</h4>
                    <div className="quote-preview-line">
                      <span>Baked Product:</span>
                      <strong>{selectedProductObj?.name}</strong>
                    </div>
                    <div className="quote-preview-line">
                      <span>Daily Volume Selected:</span>
                      <strong>{dailyVolume.toLocaleString()} units</strong>
                    </div>
                    <div className="quote-preview-line">
                      <span>Standard Unit Price:</span>
                      <strong style={{ textDecoration: discountMultiplier > 0 ? 'line-through' : 'none', opacity: discountMultiplier > 0 ? 0.6 : 1 }}>
                        {estimatedUnitPrice.toFixed(2)} QAR
                      </strong>
                    </div>
                    {discountMultiplier > 0 && (
                      <div className="quote-preview-line" style={{ color: 'var(--color-gold-light)' }}>
                        <span>We One Corporate Discount ({Math.round(discountMultiplier * 100)}%):</span>
                        <strong>-{(estimatedUnitPrice * discountMultiplier).toFixed(2)} QAR</strong>
                      </div>
                    )}
                    <div className="quote-preview-line">
                      <span>Final Unit Price:</span>
                      <strong style={{ color: 'var(--color-gold)' }}>{finalUnitPrice.toFixed(2)} QAR</strong>
                    </div>
                    <div className="quote-preview-line">
                      <span>Delivery Frequency:</span>
                      <strong style={{ textTransform: 'capitalize' }}>{bulkForm.frequency}</strong>
                    </div>
                    <div className="quote-preview-line total">
                      <span>Estimated {bulkForm.frequency === 'event' ? 'Order' : 'Monthly'} Total:</span>
                      <span>{monthlyTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} QAR</span>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(212, 175, 55, 0.05)', border: '1px solid var(--border-gold-alpha)', borderRadius: '8px', padding: '12px', fontSize: '0.78rem', color: 'var(--text-muted-light)', marginBottom: '24px', lineHeight: 1.4 }}>
                    ⚠️ *This estimation is illustrative for corporate contracts. A We One Group logistics and kitchen planner will contact you at <strong>{bulkForm.phone}</strong> within 2 business hours to verify recipes, final contract margins, and delivery logs.*
                  </div>

                  <button 
                    onClick={() => {
                      setBulkFormSubmitted(false)
                      setBulkForm({...bulkForm, company: '', name: '', phone: '', notes: ''})
                    }} 
                    className="btn btn-secondary" 
                    style={{ width: '100%' }}
                  >
                    <span>Submit Another Request</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SPECIAL MENUS & CATERING */}
      <section id="catering" className="section section-deep">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Curated Bakes for Special Occasions</span>
            <h2>Special Menus <span>& Celebration Catering</span></h2>
            <p>Make your events tasty and memorable with our dedicated traditional menus, customized catering structures, and bespoke baking services.</p>
          </div>

          <div className="catering-card grid-2">
            <div className="catering-info-side">
              <h3>Customized Corporate Catering & Occasion Baking</h3>
              <p>
                From family milestones to massive corporate gatherings, we custom craft bakery menus that fit Qatari cultural gatherings perfectly. Leverage our traditional flatbread baking stations, hot samosa platters, and custom pastries.
              </p>
              
              <div className="catering-features-list">
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>Corporate Gatherings</span>
                </div>
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>Bespoke Menu Design</span>
                </div>
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>Live Baking Stations</span>
                </div>
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>Experienced Service Chefs</span>
                </div>
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>School & University Supply</span>
                </div>
                <div className="catering-feature-item">
                  <Icons.Check />
                  <span>Custom Pastry Branding</span>
                </div>
              </div>

              <div className="hero-actions" style={{ margin: 0 }}>
                <button onClick={() => scrollTo('contact')} className="btn btn-primary">
                  <span>Book Event Consultation</span>
                  <Icons.ArrowRight />
                </button>
              </div>
            </div>

            <div className="catering-image-side">
              <img src={heroImg} alt="Catering services and delicious warm traditional food platters" className="catering-img-main" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. DELIVERY INFORMATION */}
      <section id="delivery" className="section section-light">
        <div className="container">
          <div className="delivery-split">
            <div className="delivery-img-wrapper">
              <img src={deliveryImg} alt="Reliable temperature controlled bakery fresh delivery vehicle in Doha" className="delivery-img" />
              <div className="delivery-badge-overlap">
                Free Delivery Service
              </div>
            </div>

            <div className="delivery-info-content">
              <div className="section-header" style={{ textAlign: 'left', margin: '0 0 24px' }}>
                <span className="subtitle">Guaranteed Fresh Delivery</span>
                <h2>Reliable Dispatches <span>Warm & In Perfect Condition</span></h2>
                <p>We pride ourselves on an efficient logistics network that preserves the fresh baking heat. Operating with dedicated temperature-controlled vans, we transport daily fresh items directly to you.</p>
              </div>

              <div className="delivery-map-regions">
                <h4>Primary Delivery Regions Covered:</h4>
                <div className="region-chips-grid">
                  {REGIONS.map((region, idx) => (
                    <div key={idx} className="region-chip">
                      {region}
                    </div>
                  ))}
                </div>
              </div>

              <div className="delivery-highlights">
                <div className="delivery-highlight-box">
                  <Icons.Truck />
                  <p>Temperature-Controlled Delivery Vans</p>
                </div>
                <div className="delivery-highlight-box">
                  <Icons.Clock />
                  <p>Flexible Morning & Evening Shifts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT US & FAQS SECTION */}
      <section id="contact" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Get In Touch</span>
            <h2>Let's Bake Something <span>Great Together</span></h2>
            <p>Have questions about retail supply, daily deliveries, or custom bakes? Fill in our contact form or chat with us on WhatsApp.</p>
            <div className="divider">
              <div className="divider-line"></div>
              <span className="divider-star">✦</span>
              <div className="divider-line"></div>
            </div>
          </div>

          <div className="contact-split">
            {/* Contact Details & Socials */}
            <div className="contact-details-box">
              <h3>Direct Contacts</h3>
              
              <div className="contact-info-list">
                <div className="contact-info-card">
                  <div className="contact-info-icon"><Icons.Phone /></div>
                  <div className="contact-info-text">
                    <h4>Direct Call Hotlines</h4>
                    <p>+974 4444 8765</p>
                    <span>Part of We One Group Hotlines</span>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon"><Icons.Mail /></div>
                  <div className="contact-info-text">
                    <h4>Email Inquiries</h4>
                    <p>info@alnoorbakery.qa</p>
                    <span>wholesale@weonegroup.qa</span>
                  </div>
                </div>

                <div className="contact-info-card">
                  <div className="contact-info-icon"><Icons.MapPin /></div>
                  <div className="contact-info-text">
                    <h4>Bakery Location</h4>
                    <p>Industrial Area, Street 12, Doha, State of Qatar</p>
                    <span>We One Group Commercial Hub</span>
                  </div>
                </div>
              </div>

              <div className="contact-social-row">
                <h4>Connect With Our Brand</h4>
                <div className="contact-social-icons">
                  <a href="https://wa.me/97455551234" target="_blank" rel="noopener noreferrer" className="social-icon-btn" style={{ background: '#25D366', color: 'white', borderColor: '#25D366' }}>
                    <Icons.Phone />
                  </a>
                  <a href="https://facebook.com/weonegroup" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h4v-9h3.625L17 8h-4V7a1 1 0 0 1 1-1h3V2h-3c-3.007 0-5.5 2.484-5.5 5.5V8z"/></svg>
                  </a>
                  <a href="https://instagram.com/alnoorbakeryqa" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Accordion FAQ Side */}
            <div>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '24px', fontFamily: 'var(--font-heading)' }}>Frequently Asked Questions</h3>
              <div className="faq-container">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className={`faq-card ${openFaqIndex === idx ? 'open' : ''}`}>
                    <button className="faq-trigger" onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}>
                      <span>{faq.q}</span>
                      <Icons.ChevronDown />
                    </button>
                    <div className="faq-content">
                      <div className="faq-content-inner">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Contact Form */}
              <div style={{ marginTop: '40px', background: 'var(--color-bg-deep)', padding: '30px', borderRadius: '16px', border: '1.5px solid var(--border-gold-alpha)' }}>
                <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-gold-light)', marginBottom: '16px', fontSize: '1.25rem' }}>Send Us a Message</h4>
                {!contactSubmitted ? (
                  <form onSubmit={handleContactSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <input 
                          type="text" 
                          placeholder="Your Name" 
                          className="form-control" 
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <input 
                          type="tel" 
                          placeholder="Phone Number" 
                          className="form-control" 
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <textarea 
                        placeholder="Your Message..." 
                        rows={3} 
                        className="form-control"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '10px 20px', fontSize: '0.85rem' }}>
                      <span>Send Message</span>
                    </button>
                  </form>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <div style={{ color: 'var(--color-success)', fontSize: '2rem', marginBottom: '8px' }}>✓</div>
                    <h5 style={{ fontSize: '1.1rem', color: 'var(--text-primary-light)' }}>Message Received!</h5>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted-light)', marginTop: '8px' }}>We will contact you shortly via phone or WhatsApp.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-column">
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }} className="logo-wrapper" style={{ marginBottom: '16px' }}>
                <img src={logoImg} alt="Al Noor Tasty Bakery Circular Logo" className="logo-img" style={{ width: '40px', height: '40px' }} />
                <div className="logo-text">
                  <span className="logo-name" style={{ fontSize: '1.1rem' }}>AL NOOR</span>
                  <span className="logo-tag" style={{ fontSize: '0.6rem' }}>TASTY BAKERY</span>
                </div>
              </a>
              <p className="footer-desc">
                High-quality bakery specializing in traditional flatbreads, sweets, snacks, and robust bulk production contracts in the State of Qatar.
              </p>
              <div className="weone-badge">
                <Icons.Sparkles />
                <span>Part of We One Group</span>
              </div>
            </div>

            <div className="footer-column">
              <h4>Direct Links</h4>
              <ul className="footer-links-list">
                <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>Home Overview</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about') }}>Our Bakery Story</a></li>
                <li><a href="#products" onClick={(e) => { e.preventDefault(); scrollTo('products') }}>Bakery Products</a></li>
                <li><a href="#bulk" onClick={(e) => { e.preventDefault(); scrollTo('bulk') }}>Corporate Contracts</a></li>
                <li><a href="#catering" onClick={(e) => { e.preventDefault(); scrollTo('catering') }}>Special Event Menus</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact Center</h4>
              <ul className="footer-contact-info">
                <li>
                  <Icons.Phone />
                  <span>+974 4444 8765<br />+974 5555 1234 (WA)</span>
                </li>
                <li>
                  <Icons.MapPin />
                  <span>Street 12, Industrial Area,<br />Doha, Qatar</span>
                </li>
                <li>
                  <Icons.Mail />
                  <span>info@alnoorbakery.qa</span>
                </li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Weekly Newsletter</h4>
              <p className="footer-desc" style={{ marginTop: 0 }}>Subscribe to receive bakery updates, bulk recipes, and new product launch schedules.</p>
              {!newsletterSubscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                  <input 
                    type="email" 
                    placeholder="Enter email address" 
                    className="newsletter-input" 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="newsletter-btn">Join</button>
                </form>
              ) : (
                <div style={{ color: 'var(--color-gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                  ✓ Subscription confirmed! Thank you.
                </div>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Al Noor Tasty Bakery. All Rights Reserved. Crafted for We One Group sites.</p>
            <div className="footer-bottom-links">
              <a href="#home">Privacy Policy</a>
              <a href="#home">Terms of Service</a>
              <a href="#home">Hygiene QA Logs</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
