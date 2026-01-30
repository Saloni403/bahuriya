const menuBtn = document.querySelector('.menu-btn');
const closeBtn = document.querySelector('.close-btn');
const navbar = document.querySelector('.navbar');
const mobileSearchBtn = document.querySelector('.mobile-search-btn');
const mobileSearch = document.querySelector('.mobile-search');

menuBtn.addEventListener('click', () => {
  navbar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  navbar.classList.remove('active');
});

mobileSearchBtn.addEventListener('click', () => {
  mobileSearch.classList.toggle('show');
  mobileSearch.style.display =
    mobileSearch.style.display === "block" ? "none" : "block";
});

// BANNER 
let slides = document.querySelectorAll('.slide');
let bannerDots = document.querySelectorAll('.banner-dot');
let index = 0;

function showSlide(i){
  document.querySelector('.slider').style.transform =
    `translateX(-${i * 100}%)`;

  bannerDots.forEach(dot => dot.classList.remove('active'));
  bannerDots[i].classList.add('active');
}

setInterval(()=>{
  index++;
  if(index >= slides.length){
    index = 0;
  }
  showSlide(index);
}, 4000);

bannerDots.forEach((dot,i)=>{
  dot.addEventListener('click',()=>{
    index = i;
    showSlide(index);
  });
});

// Cards 
const slider = document.getElementById("productSlider");
document.querySelector(".next").onclick = () => {
  slider.scrollBy({ left: 320, behavior: "smooth" });
};
document.querySelector(".prev").onclick = () => {
  slider.scrollBy({ left: -320, behavior: "smooth" });
};
document.querySelectorAll(".fp-card").forEach(card => {
  const img = card.querySelector(".card-img");
  const dots = card.querySelectorAll(".dot");

  dots.forEach(dot => {
    dot.addEventListener("click", e => {
      e.stopPropagation();

      // active dot
      dots.forEach(d => d.classList.remove("active"));
      dot.classList.add("active");

      // image change
      img.style.opacity = "0";
      setTimeout(() => {
        img.src = dot.dataset.img;
        img.style.opacity = "1";
      }, 200);
    });
  });
});