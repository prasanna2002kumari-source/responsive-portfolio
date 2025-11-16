// script.js - small interactivity: nav toggle, form validation, year
document.addEventListener('DOMContentLoaded', function(){
  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', ()=>{
    const shown = mainNav.style.display === 'flex';
    mainNav.style.display = shown ? 'none' : 'flex';
    if(!shown) mainNav.focus();
  });

  // simple form validation and "send" simulation
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    clearErrors();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let ok = true;
    if(name.length < 2){ showError('err-name', 'Please enter your name (2+ characters)'); ok=false; }
    if(!validateEmail(email)){ showError('err-email', 'Please enter a valid email'); ok=false; }
    if(message.length < 10){ showError('err-message', 'Message should be at least 10 characters'); ok=false; }
    if(!ok) return;
    // simulate sending (replace with real endpoint or email service in production)
    status.textContent = 'Sending...';
    status.style.color = 'var(--muted)';
    setTimeout(()=>{
      status.textContent = 'Thanks! Your message was sent (simulated).';
      status.style.color = 'green';
      form.reset();
    }, 900);
  });

  function showError(id, text){
    const el = document.getElementById(id);
    if(el) el.textContent = text;
  }
  function clearErrors(){
    ['err-name','err-email','err-message'].forEach(id=>{
      const el = document.getElementById(id); if(el) el.textContent='';
    });
    const fs = document.getElementById('formStatus'); if(fs) fs.textContent='';
  }
  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
