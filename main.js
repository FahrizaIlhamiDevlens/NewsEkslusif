console.log('Hello World!');

function tutupIklan() {
  document.getElementById("iklan").style.display = "none";
}


function toggleMenu() {
  let menu = document.getElementById("navSimple");
  menu.classList.toggle("active");
}

// klik di luar menu
document.addEventListener("click", function(e) {
  let menu = document.getElementById("navSimple");
  let toggle = document.querySelector(".menu-toggle");
  
  // kalau klik bukan di menu & bukan tombol
  if (!menu.contains(e.target) && !toggle.contains(e.target)) {
    menu.classList.remove("active");
  }
});

document.addEventListener("DOMContentLoaded", function() {
  
  const title = document.querySelector(".nav h1");
  
  title.addEventListener("click", function() {
    title.style.transform = "scale(1.2)";
    
    setTimeout(() => {
      title.style.transform = "scale(1)";
    }, 200);
  });
  
  setInterval(() => {
    title.style.opacity = "0.7";
    
    setTimeout(() => {
      title.style.opacity = "1";
    }, 300);
  }, 3000);
  
});