const btn=document.getElementById('menuBtn');const nav=document.getElementById('nav');btn?.addEventListener('click',()=>{nav.classList.toggle('open');btn.textContent=nav.classList.contains('open')?'✕':'☰'});document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');if(btn)btn.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();const t=document.querySelectorAll('.demo-card,.showcase,.services article,.tech-icon,.process,.contact');t.forEach(e=>e.classList.add('reveal'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.11});t.forEach(e=>io.observe(e));
// DEVEX v10 — section-level elegant animations
const animatedSections = [...document.querySelectorAll('main > section, .trust-strip')];
const animationVariants = ['anim-scale','anim-left','anim-right','anim-scale'];

animatedSections.forEach((section, index) => {
  section.classList.add('section-animate', animationVariants[index % animationVariants.length]);

  const staggerCandidates = section.querySelectorAll(
    '.solution-card,.demo-card,.service-card,.experience-card,.tech-icon,.process article,.lifecycle article,.audience-cards article,.academic-support-panel article'
  );
  staggerCandidates.forEach(el => el.classList.add('stagger-item'));
});

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      sectionObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10, rootMargin: '0px 0px -7% 0px' });

animatedSections.forEach(section => sectionObserver.observe(section));
