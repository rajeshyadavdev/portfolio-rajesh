// 🌙 Light and Dark Mode Toggle
const themeBtn = document.getElementById("btn-theme-dark");
const body = document.body;
const icon = themeBtn.querySelector(".uil-moon"); // Target the icon inside button

themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark"); // toggle instead of add

  if (body.classList.contains("dark")) {
    icon.classList.replace("uil-moon", "uil-brightness-low"); // change icon
    localStorage.setItem("theme", "dark");
  } else {
    icon.classList.replace("uil-brightness-low", "uil-moon");
    localStorage.setItem("theme", "light");
  }
});

// Restore saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  icon.classList.replace("uil-moon", "uil-brightness-low");
}




const navOpenBtn = document.querySelector("#btn-menu-open")
const navCloseBtn = document.querySelector("#btn-menu-close")
const menu = document.querySelector("nav .container ul")

navOpenBtn.addEventListener("click",()=>{
  menu.style.display = "block";
  navOpenBtn.style.display = "none";
  navCloseBtn.style.display = "inline-block"
})
navCloseBtn.addEventListener("click",()=>{
  menu.style.display = "none";
  navOpenBtn.style.display = "inline-block";
  navCloseBtn.style.display = "none"
})


// active button
const navItems = menu.querySelectorAll("li");

const changeActiveItemToNonoActive=()=>{
  navItems.forEach(item=>{
    const link = item.querySelector("a");
    link.classList.remove("active");
  })
}


navItems.forEach(item=>{
  const link = item.querySelector("a");
  link.addEventListener("click",()=>{
    changeActiveItemToNonoActive();
    link.classList.add("active")
  })
})



const skillsItems = document.querySelectorAll("section.skills .skill");

skillsItems.forEach(skill => {
  const head = skill.querySelector(".head");
  const items = skill.querySelector(".items");

  head.addEventListener("click", () => {
    items.classList.toggle("show_items");
  });
});


// show more and less content
const showMore = document.querySelector(".read-more")
const moreContent = document.querySelector(".read-more-content")

showMore.addEventListener("click",()=>{
  moreContent.classList.toggle("show-rest");
  if(moreContent.classList.contains("show-rest")){
    showMore.innerHTML = "show-less"
  }else{
    showMore.innerHTML = "show-more"
  }
})




// add box shadow on scroll
window.addEventListener("scroll",()=>{
  document.querySelector("nav").classList.toggle("show-box-shadow",window.scrollY > 0)
})