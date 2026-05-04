const images = document.querySelectorAll(".banner img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");

let index = 0;
let interval;

images.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.addEventListener("click", () => showSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dots span");

function showSlide(i) {
  images[index].classList.remove("active");
  dots[index].classList.remove("active");

  index = i;

  images[index].classList.add("active");
  dots[index].classList.add("active");
}


function nextSlide() {
  let i = (index + 1) % images.length;
  showSlide(i);
}

function prevSlide() {
  let i = (index - 1 + images.length) % images.length;
  showSlide(i);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);


function startAutoSlide() {
  interval = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
  clearInterval(interval);
}

const container = document.querySelector('.tre-img-container');
const nextBtn1 = document.querySelector('.tre-next');
const prevBtn1 = document.querySelector('.tre-prev');

const card = document.querySelector('.tre-img-card-container');
const scrollAmount = card.offsetWidth + 20; 

nextBtn1.addEventListener('click', () => {
    container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

prevBtn1.addEventListener('click', () => {
    container.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
});

const carousel_cont = document.querySelector('.carousel');
const car_nextBtn = document.querySelector('.car-next');
const car_prevBtn = document.querySelector('.car-prev');

const card_cont = document.querySelector('.card-container');
const scrollAmount_caro = card_cont.offsetWidth + 20; 


car_nextBtn.addEventListener('click',() =>{
    carousel_cont.scrollBy({
        left : scrollAmount_caro,
        behavior : "smooth"
    })
})

car_prevBtn.addEventListener('click',() =>{
    carousel_cont.scrollBy({
        left : -scrollAmount_caro,
        behavior : "smooth"
    })
})



let fullNav = document.querySelector(".nav-1")
let toggle_btn = document.querySelector('.toggle-btn');
let nav_left = document.querySelector(".nav-1-1");
let nav_right = document.querySelector(".nav-1-2");



window.addEventListener('scroll', () => {
    let scroll = window.scrollY;
    let scroll_fix = 66.40;
    if (scroll > scroll_fix) 
    {
        toggle_btn.classList.remove("hideNav");
        toggle_btn.classList.add("showNav");
        nav_left.classList.remove("showNav");
        nav_right.classList.remove("showNav");
        nav_left.classList.add("hideNav");
        nav_right.classList.add("hideNav");
        // console.log(window.screen)
        fullNav.classList.add('btwshow')
    }

    else
        {
        nav_left.classList.remove("hideNav");
        nav_right.classList.remove("hideNav");
        toggle_btn.classList.remove("showNav");
        fullNav.classList.remove('btwshow')
    }
    
});

toggle_btn.addEventListener("click", function(){

    nav_left.classList.remove("hideNav");
    nav_right.classList.remove("hideNav");
    toggle_btn.classList.remove("showNav");

    nav_left.classList.add("showNav");
    nav_right.classList.add("showNav");
    toggle_btn.classList.add("hideNav");
    fullNav.classList.remove('btwshow')
    console.log("click")

});

const arr = document.querySelector('#arr-up');

window.addEventListener('scroll',()=>{
  const currentScroll = window.scrollY;
  if(currentScroll > 0){
    arr.classList.add('show-arr');
  }
  else{
    arr.classList.remove('show-arr');
  }

})

arr.addEventListener('click',()=>{
   window.scrollTo({
    top:0,
    behavior:"smooth"
   })
})