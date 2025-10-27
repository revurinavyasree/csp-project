
// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      window.scrollTo({top: target.offsetTop - 60, behavior: 'smooth'});
    }
  });
});

// Simple active nav highlight on scroll
const navLinks = document.querySelectorAll('.nav a');
const sections = [...document.querySelectorAll('main section')];

function onScroll(){
  const pos = window.scrollY + 80;
  let current = sections[0].id;
  for(const s of sections){
    if(s.offsetTop <= pos) current = s.id;
  }
  navLinks.forEach(a=> a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll);
onScroll();
