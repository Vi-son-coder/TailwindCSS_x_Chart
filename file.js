
let bars = document.querySelector(".icon_bars");
let menu = document.querySelector(".menu");
let open = false;
bars.addEventListener("click", () => {
  if (open == false) {
    menu.classList.remove("hidden");
    setTimeout(() => {
      bars.innerHTML = "";
      bars.innerHTML = `<svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>`;
      menu.classList.remove("-translate-x-full");
      open = true;
    }, 10);
  } else {
    bars.innerHTML = "";
    bars.innerHTML = `<svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="size-8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>`;
    menu.classList.add("-translate-x-full");
    open = false;
    setTimeout(() => {
      menu.classList.add("hidden");
    }, 410);
  }
})