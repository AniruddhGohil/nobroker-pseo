// NoBroker pSEO — Shared Components

function renderNav() {
  return `
  <nav>
    <a class="nav-logo" href="../../index.html">
      <div class="nav-logo-icon">NB</div>
      <span class="nav-logo-text">NoBroker</span>
    </a>
    <ul class="nav-links">
      <li><a href="../../index.html">Home</a></li>
      <li><a href="../../mumbai/index.html">Mumbai</a></li>
      <li><a href="#">Interior Design</a></li>
      <li><a href="#">Buy/Sell</a></li>
      <li><a href="#">Packers & Movers</a></li>
    </ul>
    <div class="nav-right">
      <a class="nav-cta" href="#">Get Free Quotes</a>
    </div>
  </nav>`;
}

function renderNavCity() {
  return `
  <nav>
    <a class="nav-logo" href="../index.html">
      <div class="nav-logo-icon">NB</div>
      <span class="nav-logo-text">NoBroker</span>
    </a>
    <ul class="nav-links">
      <li><a href="../index.html">Home</a></li>
      <li><a href="index.html">Mumbai</a></li>
      <li><a href="#">Interior Design</a></li>
      <li><a href="#">Buy/Sell</a></li>
    </ul>
    <div class="nav-right">
      <a class="nav-cta" href="#">Get Free Quotes</a>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer>
    <div class="footer-inner">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="nav-logo" href="#" style="margin-bottom:0">
            <div class="nav-logo-icon">NB</div>
            <span class="nav-logo-text">NoBroker</span>
          </a>
          <p>India's first zero-brokerage property platform. Now connecting homeowners with verified interior designers across 250+ Mumbai localities.</p>
        </div>
        <div class="footer-col">
          <h4>Interior Design</h4>
          <ul>
            <li><a href="#">Home Interiors</a></li>
            <li><a href="#">Modular Kitchen</a></li>
            <li><a href="#">Bathroom Design</a></li>
            <li><a href="#">Office Interiors</a></li>
            <li><a href="#">Luxury Interiors</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Mumbai Localities</h4>
          <ul>
            <li><a href="#">Andheri</a></li>
            <li><a href="#">Bandra</a></li>
            <li><a href="#">Powai</a></li>
            <li><a href="#">Goregaon</a></li>
            <li><a href="#">Malad</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About NoBroker</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Press</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 NoBroker Technologies Solutions Ltd. All rights reserved.</span>
        <span>Privacy Policy · Terms of Use · Sitemap</span>
      </div>
    </div>
  </footer>`;
}

function initFAQs() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const ans = item.querySelector('.faq-a');
      const isOpen = btn.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-q.open').forEach(b => {
        b.classList.remove('open');
        b.closest('.faq-item').querySelector('.faq-a').classList.remove('open');
      });
      if (!isOpen) {
        btn.classList.add('open');
        ans.classList.add('open');
      }
    });
  });
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<span class="star">★</span>';
  if (half) html += '<span class="star">½</span>';
  return html;
}
