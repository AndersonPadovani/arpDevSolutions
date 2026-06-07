export default function initParallax() {
  const parallaxElements = document.querySelectorAll<HTMLElement>("[data-parallax]");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.getAttribute("data-parallax") || "0.1");
      const yPos = -(scrollY * speed);
      
      // Using transform for better performance (GPU accelerated)
      el.style.transform = `translate3d(0, ${yPos}px, 0)`;
    });
  });
}
