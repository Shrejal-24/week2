document.addEventListener('DOMContentLoaded', function(){
  var themeToggle = document.getElementById('theme-toggle');
  var storedTheme = localStorage.getItem('theme');
  if(storedTheme === 'dark'){ document.body.classList.add('dark'); themeToggle.textContent = '☀️'; }
  else { themeToggle.textContent = '🌙'; }
  themeToggle.addEventListener('click', function(){
    if(document.body.classList.contains('dark')){ document.body.classList.remove('dark'); localStorage.setItem('theme','light'); themeToggle.textContent = '🌙'; }
    else { document.body.classList.add('dark'); localStorage.setItem('theme','dark'); themeToggle.textContent = '☀️'; }
  });

  var skills = document.querySelectorAll('.skill');
  var skillObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var progress = entry.target.querySelector('.skill-progress');
        var level = entry.target.getAttribute('data-level');
        progress.style.width = level + '%';
      }
    });
  }, {threshold:0.5});
  skills.forEach(function(s){ skillObserver.observe(s); });

  var form = document.getElementById('contact-form');
  var feedback = document.getElementById('form-feedback');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(name.length < 2){ feedback.textContent = 'Please enter a valid name.'; feedback.style.color = 'crimson'; return; }
    if(!emailRegex.test(email)){ feedback.textContent = 'Please enter a valid email.'; feedback.style.color = 'crimson'; return; }
    if(message.length < 5){ feedback.textContent = 'Message is too short.'; feedback.style.color = 'crimson'; return; }
    var formData = { name: name, email: email, message: message, time: new Date().toISOString() };
    localStorage.setItem('contactFormData', JSON.stringify(formData));
    window.location.href = 'form-details.html';
  });

  var projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(function(card){
    card.addEventListener('click', function(){
      var url = card.getAttribute('data-url');
      if(url) window.location.href = url;
    });
    card.addEventListener('keypress', function(e){
      if(e.key === 'Enter') card.click();
    });
  });

  var canvas = document.getElementById('sample-canvas');
  if(canvas){
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#2dc6e9';
    ctx.fillRect(10,10,140,80);
    ctx.beginPath();
    ctx.moveTo(180,30);
    ctx.lineTo(260,90);
    ctx.lineTo(180,150);
    ctx.closePath();
    ctx.fillStyle = '#4be067';
    ctx.fill();
  }

  var slides = document.querySelectorAll('.slide');
  var current = 0;
  function showSlide(n){
    slides.forEach(function(s,i){ s.classList.remove('active'); });
    slides[n].classList.add('active');
  }
  if(slides.length){
    showSlide(0);
    var nextBtn = document.querySelector('.slider-btn.next');
    var prevBtn = document.querySelector('.slider-btn.prev');
    nextBtn.addEventListener('click', function(){ current = (current+1)%slides.length; showSlide(current); });
    prevBtn.addEventListener('click', function(){ current = (current-1+slides.length)%slides.length; showSlide(current); });
    setInterval(function(){ current = (current+1)%slides.length; showSlide(current); }, 6000);
  }

  var backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 300) backToTop.style.display = 'block';
    else backToTop.style.display = 'none';
  });
  backToTop.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });

  var openProjectBtns = document.querySelectorAll('.open-project');
  openProjectBtns.forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      var card = btn.closest('.project-card');
      if(card){
        var url = card.getAttribute('data-url');
        if(url) window.location.href = url;
      }
    });
  });
});
