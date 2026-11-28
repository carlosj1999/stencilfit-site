const hero = document.querySelector("[data-hero]");
const download = document.querySelector(".sticky-download");

if (hero && download && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    download.hidden = entry.boundingClientRect.bottom > 0;
  });
  observer.observe(hero);
}
