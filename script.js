/* ============================================================
   R3 CUSTOMS LLC — script.js
   Built by Sentinel Cyber Solution
   ============================================================ */

/**
 * Show a page by its ID and hide all others.
 * @param {string} page - page name e.g. 'home', 'inventory', 'contact'
 */
function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Filter inventory cards by category.
 * Reads data-category attribute on each .gun-card.
 * @param {string} category - 'all', 'available', 'handguns', 'rifles', 'shotguns', 'sale'
 */
function filterInventory(category) {
  const cards = document.querySelectorAll('.gun-card');

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category') || '';
    const isAvailable  = card.getAttribute('data-available') === 'true';
    const isOnSale     = card.getAttribute('data-sale') === 'true';

    let show = false;

    switch (category) {
      case 'all':
        show = true;
        break;
      case 'available':
        show = isAvailable;
        break;
      case 'sale':
        show = isOnSale;
        break;
      default:
        show = cardCategory.toLowerCase() === category.toLowerCase();
        break;
    }

    card.style.display = show ? 'block' : 'none';
  });
}

/**
 * Handle contact form submission.
 * Replace the fetch() URL with your actual backend endpoint when ready.
 */
function handleContactForm(e) {
  e.preventDefault();

  const btn = document.getElementById('contact-submit');
  if (btn) {
    btn.textContent = 'Sending...';
    btn.disabled = true;
  }

  // Simulate submission — replace with real fetch() when backend is ready
  setTimeout(() => {
    if (btn) {
      btn.textContent = 'Message Sent!';
      btn.style.background = '#5D1717';
    }
    setTimeout(() => {
      if (btn) {
        btn.textContent = 'Send Message';
        btn.style.background = '';
        btn.disabled = false;
      }
      e.target.reset();
    }, 3000);
  }, 1000);
}

/* ── INIT ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const category = this.getAttribute('data-filter') || 'all';
      filterInventory(category);
    });
  });

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) contactForm.addEventListener('submit', handleContactForm);

  // Nav link active state
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    link.addEventListener('click', function () {
      document.querySelectorAll('.nav-links a').forEach(a => a.style.color = '');
      this.style.color = 'var(--accent)';
    });
  });

});
