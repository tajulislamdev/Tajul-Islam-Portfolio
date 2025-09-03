
    const openBtn = document.getElementById("nav__toggle-open");
    const closeBtn = document.getElementById("nav__toggle-close");
    const mobileNav = document.getElementById("mobile-nav");

    openBtn.addEventListener("click", () => {
      mobileNav.classList.remove("hidden");
      openBtn.classList.add("hidden");
      closeBtn.classList.remove("hidden");
    });

    closeBtn.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      closeBtn.classList.add("hidden");
      openBtn.classList.remove("hidden");
    });
 


