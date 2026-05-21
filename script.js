const navbar = document.getElementById("navbar");
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

/* NAVBAR SCROLL EFFECT */

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  }
  else{
    navbar.classList.remove("scrolled");
  }

});

/* MOBILE MENU */

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});