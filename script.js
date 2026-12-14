document.addEventListener("DOMContentLoaded", () => {
    console.log("Site do Sonic carregado com sucesso!");

    // Efeito hover nos cards via JS
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
        });
    });

    // LÓGICA DO CARROSSEL DE SLIDES (Mínimo 3 Sliders)
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    if (slides.length > 0) {
        let currentSlide = 0;

        function showSlide(index) {
            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            slides.forEach(slide => slide.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));

            slides[currentSlide].classList.add("active");
            if (dots[currentSlide]) {
                dots[currentSlide].classList.add("active");
            }
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                showSlide(currentSlide + 1);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                showSlide(currentSlide - 1);
            });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                showSlide(index);
            });
        });

        // Transição automática a cada 5 segundos
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }

    // LÓGICA DAS DÚVIDAS FREQUENTES (FAQ Accordion)
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle("active");
        });
    });
});

// Contagem regressiva Sonic 4 (estreia nos EUA: 19/03/2027)
(function(){
  var target = new Date('2027-03-19T00:00:00');
  function pad(n){return String(n).padStart(2,'0');}
  function tick(){
    var diff = target - new Date();
    if(diff < 0) diff = 0;
    var d = Math.floor(diff/86400000);
    var h = Math.floor(diff%86400000/3600000);
    var m = Math.floor(diff%3600000/60000);
    var s = Math.floor(diff%60000/1000);
    var el;
    if(el=document.getElementById('cd-days')) el.textContent=d;
    if(el=document.getElementById('cd-hours')) el.textContent=pad(h);
    if(el=document.getElementById('cd-minutes')) el.textContent=pad(m);
    if(el=document.getElementById('cd-seconds')) el.textContent=pad(s);
  }
  tick(); setInterval(tick,1000);
})();

// Sonic 4: clicar no card mostra a foto do personagem
(function(){
  var preview = document.getElementById('sonic4Preview');
  var img = document.getElementById('sonic4PreviewImg');
  var name = document.getElementById('sonic4PreviewName');
  if(!preview) return;
  document.querySelectorAll('.sonic4-card').forEach(function(card){
    card.addEventListener('click', function(){
      document.querySelectorAll('.sonic4-card').forEach(function(c){c.classList.remove('selected');});
      card.classList.add('selected');
      var src = card.getAttribute('data-img');
      if(src){
        img.src = src;
        img.alt = card.getAttribute('data-name');
        img.style.display = '';
      } else {
        img.removeAttribute('src');
        img.style.display = 'none';
      }
      name.textContent = card.getAttribute('data-name') + (src ? '' : ' — foto em breve!');
      preview.hidden = false;
      preview.scrollIntoView({behavior:'smooth', block:'nearest'});
    });
  });
})();
