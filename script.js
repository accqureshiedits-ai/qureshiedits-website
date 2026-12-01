// Qureshi Edits — Main Script
// Shared functionality is in utils.js and config.js

document.addEventListener('DOMContentLoaded', () => {
  console.log('Qureshi Edits website initialized.');

  // Showreel Placeholder
  const showreel = document.getElementById('showreel');
  if (showreel) {
    showreel.addEventListener('click', () => {
      alert('Showreel video placeholder clicked.');
    });
  }

  // Pricing Toggle
  const priceToggle = document.getElementById('price-toggle');
  const priceValues = document.querySelectorAll('.price-value');
  const pricePeriods = document.querySelectorAll('.price-period');
  if (priceToggle) {
    priceToggle.addEventListener('click', () => {
      priceToggle.classList.toggle('active');
      const isYearly = priceToggle.classList.contains('active');
      priceValues.forEach(price => {
        price.textContent = isYearly ? price.getAttribute('data-yearly') : price.getAttribute('data-monthly');
      });
      // Toggle the billing period label ("/ month" <-> "/ year")
      pricePeriods.forEach(period => {
        period.textContent = isYearly ? "/ year" : "/ month";
      });
    });
  }

  // FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isActive) {
        faqItem.classList.add('active');
        const answer = faqItem.querySelector('.faq-answer');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
});