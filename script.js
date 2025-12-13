/** @format */

const menu = document.querySelector(".menu-scroll");

if (menu) {
  let scrollAmount = 0;
  setInterval(() => {
    menu.scrollLeft += 1;
    if (menu.scrollLeft >= menu.scrollWidth - menu.clientWidth) {
      menu.scrollLeft = 0;
    }
  }, 30);
}
