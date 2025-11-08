const navBtn = document.querySelector("#menu");
const menuBar = document.querySelector(".menuBar");

navBtn.addEventListener("click", () => {
  const isExpanded = navBtn.getAttribute("aria-expanded");
  navBtn.setAttribute("aria-expanded", !isExpanded);
  menuBar.classList.toggle("hidden");
});

navBtn.addEventListener("click", () => {
  const isOpen = menuBar.classList.contains("scale-y-100");

  if (isOpen) {
    // Close smoothly
    menuBar.classList.remove("scale-y-100", "opacity-100");
    menuBar.classList.add("scale-y-0", "opacity-0");
    setTimeout(() => {
      menuBar.classList.add("hidden");
    }, 500); // matches duration-500
  } else {
    // Open smoothly
    menuBar.classList.remove("hidden");
    setTimeout(() => {
      menuBar.classList.add("scale-y-100", "opacity-100");
      menuBar.classList.remove("scale-y-0", "opacity-0");
    }, 10);
  }
});
